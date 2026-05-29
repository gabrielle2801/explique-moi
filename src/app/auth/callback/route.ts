import { NextResponse } from 'next/server';
import { createClient } from '../../../lib/supabase/server';

/**
 * Route handler qui gère la redirection après le clic sur le lien magique.
 * Il échange le code PKCE contre une session Supabase active et configure les cookies.
 */
export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url);
    const code = searchParams.get('code');
    const next = searchParams.get('next') ?? '/parent';

    if (code) {
        const supabase = createClient();
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (!error) {
            return NextResponse.redirect(`${origin}${next}`);
        }
    }

    // En cas d'échec, redirige vers la page de login parent avec un paramètre d'erreur
    return NextResponse.redirect(`${origin}/parent/login?error=auth_failed`);
}
