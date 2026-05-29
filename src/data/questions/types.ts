export type Age = 5 | 6 | 7 | 8;

export type ActivityType = "discussion" | "dessin" | "observation" | "mini-defi" | "experience";

export type Category =
    | "animaux"
    | "corps_humain"
    | "objets_quotidien"
    | "sciences"
    | "nature_meteo"
    | "espace"
    | "technologies"
    | "plantes"
    | "transports"
    | "emotions_societe"
    | "histoire"
    | "geographie_cultures";

export interface QuestionItem {
    id: string;
    question: string;
    category: Category;
    subTheme: string;
    keywords: string[];
    answers: Record<string, string>;
    activity: { title: string; description: string };
    parentAnswer?: string;
    isSensitive?: boolean;
}
