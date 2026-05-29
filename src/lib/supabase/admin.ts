import { createClient } from '@supabase/supabase-js';

/**
 * Crée un client d'administration Supabase.
 * Ce client utilise la clé de service secrète SUPABASE_SERVICE_ROLE_KEY,
 * lui permettant de contourner les politiques RLS pour insérer ou mettre à jour
 * les abonnements dans la table `subscriptions` depuis la route de webhook Stripe.
 * 
 * IMPORTANT : Cette clé et ce client ne doivent JAMAIS être exposés ou exécutés
 * sur le navigateur (côté client).
 * 
 * Si NEXT_PUBLIC_SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY sont manquants
 * au moment de l'appel au runtime, une erreur explicite est levée.
 * 
 * @returns Le client d'administration Supabase
 */
export function createAdminClient() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl) {
        throw new Error(
            "Configuration Supabase Admin manquante : la variable d'environnement " +
            "NEXT_PUBLIC_SUPABASE_URL est indéfinie."
        );
    }

    if (!serviceRoleKey) {
        throw new Error(
            "Configuration Supabase Admin critique manquante : la variable d'environnement " +
            "SUPABASE_SERVICE_ROLE_KEY est indéfinie. Veuillez configurer cette variable sur le serveur."
        );
    }

    return createClient(supabaseUrl, serviceRoleKey, {
        auth: {
            persistSession: false,
            autoRefreshToken: false,
        },
    });
}
