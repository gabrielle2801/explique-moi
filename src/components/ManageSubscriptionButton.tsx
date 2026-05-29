'use client';

import { useState } from 'react';

interface ManageSubscriptionButtonProps {
    className?: string;
}

/**
 * Bouton Client de gestion d'abonnement Stripe Customer Portal.
 */
export default function ManageSubscriptionButton({ className }: ManageSubscriptionButtonProps) {
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleOpenPortal = async () => {
        setLoading(true);
        setErrorMessage(null);

        try {
            const response = await fetch('/api/stripe/portal', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error('Response status error');
            }

            const data = await response.json();
            
            if (data.url) {
                window.location.href = data.url;
            } else {
                throw new Error('URL is missing in response');
            }
        } catch (error) {
            console.error('[Portal Button] Erreur lors de l\'appel API :', error);
            setErrorMessage('Impossible d’ouvrir le portail pour le moment. Réessayez dans quelques instants.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ width: '100%' }}>
            <button
                onClick={handleOpenPortal}
                disabled={loading}
                className={className}
            >
                {loading ? 'Chargement du portail...' : 'Gérer mon abonnement'}
            </button>
            {errorMessage && (
                <div 
                    style={{
                        marginTop: '12px',
                        padding: '10px 12px',
                        borderRadius: '6px',
                        background: '#fef2f2',
                        border: '1px solid #fecaca',
                        color: '#991b1b',
                        fontSize: '0.85rem',
                        textAlign: 'left'
                    }}
                >
                    {errorMessage}
                </div>
            )}
        </div>
    );
}
