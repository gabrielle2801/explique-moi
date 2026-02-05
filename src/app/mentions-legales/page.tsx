import Link from 'next/link';
import pageStyles from '../page.module.css';

export default function MentionsLegales() {
    return (
        <div className={pageStyles.wrapper}>
            <header className={pageStyles.header}>
                <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}>
                    ← Retour
                </Link>
                <div className={pageStyles.logo} style={{ fontSize: '1.2rem' }}>Mentions légales</div>
            </header>

            <div className="card fade-in" style={{ marginTop: '20px' }}>
                <h1 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Mentions légales</h1>

                <section style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Éditeur du site</h2>
                    <p>Explique-moi</p>
                    <p>Responsable de publication : [Ton nom ou nom de ta structure]</p>
                    <p>Adresse e-mail de contact : [ton email]</p>
                </section>

                <section style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Hébergement</h2>
                    <p>Le site Explique-moi est hébergé par :</p>
                    <p>Vercel Inc.</p>
                    <p>440 N Barranca Ave #4133</p>
                    <p>Covina, CA 91723</p>
                    <p>États-Unis</p>
                    <p>Site web : <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" style={{color: 'var(--primary-color)'}}>https://vercel.com</a></p>
                </section>

                <section style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Objet du site</h2>
                    <p>Explique-moi est une application éducative destinée aux familles. Elle aide les parents à répondre simplement aux questions des enfants âgés de 5 à 8 ans, dans un cadre accompagné par un adulte.</p>
                </section>

                <section style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Propriété intellectuelle</h2>
                    <p>L’ensemble des contenus présents sur le site (textes, réponses, activités, structure de l’application) est protégé par le droit d’auteur. Toute reproduction, diffusion ou utilisation sans autorisation est interdite.</p>
                </section>

                <section>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Responsabilité</h2>
                    <p>Les informations proposées ont une vocation pédagogique et informative. Elles ne remplacent en aucun cas l’avis d’un professionnel.</p>
                </section>
            </div>
        </div>
    );
}
