import { createClient } from '../supabase/server';

/**
 * Détermine si un statut d'abonnement donne droit à l'offre Premium.
 * Seuls les statuts 'active' ou 'trialing' sont considérés comme premium.
 * 
 * @param status Le statut de l'abonnement à évaluer
 * @returns true si le statut est actif ou en période d'essai, false sinon
 */
export function isPremiumStatus(status: string | null | undefined): boolean {
    return status === 'active' || status === 'trialing';
}

/**
 * Récupère le niveau d'accès (entitlement) d'un utilisateur à partir de son ID.
 * En cas d'erreur de base de données, de table absente ou de configuration manquante,
 * la fonction retourne silencieusement 'free' pour ne pas bloquer l'application.
 * 
 * @param userId L'identifiant de l'utilisateur
 * @returns 'premium' ou 'free'
 */
export async function getUserEntitlement(userId: string): Promise<'free' | 'premium'> {
    if (!userId) {
        return 'free';
    }

    try {
        const supabase = createClient();
        const { data, error } = await supabase
            .from('subscriptions')
            .select('status')
            .eq('user_id', userId)
            .maybeSingle();

        if (error) {
            if (process.env.NODE_ENV === 'development') {
                console.warn(
                    `[Premium Entitlements] Discret warning: Cannot fetch subscription for user ${userId}. Defaulting to 'free'. Details:`, 
                    error.message
                );
            }
            return 'free';
        }

        if (data && isPremiumStatus(data.status)) {
            return 'premium';
        }
    } catch (err) {
        if (process.env.NODE_ENV === 'development') {
            console.warn(
                `[Premium Entitlements] Discret warning: Exception caught in getUserEntitlement. Defaulting to 'free'. Details:`, 
                err
            );
        }
    }

    return 'free';
}
