"use client";

import { useEffect, useState } from "react";

export default function IosInstallHint() {
    const [isIos, setIsIos] = useState(false);
    const [isStandalone, setIsStandalone] = useState(false);

    useEffect(() => {
        const checkIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
        const checkStandalone = window.matchMedia("(display-mode: standalone)").matches || ("standalone" in window.navigator && (window.navigator as any).standalone === true);

        setIsIos(checkIos);
        setIsStandalone(checkStandalone);
    }, []);

    if (!isIos || isStandalone) return null;

    return (
        <div className="rounded-xl bg-blue-50 border border-blue-100 p-4 text-sm text-blue-900 mt-4">
            <p className="font-semibold mb-2">✨ Astuce : Ajoute Explique-moi à ton écran d&apos;accueil</p>
            <ol className="list-decimal list-inside space-y-1">
                <li>Appuie sur le bouton <strong>Partager</strong> en bas de l&apos;écran</li>
                <li>Choisis <strong>Sur l&apos;écran d&apos;accueil</strong></li>
            </ol>
        </div>
    );
}
