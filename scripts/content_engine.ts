
// This file contains rich vocabulary and definitions for generating natural French content.

export interface SubjectData {
    name: string; // e.g. "lion"
    gender: 'M' | 'F';
    plural?: boolean; // if true, force plural usage (e.g. "ciseaux")
    def_5: string; // Simple definition for age 5
    def_8: string; // Complex definition for age 8
    question_variants: string[]; // specific questions for this subject
    activity_safe: string; // A specific safe activity
    isSensitive?: boolean;
}

export interface SubThemeData {
    subjects: SubjectData[];
    generic_questions: string[]; // Templates like "Pourquoi {le/la} {sujet} est important ?"
}

export const DATASET: Record<string, SubThemeData> = {
    // === ANIMAUX ===
    "animaux_habitats": {
        subjects: [
            { name: "fourmi", gender: "F", def_5: "C'est un tout petit insecte qui vit en famille.", def_8: "C'est un insecte social qui vit dans une fourmilière très organisée.", question_variants: ["Où habite la fourmi ?", "Pourquoi la fourmi creuse la terre ?"], activity_safe: "Observe les fourmis dans le jardin sans les toucher." },
            { name: "lion", gender: "M", def_5: "C'est le roi des animaux avec une grande crinière.", def_8: "C'est un grand félin carnivore qui vit dans la savane africaine.", question_variants: ["Pourquoi le lion a une crinière ?", "Où vit le lion ?"], activity_safe: "Dessine un lion avec une grande crinière." },
            { name: "poisson", gender: "M", def_5: "Il vit dans l'eau et nage avec ses nageoires.", def_8: "C'est un vertébré aquatique qui respire grâce à des branchies.", question_variants: ["Comment le poisson respire sous l'eau ?", "Pourquoi le poisson a des écailles ?"], activity_safe: "Regarde les poissons dans un aquarium ou en photo." },
            { name: "oiseau", gender: "M", def_5: "Il a des plumes et vole dans le ciel.", def_8: "C'est un animal à sang chaud qui pond des oeufs et possède des ailes.", question_variants: ["Pourquoi l'oiseau chante ?", "Comment l'oiseau vole-t-il ?"], activity_safe: "Écoute les oiseaux chanter dehors." },
            { name: "ours", gender: "M", def_5: "Il est grand, poilu et dort tout l'hiver.", def_8: "C'est un grand mammifère omnivore qui hiberne pendant la saison froide.", question_variants: ["Pourquoi l'ours dort l'hiver ?", "Où se cache l'ours ?"], activity_safe: "Marche lourdement comme un ours." },
        ],
        generic_questions: ["Quel est la maison {de_la} {sujet} ?", "Pourquoi {le_la} {sujet} aime son abri ?"]
    },
    // ... I will populate more categories in the main script logic using helpers to expand this
    // For now, this is a structure proof.
    // I will actually IMPLEMENT the full dataset in the main generator script to keep it simple 
    // or expand this file heavily.
    // Given the request for 2000 questions (approx 17 per subtheme), 
    // I need about 5-10 subjects per subtheme and 2-3 variants each.
};

// Helper for "de le" -> "du", "de la" -> "de la", "de l'" -> "de l'"
export function de_article(gender: 'M' | 'F', name: string, plural: boolean = false): string {
    if (plural) return `des ${name}`;
    const first = name[0].toLowerCase();
    if ("aeiouy".includes(first)) return `de l'${name}`;
    if (gender === 'M') return `du ${name}`;
    return `de la ${name}`;
}

export function le_la(gender: 'M' | 'F', name: string, plural: boolean = false): string {
    if (plural) return `les ${name}`;
    const first = name[0].toLowerCase();
    if ("aeiouy".includes(first)) return `l'${name}`;
    if (gender === 'M') return `le ${name}`;
    return `la ${name}`;
}

export function un_une(gender: 'M' | 'F', name: string, plural: boolean = false): string {
    if (plural) return `des ${name}`;
    if (gender === 'M') return `un ${name}`;
    return `une ${name}`;
}
