import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '../../lib/supabase/server';
import { getUserEntitlement } from '../../lib/premium/entitlements';
import ParentLogoutButton from '../../components/ParentLogoutButton';
import ManageSubscriptionButton from '../../components/ManageSubscriptionButton';
import styles from './parent.module.css';

/**
 * Page d'Espace Parent (/parent).
 * Protégée côté serveur : redirige vers le login si la session n'est pas active.
 */
export default async function ParentPage() {
    const supabase = createClient();
    
    // Récupération de l'utilisateur de manière sécurisée côté serveur
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/parent/login');
    }

    const entitlement = await getUserEntitlement(user.id);

    // Récupération directe des informations d'abonnement pour le portail client
    const { data: subscription } = await supabase
        .from('subscriptions')
        .select('stripe_customer_id, status, current_period_end, cancel_at_period_end, cancel_at, canceled_at')
        .eq('user_id', user.id)
        .maybeSingle();

    const hasScheduledCancellation = 
        (subscription?.cancel_at_period_end === true || Boolean(subscription?.cancel_at)) &&
        (subscription?.status === 'active' || subscription?.status === 'trialing');

    const displayDate = subscription?.current_period_end || subscription?.cancel_at || null;

    return (
        <div className={styles.wrapper}>
            <div className={styles.card}>
                <header className={styles.header}>
                    <div className={styles.logo}>Explique-moi 👑</div>
                    <h1 className={styles.title}>Votre espace parent</h1>
                </header>

                <div className={styles.emailDisplay}>
                    {user.email}
                </div>

                <div className={styles.statusDisplay}>
                    {entitlement === 'premium' ? (
                        <div className={styles.statusPremium}>
                            <p className={styles.statusLabel}>Statut actuel : Premium 👑</p>
                            {hasScheduledCancellation ? (
                                <p className={styles.statusDescriptionCanceled}>
                                    {displayDate ? (
                                        `Votre abonnement reste actif jusqu’au ${new Intl.DateTimeFormat('fr-FR', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric',
                                            timeZone: 'Europe/Paris'
                                        }).format(new Date(displayDate))}.`
                                    ) : (
                                        "Votre abonnement reste actif jusqu’à la fin de la période en cours."
                                    )}
                                </p>
                            ) : (
                                <p className={styles.statusDescription}>
                                    Votre espace parent vous donne accès à toutes les fonctionnalités Premium.
                                </p>
                            )}
                        </div>
                    ) : (
                        <div className={styles.statusFree}>
                            <p className={styles.statusLabel}>Statut actuel : Gratuit</p>
                            <p className={styles.statusDescription}>
                                L’abonnement Premium sera bientôt disponible.
                            </p>
                        </div>
                    )}
                </div>

                {subscription?.stripe_customer_id && (
                    <div className={styles.portalSection}>
                        <p className={styles.portalText}>
                            Vous pouvez gérer votre abonnement, vos moyens de paiement et vos factures depuis votre espace sécurisé.
                        </p>
                        <ManageSubscriptionButton className={styles.portalBtn} />
                    </div>
                )}

                <ParentLogoutButton className={styles.logoutBtn} />

                <Link href="/" className={styles.backLink}>
                    ← Revenir à l&apos;accueil
                </Link>
            </div>
        </div>
    );
}

