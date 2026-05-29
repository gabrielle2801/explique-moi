import { getStripe } from '../../../../lib/stripe/server';
import { createAdminClient } from '../../../../lib/supabase/admin';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';

/**
 * Convertit un timestamp Stripe (en secondes) en chaîne ISO-8601.
 * Retourne null si la valeur est absente, invalide ou non numérique.
 */
function toIsoDateFromStripeTimestamp(value: unknown): string | null {
    if (typeof value !== 'number') {
        return null;
    }
    if (!Number.isFinite(value)) {
        return null;
    }
    const date = new Date(value * 1000);
    if (isNaN(date.getTime())) {
        return null;
    }
    return date.toISOString();
}

/**
 * Récupère de façon robuste la fin de période d'un abonnement Stripe,
 * que ce soit à la racine ou sur l'un de ses items.
 */
function getSubscriptionCurrentPeriodEnd(subscription: any): number | null {
    if (!subscription) {
        console.log("[Stripe Webhook] source de current_period_end : none");
        return null;
    }
    
    if (typeof subscription.current_period_end === 'number' && Number.isFinite(subscription.current_period_end)) {
        console.log("[Stripe Webhook] source de current_period_end : root");
        return subscription.current_period_end;
    }
    
    const firstItem = subscription.items?.data?.[0];
    if (firstItem && typeof firstItem.current_period_end === 'number' && Number.isFinite(firstItem.current_period_end)) {
        console.log("[Stripe Webhook] source de current_period_end : item");
        return firstItem.current_period_end;
    }
    
    if (Array.isArray(subscription.items?.data)) {
        for (const item of subscription.items.data) {
            if (typeof item.current_period_end === 'number' && Number.isFinite(item.current_period_end)) {
                console.log("[Stripe Webhook] source de current_period_end : item");
                return item.current_period_end;
            }
        }
    }
    
    console.log("[Stripe Webhook] source de current_period_end : none");
    return null;
}

/**
 * Convertit un timestamp Stripe en chaîne ISO correspondant à la fin de la journée
 * (23:59:59.999) dans la zone Europe/Paris.
 */
function toParisEndOfDayIsoFromStripeTimestamp(value: unknown): string | null {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
        return null;
    }
    try {
        const date = new Date(value * 1000);
        if (isNaN(date.getTime())) {
            return null;
        }
        
        // Obtenir l'année, le mois et le jour en Europe/Paris
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: 'Europe/Paris',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
        const parts = formatter.formatToParts(date);
        const y = parts.find(p => p.type === 'year')?.value;
        const m = parts.find(p => p.type === 'month')?.value;
        const d = parts.find(p => p.type === 'day')?.value;
        
        if (!y || !m || !d) {
            return null;
        }
        
        // Construire deux dates de test pour gérer robustement l'heure d'hiver (+1h) et d'été (+2h)
        const dateWinter = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d), 22, 59, 59, 999));
        const dateSummer = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d), 21, 59, 59, 999));
        
        // Vérifier quelle date correspond à 23h à Paris
        const hourWinter = new Intl.DateTimeFormat('en-US', {
            timeZone: 'Europe/Paris',
            hour12: false,
            hour: 'numeric'
        }).format(dateWinter);
        
        const finalDate = hourWinter === '23' ? dateWinter : dateSummer;
        return finalDate.toISOString();
    } catch {
        return null;
    }
}

/**
 * Route API POST /api/stripe/webhook
 * Reçoit, valide et traite les webhooks envoyés par Stripe pour synchroniser la table `subscriptions`.
 */
export async function POST(request: Request) {
    let rawBody = '';
    try {
        // 1. Récupération du raw body (corps brut) obligatoire pour la vérification de signature
        rawBody = await request.text();
    } catch (err) {
        console.error('[Stripe Webhook] Impossible de lire le raw body:', err);
        return NextResponse.json(
            { error: 'Lecture du corps de la requête échouée.' },
            { status: 400 }
        );
    }

    // 2. Extraction du header de signature Stripe
    const signature = request.headers.get('stripe-signature');
    if (!signature) {
        console.warn('[Stripe Webhook] En-tête stripe-signature manquant.');
        return NextResponse.json(
            { error: 'En-tête de signature manquant.' },
            { status: 400 }
        );
    }

    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
        console.error('[Stripe Webhook] Erreur de configuration serveur : STRIPE_WEBHOOK_SECRET est manquant.');
        return NextResponse.json(
            { error: 'Configuration de webhook manquante sur le serveur.' },
            { status: 500 }
        );
    }

    let event: any;

    // 3. Validation sécurisée de la signature du webhook
    try {
        const stripe = getStripe();
        event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
    } catch (err: any) {
        console.warn('[Stripe Webhook] Signature invalide ou rejetée:', err.message);
        // Retourner un code 400 avec un message sobre, sans détails sensibles
        return NextResponse.json(
            { error: 'Signature de webhook invalide.' },
            { status: 400 }
        );
    }

    console.log(`[Stripe Webhook] Événement valide reçu : ${event.type} [ID: ${event.id}]`);

    try {
        const supabase = createAdminClient();

        // 4. Aiguillage selon le type d'événement
        switch (event.type) {
            
            case 'checkout.session.completed': {
                const session = event.data.object as any;

                // Validation du mode d'abonnement
                if (session.mode !== 'subscription') {
                    console.log(`[Stripe Webhook] Session de checkout ignorée : mode '${session.mode}' différent de 'subscription'`);
                    break;
                }

                const userId = session.metadata?.user_id;
                const plan = session.metadata?.plan as 'monthly' | 'yearly' | undefined;

                if (!userId) {
                    console.warn(`[Stripe Webhook] Ignoré : metadata.user_id absent dans la session ${session.id}`);
                    break;
                }

                const stripeCustomerId = session.customer as string;
                const stripeSubscriptionId = session.subscription as string;

                if (!stripeSubscriptionId) {
                    console.warn(`[Stripe Webhook] Ignoré : stripeSubscriptionId absent dans la session ${session.id}`);
                    break;
                }

                console.log(`[Stripe Webhook] Session complétée pour l'utilisateur ${userId}. Récupération de l'abonnement complet auprès de Stripe...`);

                // Récupération de l'abonnement complet auprès de Stripe pour obtenir le statut précis et la date de fin de période
                const stripe = getStripe();
                const subscription = await stripe.subscriptions.retrieve(stripeSubscriptionId);

                const rawPeriodEnd = getSubscriptionCurrentPeriodEnd(subscription);
                const currentPeriodEnd = toParisEndOfDayIsoFromStripeTimestamp(rawPeriodEnd);
                console.log(`[Stripe Webhook] Valeur finale de current_period_end stockée : ${currentPeriodEnd}`);
                const cancelAtPeriodEnd = subscription.cancel_at_period_end ?? false;
                const cancelAt = toIsoDateFromStripeTimestamp(subscription.cancel_at);
                const canceledAt = toIsoDateFromStripeTimestamp(subscription.canceled_at);
                const status = subscription.status;

                console.log(`[Stripe Webhook] Enregistrement de l'abonnement ${stripeSubscriptionId} [Status: ${status}] pour l'utilisateur ${userId}`);

                // Upsert sécurisé dans Supabase en gérant le conflit unique sur user_id
                const { error: upsertError } = await supabase
                    .from('subscriptions')
                    .upsert({
                        user_id: userId,
                        stripe_customer_id: stripeCustomerId,
                        stripe_subscription_id: stripeSubscriptionId,
                        status: status,
                        plan: plan,
                        current_period_end: currentPeriodEnd,
                        cancel_at_period_end: cancelAtPeriodEnd,
                        cancel_at: cancelAt,
                        canceled_at: canceledAt,
                        updated_at: new Date().toISOString()
                    }, {
                        onConflict: 'user_id'
                    });

                if (upsertError) {
                    console.error('[Stripe Webhook] Erreur lors de l\'upsert Supabase dans subscriptions:', upsertError.message);
                    throw upsertError;
                }

                console.log(`[Stripe Webhook] Abonnement de l'utilisateur ${userId} mis à jour avec succès dans Supabase.`);
                break;
            }

            case 'customer.subscription.updated': {
                const subscription = event.data.object as any;
                const stripeSubscriptionId = subscription.id;

                console.log(`[Stripe Webhook] Traitement de la mise à jour d'abonnement pour ${stripeSubscriptionId}...`);

                const status = subscription.status;
                const rawPeriodEnd = getSubscriptionCurrentPeriodEnd(subscription);
                const currentPeriodEnd = toParisEndOfDayIsoFromStripeTimestamp(rawPeriodEnd);
                console.log(`[Stripe Webhook] Valeur finale de current_period_end stockée : ${currentPeriodEnd}`);
                const cancelAtPeriodEnd = subscription.cancel_at_period_end ?? false;
                const cancelAt = toIsoDateFromStripeTimestamp(subscription.cancel_at);
                const canceledAt = toIsoDateFromStripeTimestamp(subscription.canceled_at);
                
                // Détermination du plan à partir du Price ID configuré en base
                const priceId = subscription.items.data[0]?.price.id;
                let plan: 'monthly' | 'yearly' | undefined = undefined;

                if (priceId === process.env.STRIPE_MONTHLY_PRICE_ID) {
                    plan = 'monthly';
                } else if (priceId === process.env.STRIPE_YEARLY_PRICE_ID) {
                    plan = 'yearly';
                }

                const updateData: any = {
                    status: status,
                    current_period_end: currentPeriodEnd,
                    cancel_at_period_end: cancelAtPeriodEnd,
                    cancel_at: cancelAt,
                    canceled_at: canceledAt,
                    updated_at: new Date().toISOString()
                };

                if (plan) {
                    updateData.plan = plan;
                }

                // Mise à jour de la ligne en filtrant par stripe_subscription_id (sans faire d'upsert pour ne pas créer d'user s'il n'existe pas)
                const { error: updateError, count } = await supabase
                    .from('subscriptions')
                    .update(updateData)
                    .eq('stripe_subscription_id', stripeSubscriptionId);

                if (updateError) {
                    console.error('[Stripe Webhook] Erreur lors de la mise à jour Supabase dans subscriptions:', updateError.message);
                    throw updateError;
                }

                console.log(`[Stripe Webhook] Abonnement ${stripeSubscriptionId} mis à jour dans Supabase. Nouveau statut : ${status}`);
                break;
            }

            case 'customer.subscription.deleted': {
                const subscription = event.data.object as any;
                const stripeSubscriptionId = subscription.id;

                console.log(`[Stripe Webhook] Traitement de la résiliation/suppression d'abonnement pour ${stripeSubscriptionId}...`);

                const rawPeriodEnd = getSubscriptionCurrentPeriodEnd(subscription);
                const currentPeriodEnd = toParisEndOfDayIsoFromStripeTimestamp(rawPeriodEnd);
                console.log(`[Stripe Webhook] Valeur finale de current_period_end stockée : ${currentPeriodEnd}`);

                const cancelAtPeriodEnd = subscription.cancel_at_period_end ?? false;
                const cancelAt = toIsoDateFromStripeTimestamp(subscription.cancel_at);
                const canceledAt = toIsoDateFromStripeTimestamp(subscription.canceled_at);

                // Passage du statut à "canceled" et date de mise à jour (sans supprimer la ligne)
                const { error: deleteError } = await supabase
                    .from('subscriptions')
                    .update({
                        status: 'canceled',
                        current_period_end: currentPeriodEnd,
                        cancel_at_period_end: cancelAtPeriodEnd,
                        cancel_at: cancelAt,
                        canceled_at: canceledAt,
                        updated_at: new Date().toISOString()
                    })
                    .eq('stripe_subscription_id', stripeSubscriptionId);

                if (deleteError) {
                    console.error('[Stripe Webhook] Erreur lors du passage au statut canceled dans Supabase:', deleteError.message);
                    throw deleteError;
                }

                console.log(`[Stripe Webhook] Abonnement ${stripeSubscriptionId} marqué comme 'canceled' avec succès.`);
                break;
            }

            default:
                console.log(`[Stripe Webhook] Événement de type '${event.type}' reçu mais non géré.`);
                break;
        }

        // Réponse positive pour Stripe
        return NextResponse.json({ received: true });
    } catch (error: any) {
        console.error('[Stripe Webhook] Exception critique lors du traitement de l\'événement :', error);
        // Retourner un statut 500 sobre sans divulguer d'informations système critiques
        return NextResponse.json(
            { error: 'Erreur interne lors du traitement de la synchronisation.' },
            { status: 500 }
        );
    }
}
