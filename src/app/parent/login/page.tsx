'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '../../../lib/supabase/client';
import styles from '../parent.module.css';

/**
 * Page de connexion de l'Espace Parent.
 * Utilise la connexion par email OTP / lien magique sans mot de passe.
 */
export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const supabase = createClient();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedEmail = email.trim();
        if (!trimmedEmail) return;

        setLoading(true);
        setMessage(null);

        // Détermination dynamique de l'URL de redirection pour une robustesse maximale (dev et prod)
        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');
        const redirectTo = `${siteUrl}/auth/callback`;

        try {
            const { error } = await supabase.auth.signInWithOtp({
                email: trimmedEmail,
                options: {
                    emailRedirectTo: redirectTo,
                },
            });

            if (error) {
                console.error("Erreur d'envoi OTP:", error);
                setMessage({
                    type: 'error',
                    text: "Une erreur est survenue lors de l'envoi du lien. Veuillez vérifier l'adresse e-mail et réessayer."
                });
            } else {
                setMessage({
                    type: 'success',
                    text: "Vérifiez votre boîte mail pour continuer."
                });
            }
        } catch (err) {
            console.error('Erreur inattendue:', err);
            setMessage({
                type: 'error',
                text: "Une erreur inattendue est survenue. Veuillez réessayer."
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.card}>
                <header className={styles.header}>
                    <div className={styles.logo}>Explique-moi 🌟</div>
                    <h1 className={styles.title}>Connexion parent</h1>
                    <p className={styles.text}>
                        Connectez-vous pour accéder à votre espace parent ou continuer votre abonnement en toute sécurité.
                    </p>
                </header>

                {message && (
                    <div className={`${styles.message} ${message.type === 'success' ? styles.success : styles.error}`}>
                        <span>{message.type === 'success' ? '✉️' : '⚠️'}</span>
                        <p>{message.text}</p>
                    </div>
                )}

                <form onSubmit={handleLogin} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="email" className={styles.label}>Adresse e-mail</label>
                        <input
                            type="email"
                            id="email"
                            required
                            placeholder="parent@exemple.com"
                            className={styles.input}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={loading}
                        />
                    </div>

                    <button
                        type="submit"
                        className={styles.submitBtn}
                        disabled={loading || !email.trim()}
                    >
                        {loading ? 'Envoi en cours...' : 'Recevoir mon lien de connexion'}
                    </button>
                </form>

                <Link href="/premium" className={styles.backLink}>
                    ← Retour aux offres Premium
                </Link>
            </div>
        </div>
    );
}
