import { createBrowserClient } from '@supabase/ssr';

/**
 * Crée un client Supabase pour une utilisation dans le navigateur (Composants Clients Next.js).
 */
export function createClient() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder-url-during-build.supabase.co';
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key-during-build';

    return createBrowserClient(
        supabaseUrl,
        supabaseAnonKey
    );
}
