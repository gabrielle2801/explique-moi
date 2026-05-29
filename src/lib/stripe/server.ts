import Stripe from 'stripe';

let stripeInstance: any = null;

/**
 * Récupère l'instance Stripe configurée.
 * L'instance n'est créée qu'au moment de l'appel (lazy loading) afin d'éviter
 * l'usage de clés fictives et les plantages lors de la compilation statique (build Next.js).
 * 
 * Si la clé secrète STRIPE_SECRET_KEY est absente lors d'un appel réel en production,
 * une erreur explicite est levée.
 * 
 * @returns L'instance active de Stripe (type any pour éviter les conflits de namespace TS)
 */
export function getStripe(): any {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    
    if (!secretKey) {
        throw new Error(
            "La variable d'environnement STRIPE_SECRET_KEY est manquante. " +
            "Veuillez configurer votre clé secrète Stripe dans .env.local."
        );
    }

    if (!stripeInstance) {
        stripeInstance = new Stripe(secretKey, {
            apiVersion: '2026-04-22.dahlia' as any,
            typescript: true,
        });
    }

    return stripeInstance;
}
