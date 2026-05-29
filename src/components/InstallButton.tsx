"use client";

import { useEffect, useState } from "react";

export default function InstallButton() {
    const [promptEvent, setPromptEvent] = useState<any>(null);

    useEffect(() => {
        const handler = (e: any) => {
            e.preventDefault();
            setPromptEvent(e);
        };

        window.addEventListener("beforeinstallprompt", handler);

        return () => {
            window.removeEventListener("beforeinstallprompt", handler);
        };
    }, []);

    const installApp = async () => {
        if (!promptEvent) return;

        promptEvent.prompt();

        const choice = await promptEvent.userChoice;

        if (choice.outcome === "accepted") {
            console.log("PWA installée");
        }

        setPromptEvent(null);
    };

    if (!promptEvent) return null;

    return (
        <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-4 text-center mt-4 max-w-sm mx-auto">
            <p className="font-semibold text-indigo-900 mb-2">✨ Astuce</p>
            <p className="text-sm text-indigo-800 mb-3">Ajoute Explique-moi à ton écran d&apos;accueil pour retrouver la question du jour.</p>
            <button
                onClick={installApp}
                className="rounded-xl bg-indigo-600 px-4 py-3 text-white font-semibold hover:bg-indigo-700 transition"
            >
                Ajouter à l&apos;écran d&apos;accueil
            </button>
        </div>
    );
}
