"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const SUGGESTIONS = [
    "Pourquoi le ciel est bleu ?",
    "Pourquoi les chats ronronnent ?",
    "Pourquoi les avions volent ?",
    "Pourquoi la lune change de forme ?",
    "Pourquoi on dort ?",
    "Pourquoi la mer est salée ?"
];

export default function SuggestedQuestions() {
    const router = useRouter();

    const handleSuggestionClick = (question: string) => {
        // Default age is usually 6 or 7 on the home page, we can pass 6 or whatever the default is.
        // The previous implementation used age from state, but here we can just pass the text to the result page
        // and let the result page handle the default age if not provided, or provide a default like 6.
        const params = new URLSearchParams();
        params.set("age", "6");
        params.set("q", question);
        router.push(`/result?${params.toString()}`);
    };

    return (
        <div className="w-full max-w-2xl mx-auto mt-8 px-4">
            <h2 className="text-xl font-bold text-center mb-4 text-gray-800">
                💡 Manque d&apos;inspiration ?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SUGGESTIONS.map((q, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleSuggestionClick(q)}
                        className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-100 transition text-left"
                    >
                        <span className="text-gray-700 font-medium">{q}</span>
                        <span className="text-indigo-400">→</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
