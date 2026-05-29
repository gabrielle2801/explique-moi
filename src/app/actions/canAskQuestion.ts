"use server";

import { headers } from "next/headers";
import crypto from 'crypto';
import { kv } from '@vercel/kv';
import { createClient } from "../../lib/supabase/server";
import { getUserEntitlement } from "../../lib/premium/entitlements";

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
        if (process.env.NODE_ENV === "development") {
            console.error("[RateLimit] Error checking premium status, safe fallback to free", err);
        }
        return false;
    }
}

export async function getQuotaStatus(): Promise<{ isLimited: boolean, reason: "ok" | "daily_limit_reached" | "temporary_unavailable", premium?: boolean }> {
    if (process.env.NODE_ENV === "development") {
        return { isLimited: false, reason: "ok" };
    }

    const isPremium = await isCurrentUserPremium();
    if (isPremium) {
        return { isLimited: false, reason: "ok", premium: true };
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

        const today = new Date().toLocaleString("en-CA", { timeZone: "Europe/Paris" }).split(',')[0];
        const hash = getIpHash(ip, today);
        const redisKey = `ratelimit:freeq:${hash}`;

        try {
            const count = await kv.get<number>(redisKey) || 0;
            if (count >= 1) return { isLimited: true, reason: "daily_limit_reached" };
            return { isLimited: false, reason: "ok" };
        } catch (kvError) {
            console.error("[RateLimit] KV unavailable in status check", kvError);
            return { isLimited: false, reason: "ok" };
        }
    } catch (e) {
        console.error("[RateLimit] Error checking status", e);
        return { isLimited: false, reason: "ok" };
    }
}

export async function consumeQuota(query: string): Promise<void> {
    if (process.env.NODE_ENV === "development") return;

    const isPremium = await isCurrentUserPremium();
    if (isPremium) return;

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

        const today = new Date().toLocaleString("en-CA", { timeZone: "Europe/Paris" }).split(',')[0];
        const hash = getIpHash(ip, today);
        
        const countKey = `ratelimit:freeq:${hash}`;
        const questionsKey = `ratelimit:questions:${hash}`;

        const normalized = query.toLowerCase().trim();
        
        try {
            // deduplication: if same question already asked today, don't increment
            const alreadyAsked = await kv.sismember(questionsKey, normalized);
            if (alreadyAsked) return;

            await kv.incr(countKey);
            await kv.expire(countKey, 86400);
            await kv.sadd(questionsKey, normalized);
            await kv.expire(questionsKey, 86400);
        } catch (kvError) {
            console.error("[RateLimit] KV unavailable in consume", kvError);
        }
    } catch (e) {
        console.error("[RateLimit] Error consuming quota", e);
    }
}

// Deprecated: for backward compatibility during transition if needed
export async function checkAndConsumeQuestionLimit() {
  return { status: "ok" };
}
