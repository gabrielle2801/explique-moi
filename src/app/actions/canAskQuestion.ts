"use server";

import { headers } from "next/headers";
import crypto from 'crypto';
import { kv } from '@vercel/kv';
import { createClient } from "../../lib/supabase/server";
import { getUserEntitlement } from "../../lib/premium/entitlements";

// Persistent global state for development / hot-reloads in Next.js
interface GlobalQuotaState {
    memoryKV?: Map<string, number>;
    memorySets?: Map<string, Set<string>>;
}

const globalForQuota = global as unknown as GlobalQuotaState;

if (!globalForQuota.memoryKV) {
    globalForQuota.memoryKV = new Map<string, number>();
}
if (!globalForQuota.memorySets) {
    globalForQuota.memorySets = new Map<string, Set<string>>();
}

const memoryKV = globalForQuota.memoryKV;
const memorySets = globalForQuota.memorySets;

function getIpHash(ip: string, today: string) {
    const salt = process.env.DAILY_SALT || 'explique-moi-default-salt';
    const hashInput = `${ip}-${salt}-${today}`;
    return crypto.createHash('sha256').update(hashInput).digest('hex');
}

/**
 * Récupère le statut Premium de l'utilisateur connecté de manière sécurisée.
 * En cas d'erreur de Supabase ou de base de données, la fonction retourne `false`
 * et applique le comportement par défaut (statut gratuit standard).
 */
async function isCurrentUserPremium(): Promise<boolean> {
    try {
        const supabase = createClient();
        const { data: { user }, error } = await supabase.auth.getUser();
        if (error || !user) {
            return false;
        }
        const entitlement = await getUserEntitlement(user.id);
        return entitlement === "premium";
    } catch (err) {
        console.warn("[RateLimit] quota fallback due to error checking premium", err);
        return false;
    }
}

export async function getQuotaStatus(query?: string): Promise<{ isLimited: boolean, reason: "ok" | "daily_limit_reached" | "temporary_unavailable", premium?: boolean }> {
    const isDev = process.env.NODE_ENV === "development";
    const enableQuotaInDev = process.env.ENABLE_QUOTA_IN_DEV === "true";

    // Debug logging for developer convenience
    if (isDev) {
        console.log(`[RateLimit] getQuotaStatus called. ENABLE_QUOTA_IN_DEV=${process.env.ENABLE_QUOTA_IN_DEV}`);
    }

    // A. Développement local classique
    if (isDev && !enableQuotaInDev) {
        console.log("[RateLimit] quota bypass dev");
        return { isLimited: false, reason: "ok" };
    }

    const isPremium = await isCurrentUserPremium();
    if (isPremium) {
        console.log("[RateLimit] premium bypass");
        return { isLimited: false, reason: "ok", premium: true };
    }

    const kvUrl = process.env.KV_REST_API_URL;
    const kvToken = process.env.KV_REST_API_TOKEN;
    const dailySalt = process.env.DAILY_SALT;

    // C. Production check: If any required KV configs are missing, return temporary_unavailable / isLimited true
    if (!isDev) {
        if (!kvUrl || !kvToken || !dailySalt) {
            console.warn("[RateLimit] quota temporary unavailable - missing KV configuration in production");
            return { isLimited: true, reason: "temporary_unavailable" };
        }
    }

    try {
        const headersList = await headers();
        let ip = '127.0.0.1';
        const forwarded = headersList.get('x-forwarded-for');
        if (forwarded) {
          ip = forwarded.split(',')[0].trim();
        } else {
          const realIp = headersList.get('x-real-ip');
          if (realIp) ip = realIp.trim();
        }

        const today = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Europe/Paris",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).format(new Date());
        const hash = getIpHash(ip, today);
        const redisKey = `ratelimit:freeq:${hash}`;
        const questionsKey = `ratelimit:questions:${hash}`;

        // Check if query is already asked today (deduplication / re-read)
        let alreadyAsked = false;
        if (query) {
            const normalized = query.toLowerCase().trim();
            if (kvUrl) {
                alreadyAsked = await kv.sismember(questionsKey, normalized) === 1;
            } else if (isDev) {
                const qSet = memorySets.get(questionsKey);
                alreadyAsked = qSet ? qSet.has(normalized) : false;
            }
            if (isDev) {
                console.log(`[RateLimit] Duplicate check: "${query}" alreadyAsked=${alreadyAsked}`);
            }
        }

        // If same question, bypass quota checks!
        if (alreadyAsked) {
            return { isLimited: false, reason: "ok" };
        }

        // B. Apply quota
        try {
            let count = 0;
            if (kvUrl) {
                count = await kv.get<number>(redisKey) || 0;
            } else if (isDev) {
                // Fallback to memory is ONLY allowed in development
                count = memoryKV.get(redisKey) || 0;
                console.log(`[RateLimit] memory fallback used. Current count=${count}`);
            } else {
                console.warn("[RateLimit] quota temporary unavailable - KV url missing at runtime in production");
                return { isLimited: true, reason: "temporary_unavailable" };
            }

            if (count >= 1) {
                console.log("[RateLimit] free quota reached");
                return { isLimited: true, reason: "daily_limit_reached" };
            }
            return { isLimited: false, reason: "ok" };
        } catch (kvError) {
            console.error("[RateLimit] KV unavailable in status check", kvError);
            if (isDev) {
                const count = memoryKV.get(redisKey) || 0;
                if (count >= 1) {
                    console.log("[RateLimit] free quota reached (memory fallback)");
                    return { isLimited: true, reason: "daily_limit_reached" };
                }
                return { isLimited: false, reason: "ok" };
            }
            // In production, fallback to memory is forbidden. Return temporary_unavailable.
            console.warn("[RateLimit] quota temporary unavailable - KV error in production");
            return { isLimited: true, reason: "temporary_unavailable" };
        }
    } catch (e) {
        console.error("[RateLimit] Error checking status", e);
        if (isDev) {
            return { isLimited: false, reason: "ok" };
        }
        return { isLimited: true, reason: "temporary_unavailable" };
    }
}

export async function consumeQuota(query: string): Promise<void> {
    const isDev = process.env.NODE_ENV === "development";
    const enableQuotaInDev = process.env.ENABLE_QUOTA_IN_DEV === "true";

    // A. Développement local classique
    if (isDev && !enableQuotaInDev) {
        return;
    }

    const isPremium = await isCurrentUserPremium();
    if (isPremium) {
        return;
    }

    const kvUrl = process.env.KV_REST_API_URL;
    const kvToken = process.env.KV_REST_API_TOKEN;
    const dailySalt = process.env.DAILY_SALT;

    // C. Production check: If any required KV configs are missing, log and exit
    if (!isDev) {
        if (!kvUrl || !kvToken || !dailySalt) {
            return;
        }
    }

    try {
        const headersList = await headers();
        let ip = '127.0.0.1';
        const forwarded = headersList.get('x-forwarded-for');
        if (forwarded) {
          ip = forwarded.split(',')[0].trim();
        } else {
          const realIp = headersList.get('x-real-ip');
          if (realIp) ip = realIp.trim();
        }

        const today = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Europe/Paris",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).format(new Date());
        const hash = getIpHash(ip, today);
        
        const countKey = `ratelimit:freeq:${hash}`;
        const questionsKey = `ratelimit:questions:${hash}`;

        const normalized = query.toLowerCase().trim();
        
        try {
            if (kvUrl) {
                // deduplication: if same question already asked today, don't increment
                const alreadyAsked = await kv.sismember(questionsKey, normalized);
                if (alreadyAsked) return;

                await kv.incr(countKey);
                await kv.expire(countKey, 86400);
                await kv.sadd(questionsKey, normalized);
                await kv.expire(questionsKey, 86400);
                console.log("[RateLimit] free quota consumed");
            } else if (isDev) {
                let qSet = memorySets.get(questionsKey);
                if (!qSet) {
                    qSet = new Set<string>();
                    memorySets.set(questionsKey, qSet);
                }
                if (qSet.has(normalized)) {
                    console.log(`[RateLimit] consumeQuota skipped: "${query}" is already seen (memory)`);
                    return;
                }

                const currentCount = memoryKV.get(countKey) || 0;
                memoryKV.set(countKey, currentCount + 1);
                qSet.add(normalized);
                console.log(`[RateLimit] free quota consumed (memory). New count=${currentCount + 1}`);
            }
        } catch (kvError) {
            console.error("[RateLimit] KV unavailable in consume", kvError);
            if (isDev) {
                let qSet = memorySets.get(questionsKey);
                if (!qSet) {
                    qSet = new Set<string>();
                    memorySets.set(questionsKey, qSet);
                }
                if (qSet.has(normalized)) return;

                const currentCount = memoryKV.get(countKey) || 0;
                memoryKV.set(countKey, currentCount + 1);
                qSet.add(normalized);
                console.log("[RateLimit] free quota consumed (memory fallback)");
            }
        }
    } catch (e) {
        console.error("[RateLimit] Error consuming quota", e);
    }
}

// Deprecated: for backward compatibility during transition if needed
export async function checkAndConsumeQuestionLimit() {
  return { status: "ok" };
}
