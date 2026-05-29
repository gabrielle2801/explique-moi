'use client';

import { useRouter } from 'next/navigation';
import { createClient } from '../lib/supabase/client';
import { useState } from 'react';

interface ParentLogoutButtonProps {
    className?: string;
}

/**
 * Composant Client bouton de déconnexion pour l'espace parent.
 */
export default function ParentLogoutButton({ className }: ParentLogoutButtonProps) {
    const router = useRouter();
    const supabase = createClient();
    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        setLoading(true);
        try {
            await supabase.auth.signOut();
            router.push('/');
            router.refresh();
        } catch (error) {
            console.error('Erreur lors de la déconnexion:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleLogout}
            disabled={loading}
            className={className}
        >
            {loading ? 'Déconnexion...' : 'Se déconnecter'}
        </button>
    );
}
