import { useState, useEffect, useRef, useCallback } from 'react';

interface UseVoiceInputReturn {
    isSupported: boolean;
    isListening: boolean;
    error: string | null;
    startListening: (onResult: (text: string) => void) => void;
    stopListening: () => void;
}

export function useVoiceInput(): UseVoiceInputReturn {
    const [isSupported, setIsSupported] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Use a ref to hold the recognition instance so we can access it in cleanup/callbacks
    const recognitionRef = useRef<any>(null);
    // Timer for safety timeout
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            setIsSupported(!!SpeechRecognition);
        }
    }, []);

    const stopListening = useCallback(() => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        setIsListening(false);
    }, []);

    const startListening = useCallback((onResult: (text: string) => void) => {
        if (!isSupported) return;

        setError(null);

        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.lang = 'fr-FR';
        recognition.continuous = false; // Stop after one sentence
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            setIsListening(true);
            // Safety timeout: stop after 8 seconds if nothing happens
            timeoutRef.current = setTimeout(() => {
                stopListening();
            }, 8000);
        };

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            onResult(transcript);
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error', event.error);
            if (event.error === 'not-allowed') {
                setError('Accès au micro refusé.');
            } else if (event.error === 'no-speech') {
                setError('Je n\'ai rien entendu.');
            } else {
                setError('Erreur de reconnaissance.');
            }
            stopListening();
        };

        recognition.onend = () => {
            stopListening();
        };

        recognition.onnomatch = () => {
            setError('Je n\'ai pas compris.');
            stopListening();
        };

        recognitionRef.current = recognition;
        try {
            recognition.start();
        } catch (e) {
            console.error("Failed to start recognition", e);
            setError("Impossible de démarrer le micro.");
            stopListening();
        }

    }, [isSupported, stopListening]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.abort(); // Force stop
            }
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return {
        isSupported,
        isListening,
        error,
        startListening,
        stopListening
    };
}
