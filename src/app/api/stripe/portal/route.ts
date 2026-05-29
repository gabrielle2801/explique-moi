import { createClient } from '../../../../lib/supabase/server';
import { getStripe } from '../../../../lib/stripe/server';
import { NextResponse } from 'next/server';

/**
 * Route API POST /api/stripe/portal
 * Génère une session Stripe Customer Portal pour l'utilisateur authentifié.
 */
export async function POST(request: Request) {
    try {
        const supabase = createClient();
        
        // 1. Récupération de l'utilisateur connecté de manière sécurisée côté serveur
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        
        if (authError || !user) {
            console.warn('[Stripe Portal API] Tentative d\'accès non autorisé ou session invalide.');
            return NextResponse.json(
                { error: 'Vous devez être connecté pour accéder à cet espace.' },
                { status: 401 }
            );
        }

        // 2. Recherche du stripe_customer_id associé en base de données
        const { data: subscription, error: dbError } = await supabase
            .from('subscriptions')
            .select('stripe_customer_id')
            .eq('user_id', user.id)
            .maybeSingle();

        if (dbError) {
            console.error(`[Stripe Portal API] Erreur de base de données pour l'utilisateur ${user.id}:`, dbError.message);
            return NextResponse.json(
                { error: 'Impossible de vérifier votre statut de facturation actuellement.' },
                { status: 500 }
            );
        }

        const stripeCustomerId = subscription?.stripe_customer_id;
        
        if (!stripeCustomerId) {
            console.warn(`[Stripe Portal API] Aucun stripe_customer_id trouvé pour l'utilisateur ${user.id}`);
            return NextResponse.json(
                { error: 'Aucun dossier de facturation Stripe n\'a été trouvé pour votre compte.' },
                { status: 404 }
            );
        }

        // 3. Initialisation de Stripe et création de la session du portail client
        const stripe = getStripe();
        const returnUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/parent`;

        console.log(`[Stripe Portal API] Création d'une session portail pour le customer ${stripeCustomerId}`);
        const session = await stripe.billingPortal.sessions.create({
            customer: stripeCustomerId,
            return_url: returnUrl,
        });

        // 4. Renvoi de l'URL de redirection
        return NextResponse.json({ url: session.url });
    } catch (err: any) {
        console.error('[Stripe Portal API] Erreur critique lors de la génération du portail Stripe :', err);
        return NextResponse.json(
            { error: 'Une erreur est survenue lors de l\'ouverture du portail de facturation. Réessayez dans quelques instants.' },
            { status: 500 }
        );
    }
}

/**
 * Gestionnaire pour les méthodes non autorisées
 */
export async function GET() {
    return NextResponse.json({ error: 'Méthode non autorisée.' }, { status: 405 });
}

export async function PUT() {
    return NextResponse.json({ error: 'Méthode non autorisée.' }, { status: 405 });
}

export async function DELETE() {
    return NextResponse.json({ error: 'Méthode non autorisée.' }, { status: 405 });
}
