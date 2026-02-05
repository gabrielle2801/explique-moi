import { useState, useEffect, useRef, useCallback } from 'react';

interface UseSpeechReturn {
    isSupported: boolean;
    isPlaying: boolean;
    isPaused: boolean;
    speak: (text: string) => void;
    pause: () => void;
    resume: () => void;
    cancel: () => void;
}

export function useSpeech(): UseSpeechReturn {
    const [isSupported, setIsSupported] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    // We keep a reference to the active utterance(s) to manage events if needed, 
    // although browsers fire global events on window.speechSynthesis too (but less reliable).
    // Better to bind events to the Utterance object itself.
    const playingRef = useRef(false);

    useEffect(() => {
        setIsSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
    }, []);

    const getFrenchVoice = useCallback(() => {
        const voices = window.speechSynthesis.getVoices();
        // Priority: fr-FR (Google), fr-FR (Microsoft), any 'fr'
        return (
            voices.find(v => v.lang === 'fr-FR' && v.name.includes('Google')) ||
            voices.find(v => v.lang === 'fr-FR') ||
            voices.find(v => v.lang.startsWith('fr')) ||
            null // fallback to default if no french
        );
    }, []);

    const [voicesLoaded, setVoicesLoaded] = useState(false);

    // Ensure voices are loaded (Chrome compatibility)
    useEffect(() => {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            const handleVoicesChanged = () => {
                const voices = window.speechSynthesis.getVoices();
                if (voices.length > 0) {
                    setVoicesLoaded(true);
                }
            };

            window.speechSynthesis.onvoiceschanged = handleVoicesChanged;

            // Check immediately in case they are already loaded
            handleVoicesChanged();

            return () => {
                window.speechSynthesis.onvoiceschanged = null;
            };
        }
    }, []);

    const cancel = useCallback(() => {
        if (!isSupported) return;
        window.speechSynthesis.cancel();
        setIsPlaying(false);
        setIsPaused(false);
        playingRef.current = false;
    }, [isSupported]);

    const pause = useCallback(() => {
        if (!isSupported) return;
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
            window.speechSynthesis.pause();
            setIsPaused(true);
        }
    }, [isSupported]);

    const resume = useCallback(() => {
        if (!isSupported) return;
        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
            setIsPaused(false);
        }
    }, [isSupported]);

    const speak = useCallback((text: string) => {
        if (!isSupported) return;

        // 1. Cancel any current speech
        cancel();

        // 2. Split text into chunks (sentences) to avoid truncation
        // Regex splits on punctuation (. ! ?) followed by space or end of string. 
        // We keep the punctuation in the split if possible, or just append it back.
        // A simple robust way: split by sentences.
        const sentences = text.match(/[^.!?]+[.!?]*(\s|$)/g) || [text];

        const voice = getFrenchVoice();

        // If we don't have a voice yet but they might be loading, we can't do much async in this sync callback easily without a promise wrapper.
        // However, since we track voicesLoaded, we can trust getFrenchVoice returns best available.
        // If getFrenchVoice returns null, it falls back to system default implicitly by not setting .voice.


        // Queue each sentence
        sentences.forEach((sentence, index) => {
            const utterance = new SpeechSynthesisUtterance(sentence.trim());

            if (voice) utterance.voice = voice;
            utterance.rate = 0.9; // Slightly slower
            utterance.pitch = 1.0;
            utterance.lang = 'fr-FR'; // Fallback hint

            // Event handling
            utterance.onstart = () => {
                // If it's the first sentence, set playing
                if (index === 0) {
                    setIsPlaying(true);
                    setIsPaused(false);
                    playingRef.current = true;
                }
            };

            utterance.onend = () => {
                // Determine if this is the last one in the current queue?
                // This is tricky because we might queue multiple. 
                // We'll rely on global `speaking` check via a small timeout or just check 'pending'.
                // Ideally, if it's the last index, we are done.
                if (index === sentences.length - 1) {
                    setIsPlaying(false);
                    setIsPaused(false);
                    playingRef.current = false;
                }
            };

            utterance.onerror = (e) => {
                console.error("Speech error", e);
                setIsPlaying(false);
                playingRef.current = false;
            };

            window.speechSynthesis.speak(utterance);
        });

    }, [isSupported, getFrenchVoice, cancel]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            cancel();
        };
    }, [cancel]);

    return {
        isSupported,
        isPlaying,
        isPaused,
        speak,
        pause,
        resume,
        cancel
    };
}
