import Link from 'next/link';
import pageStyles from '../page.module.css';

export default function Confidentialite() {
    return (
        <div className={pageStyles.wrapper} style={{ padding: '0 20px', maxWidth: '800px', margin: '0 auto' }}>
            <header className={pageStyles.header} style={{ borderBottom: '1px solid var(--border)', padding: '20px 0', marginBottom: '30px' }}>
                <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--primary-color)', fontWeight: 'bold', fontSize: '1rem', transition: 'var(--transition-fast)' }}>
                    ← Retour à l’accueil
                </Link>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '600' }}>Espace Confiance</div>
            </header>

            <div className="card fade-in" style={{ padding: '40px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', background: 'var(--card)', marginBottom: '50px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '30px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary-color)', background: 'var(--primary-light)', padding: '4px 12px', borderRadius: '50px', alignSelf: 'flex-start' }}>
                        Charte Vie Privée
                    </span>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-main)', margin: '0', letterSpacing: '-0.5px' }}>
                        Politique de confidentialité
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: '5px 0 0 0' }}>
                        Dernière mise à jour : <strong>29 mai 2026</strong>
                    </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', lineHeight: '1.6', color: 'var(--text-main)' }}>
                    
                    {/* 1. Introduction */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            1. Introduction
                        </h2>
                        <p style={{ margin: '0 0 10px 0' }}>
                            <strong>Explique-moi</strong> est une application conçue pour les familles. Notre objectif principal est d’aider les parents à expliquer simplement et de manière adaptée des questions posées par des enfants curieux âgés de 5 à 8 ans.
                        </p>
                        <p style={{ margin: '0', fontStyle: 'italic', color: 'var(--text-muted)' }}>
                            « Explique-moi accorde une attention particulière à la protection des données des familles. »
                        </p>
                    </section>

                    {/* 2. Données collectées */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            2. Données collectées
                        </h2>
                        <p style={{ margin: '0 0 12px 0' }}>
                            Nous limitons la collecte de données au strict nécessaire pour vous fournir un service de qualité. Les données collectées comprennent :
                        </p>
                        <ul style={{ margin: '0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <li>
                                <strong>Adresse email du parent :</strong> nécessaire pour la création de votre compte, la connexion sécurisée et l’accès à votre espace parent.
                            </li>
                            <li>
                                <strong>Informations d’abonnement (Stripe) :</strong> statut de l’abonnement, type d’offre, identifiants techniques de transaction Stripe et date de fin de la période de facturation.
                            </li>
                            <li>
                                <strong>Questions posées :</strong> <span style={{ fontStyle: 'italic' }}>« Les questions saisies sont traitées par l’application afin de rechercher une réponse adaptée. Elles peuvent apparaître dans des journaux techniques temporaires nécessaires au fonctionnement, au diagnostic ou à la sécurité du service. »</span>
                            </li>
                            <li>
                                <strong>Empreinte technique temporaire :</strong> utilisée uniquement pour appliquer le quota gratuit quotidien d’utilisation (voir section 6).
                            </li>
                            <li>
                                <strong>Logs de navigation minimaux :</strong> données techniques de diagnostic courantes collectées par nos outils d’hébergement pour assurer la sécurité et la stabilité du site.
                            </li>
                        </ul>
                    </section>

                    {/* 3. Données non collectées */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px', background: 'rgba(16, 185, 129, 0.03)', padding: '15px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#10B981', marginBottom: '12px', marginTop: '0' }}>
                            3. Données non collectées
                        </h2>
                        <p style={{ margin: '0 0 12px 0' }}>
                            Parce que nous respectons scrupuleusement la vie privée de vos enfants, nous garantissons les points suivants :
                        </p>
                        <ul style={{ margin: '0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <li><strong>Aucun compte enfant :</strong> tous les comptes créés sont exclusivement des comptes parents.</li>
                            <li><strong>Aucun email d’enfant</strong> n’est demandé ni collecté.</li>
                            <li><strong>Aucun prénom d’enfant</strong> n’est requis pour faire fonctionner l’application.</li>
                            <li><strong>Aucune donnée bancaire stockée par Explique-moi :</strong> vos informations de paiement sont traitées de bout en bout de manière externe et sécurisée.</li>
                            <li><strong>Aucune publicité comportementale ou ciblée :</strong> votre navigation et vos questions ne servent jamais à profiler vos enfants pour des annonceurs.</li>
                        </ul>
                    </section>

                    {/* 4. Authentification parent */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            4. Authentification parent
                        </h2>
                        <p style={{ margin: '0' }}>
                            La gestion des comptes et la sécurité de l’accès à l’espace parent reposent sur le service <strong>Supabase Auth</strong>.
                            La connexion se fait exclusivement par lien magique (Magic Link) ou code à usage unique (OTP) envoyé directement sur votre adresse email. 
                            <strong>Aucun mot de passe n’est requis ou stocké</strong> dans notre application, éliminant ainsi les risques liés à la perte ou au vol de mots de passe.
                        </p>
                    </section>

                    {/* 5. Paiements */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            5. Paiements et facturation
                        </h2>
                        <p style={{ margin: '0' }}>
                            Les paiements et la gestion des abonnements premium sont entièrement délégués à notre partenaire de confiance Stripe.
                        </p>
                        <p style={{ margin: '10px 0 0 0', fontStyle: 'italic', background: 'var(--bg)', padding: '12px', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--primary-color)' }}>
                            « Les paiements sont gérés par Stripe. Explique-moi ne voit pas et ne stocke pas les numéros de carte bancaire. Stripe peut traiter les données nécessaires au paiement, à la facturation, à la lutte contre la fraude et au respect de ses obligations légales. »
                        </p>
                    </section>

                    {/* 6. Quota gratuit */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            6. Limite d’usage gratuit (Quota)
                        </h2>
                        <p style={{ margin: '0 0 10px 0' }}>
                            Afin de garantir un accès équitable et de prévenir les abus sur notre offre gratuite, nous mesurons le nombre de questions quotidiennes.
                        </p>
                        <p style={{ margin: '0', fontWeight: '500' }}>
                            « Pour appliquer la limite gratuite, l’application peut utiliser une empreinte technique dérivée de l’adresse IP. L’adresse IP n’est pas stockée en clair dans ce mécanisme. Cette empreinte est temporaire et utilisée uniquement pour limiter l’usage gratuit quotidien. »
                        </p>
                    </section>

                    {/* 7. Services tiers utilisés */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            7. Partenaires et services utilisés
                        </h2>
                        <p style={{ margin: '0 0 10px 0' }}>
                            Nous faisons appel à des infrastructures Cloud hautement sécurisées pour le fonctionnement de notre application :
                        </p>
                        <ul style={{ margin: '0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <li><strong>Supabase :</strong> stockage des données utilisateur sécurisé et système d’authentification parent.</li>
                            <li><strong>Stripe :</strong> traitement hautement sécurisé des abonnements et paiements.</li>
                            <li><strong>Vercel :</strong> hébergement des pages web et de l’infrastructure d’exécution de l’application.</li>
                            <li><strong>Vercel KV (Redis) :</strong> stockage technique éphémère requis pour la gestion du quota quotidien par empreinte IP.</li>
                        </ul>
                    </section>

                    {/* 8. Sécurité et usage par les enfants */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            8. Sécurité et usage par les enfants
                        </h2>
                        <p style={{ margin: '0 0 10px 0' }}>
                            L’application Explique-moi est conçue pour accompagner des moments de complicité en famille.
                            <strong>L’usage de l’application doit se faire sous la responsabilité et l’accompagnement d’un adulte.</strong>
                        </p>
                        <p style={{ margin: '0' }}>
                            Nous recommandons instamment aux parents de veiller à ce que l’enfant ne saisisse pas d’informations identifiantes (telles que son nom complet, son adresse personnelle, le nom de son école, son numéro de téléphone ou tout autre détail privé) lors de la formulation des questions.
                        </p>
                    </section>

                    {/* 9. Durées de conservation */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            9. Durées de conservation des données
                        </h2>
                        <p style={{ margin: '0 0 10px 0' }}>
                            Nous appliquons des règles strictes et proportionnées de conservation de vos données :
                        </p>
                        <ul style={{ margin: '0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <li>
                                <strong>Email parent :</strong> conservé tant que votre compte parent existe. En cas de demande de suppression de votre part, il sera définitivement supprimé.
                            </li>
                            <li>
                                <strong>Données d’abonnement :</strong> conservées aussi longtemps que nécessaire pour gérer votre abonnement actif et respecter nos obligations légales et comptables de facturation.
                            </li>
                            <li>
                                <strong>Empreintes de quota :</strong> conservées temporairement selon le fonctionnement et la durée technique du quota quotidien.
                            </li>
                        </ul>
                    </section>

                    {/* 10. Vos droits RGPD */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            10. Vos droits (RGPD)
                        </h2>
                        <p style={{ margin: '0 0 10px 0' }}>
                            Conformément à la réglementation européenne sur la protection des données (RGPD), vous disposez de droits fondamentaux sur vos données personnelles :
                        </p>
                        <ul style={{ margin: '0 0 15px 0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <li><strong>Droit d’accès :</strong> savoir quelles données nous détenons à votre sujet.</li>
                            <li><strong>Droit de rectification :</strong> demander la correction de données inexactes ou incomplètes.</li>
                            <li><strong>Droit de suppression (effacement) :</strong> demander la suppression de votre compte et de vos données.</li>
                            <li><strong>Droit d’opposition :</strong> vous opposer à certains traitements pour des raisons légitimes.</li>
                            <li><strong>Droit de limitation :</strong> suspendre le traitement de vos données le temps d’une vérification.</li>
                        </ul>
                        <p style={{ margin: '0' }}>
                            Pour exercer l’un de ces droits, vous pouvez nous contacter directement par email à l’adresse indiquée dans la section suivante.
                        </p>
                    </section>

                    {/* 11 & 12. Contact et Mise à jour */}
                    <section style={{ background: 'var(--primary-light)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '10px', marginTop: '0' }}>
                            11. Contact
                        </h2>
                        <p style={{ margin: '0 0 15px 0' }}>
                            Pour toute question relative à cette politique de confidentialité ou pour exercer vos droits, vous pouvez nous écrire directement par email à l’adresse suivante :
                        </p>
                        <div style={{ display: 'inline-block', background: 'var(--card)', padding: '10px 20px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontWeight: 'bold', fontSize: '1.05rem', color: 'var(--primary-color)', fontFamily: 'monospace', wordBreak: 'break-all' }}>
                            explique.moi.app@gmail.com
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}
