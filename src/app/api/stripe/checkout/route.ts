import { createClient } from '../../../../lib/supabase/server';
import { getStripe } from '../../../../lib/stripe/server';
import { NextResponse } from 'next/server';

/**
 * Route API POST /api/stripe/checkout
 * Crée une session Stripe Checkout sécurisée pour s'abonner au plan mensuel ou annuel.
 */
export async function POST(request: Request) {
    try {
        // 1. Vérification sécurisée de l'utilisateur connecté côté serveur
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json(
                { error: 'Non connecté', redirectTo: '/parent/login' },
                { status: 401 }
            );
        }

        // 2. Extraction et validation stricte du plan demandé
        const body = await request.json().catch(() => ({}));
        const { plan } = body;

        if (plan !== 'monthly' && plan !== 'yearly') {
            return NextResponse.json(
                { error: "Plan invalide. Valeurs acceptées : 'monthly' ou 'yearly'." },
                { status: 400 }
            );
        }

        // 3. Sélection du Price ID côté serveur uniquement
        const priceId = plan === 'monthly'
            ? process.env.STRIPE_MONTHLY_PRICE_ID
            : process.env.STRIPE_YEARLY_PRICE_ID;

        if (!priceId) {
            console.error(`[Stripe Checkout] Erreur de configuration : Price ID manquant pour le plan '${plan}'`);
            return NextResponse.json(
                { error: "Configuration Stripe manquante sur le serveur (Price ID non défini)." },
                { status: 500 }
            );
        }

        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

        // 4. Initialisation de Stripe (lève une exception si STRIPE_SECRET_KEY est manquante)
        const stripe = getStripe();

        // 5. Création de la session Stripe Checkout
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            mode: 'subscription',
            success_url: `${siteUrl}/parent?checkout=success`,
            cancel_url: `${siteUrl}/premium?checkout=cancel`,
            metadata: {
                user_id: user.id,
                plan: plan,
            },
            customer_email: user.email || undefined,
        });

        if (!session.url) {
            throw new Error("L'URL de paiement n'a pas pu être générée par Stripe.");
        }

        return NextResponse.json({ url: session.url });
    } catch (error: any) {
        console.error("[Stripe Checkout API] Exception critique :", error);
        return NextResponse.json(
            { error: error.message || "Une erreur est survenue lors de l'initialisation du tunnel Stripe." },
            { status: 500 }
        );
    }
}
