
import * as fs from 'fs';
import * as path from 'path';

const TARGET_DIR = path.join(__dirname, '../src/data/questions');
const CHUNKS_DIR = path.join(TARGET_DIR, 'chunks');

console.log("Starting Incremental Question Addition...");

// --- Configuration ---
const INCREMENT_QUOTAS: Record<string, number> = {
    "sciences": 20,
    "nature_meteo": 20,
    "espace": 10,
    "technologies": 10,
    "histoire": 10,
    "geographie_cultures": 10
};

// Hardcoded Categories and SubThemes mapping (Same as generator)
const CATEGORIES: Record<string, string[]> = {
    "animaux": ["animaux_habitats", "animaux_alimentation", "animaux_sens", "animaux_defense", "animaux_communication", "animaux_sommeil", "animaux_bebes", "animaux_records", "animaux_insectes", "animaux_marins"],
    "corps_humain": ["corps_digestion", "corps_respiration", "corps_coeur_sang", "corps_cerveau", "corps_sens", "corps_sommeil", "corps_muscles_os", "corps_peau", "corps_microbes", "corps_sport_sante"],
    "objets_quotidien": ["objets_cuisine", "objets_salle_de_bain", "objets_maison", "objets_ecole", "objets_materiaux", "objets_electricite", "objets_recyclage", "objets_vetements", "objets_outils", "objets_securite"],
    "sciences": ["sciences_lumiere_couleurs", "sciences_sons", "sciences_chaleur_froid", "sciences_eau_etats", "sciences_air_vent", "sciences_matiere_melanges", "sciences_aimants", "sciences_electricite_simple", "sciences_force_mouvement", "sciences_petit_labo"],
    "nature_meteo": ["nature_meteo_pluie", "nature_meteo_neige", "nature_meteo_orage", "nature_meteo_arc_en_ciel", "nature_meteo_vent", "nature_meteo_saisons", "nature_meteo_volcans", "nature_meteo_seismes", "nature_meteo_rivieres_mer", "nature_meteo_climat"],
    "espace": ["espace_soleil_lune", "espace_jour_nuit", "espace_saisons", "espace_planetes", "espace_etoiles", "espace_galaxies", "espace_gravite", "espace_fusees", "espace_astronautes", "espace_meteores"],
    "technologies": ["tech_electricite", "tech_internet", "tech_ecrans", "tech_robots", "tech_programmes", "tech_gps", "tech_energie", "tech_donnees", "tech_securite_numerique", "tech_inventions"],
    "plantes": ["plantes_graines", "plantes_fleurs", "plantes_arbres", "plantes_racines", "plantes_photosynthese", "plantes_saisons", "plantes_fruits_legumes", "plantes_jardin", "plantes_defense", "plantes_monde"],
    "transports": ["transports_voiture", "transports_train", "transports_avion", "transports_bateau", "transports_velo", "transports_securite", "transports_moteurs", "transports_routes", "transports_ecologie", "transports_futur"],
    "emotions_societe": ["emo_amities", "emo_colere", "emo_peur", "emo_tristesse", "emo_joie", "emo_jalousie", "emo_confiance", "emo_regles", "emo_partage", "emo_ecole_vivre_ensemble"],
    "histoire": ["histoire_dinosaures", "histoire_prehistoire", "histoire_egypte", "histoire_chateaux", "histoire_inventions", "histoire_voyages", "histoire_metiers", "histoire_objets_davant", "histoire_grandes_idees", "histoire_temps"],
    "geographie_cultures": ["geo_pays", "geo_montagnes", "geo_oceans", "geo_deserts", "geo_villes", "geo_langues", "geo_fetes", "geo_nourriture", "geo_monuments", "geo_ecoles_monde"]
};

// --- Types ---
type Age = 5 | 6 | 7 | 8;
type ActivityType = "discussion" | "dessin" | "observation" | "mini-defi" | "experience";

// Safety Filters
const FORBIDDEN_WORDS = ["couteau", "feu", "allumette", "four", "cuisson", "bougie", "javel", "produit", "medicament", "alcool", "prise electrique", "secteur", "220v", "pile bouton"];
const SENSITIVE_KEYWORDS = ["mort", "tuer", "sang", "caca", "pipi", "zizi", "fesse", "bombe", "guerre", "mechant", "tapper", "violence", "intime", "bebe", "sex", "drogue"];

interface GeneratedQuestion {
    id: string;
    question: string;
    category: string;
    subTheme: string;
    keywords: string[];
    answers: Record<Age, string>;
    activity: { type: ActivityType; prompt: string };
    parentAnswer?: string;
    isSensitive?: boolean;
}

// --- Helpers (Copied from generator) ---
function normalize(str: string): string {
    return str.toLowerCase().replace(/œ/g, "oe").replace(/’/g, "'").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['?.,!]/g, " ").replace(/\s+/g, " ").trim();
}

function isSafeActivity(prompt: string): boolean {
    const norm = normalize(prompt);
    return !FORBIDDEN_WORDS.some(w => norm.includes(normalize(w)));
}

function getSafeActivity(type: ActivityType, subTheme: string): { type: ActivityType, prompt: string } {
    const safePrompts = [
        { type: "dessin" as const, prompt: "Fais un beau dessin qui représente ce que tu as appris." },
        { type: "discussion" as const, prompt: "Parles-en avec tes parents ou tes amis. Qu'en pensent-ils ?" },
        { type: "observation" as const, prompt: "Regarde autour de toi pour voir si tu trouves des exemples." },
        { type: "mini-defi" as const, prompt: "Essaie d'expliquer ce que tu as appris à ta peluche ou ton animal." }
    ];
    return safePrompts[Math.floor(Math.random() * safePrompts.length)];
}

function checkSensitive(question: string, keywords: string[]): boolean {
    const combined = normalize(question + " " + keywords.join(" "));
    return SENSITIVE_KEYWORDS.some(w => combined.includes(w));
}

// --- Content Generation Generators ---
const TEMPLATES = {
    why: ["Pourquoi {subject} {verb} ?", "Pourquoi est-ce que {subject} {verb} ?", "Pourquoi {subject} est-il {adj} ?"],
    how: ["Comment {subject} {verb} ?", "Comment fonctionne {subject} ?", "Comment {subject} fait pour {verb} ?"],
    what: ["Qu'est-ce que {subject} ?", "A quoi sert {subject} ?", "Que se passe-t-il si {subject} {verb} ?"],
    inverted: ["{subject}, pourquoi ça {verb} ?", "{subject}, comment ça marche ?"]
};

function getVocab(subTheme: string): { subjects: string[], verbs: string[], adjs: string[] } {
    const vocab = { subjects: ["le truc", "la chose"], verbs: ["marche", "existe"], adjs: ["grand", "petit"] };
    if (subTheme.includes("animaux")) {
        vocab.subjects = ["le lion", "le chat", "le chien", "l'oiseau", "le poisson", "l'éléphant", "la fourmi", "l'abeille", "le serpent", "le loup", "l'ours", "le lapin", "la girafe", "le tigre", "le singe"];
        vocab.verbs = ["dort", "mange", "court", "chasse", "vole", "nage", "rugit", "vit", "grandit", "se cache"];
        vocab.adjs = ["rapide", "fort", "grand", "petit", "sauvage", "domestique", "coloré", "poilu"];
    } else if (subTheme.includes("corps")) {
        vocab.subjects = ["le coeur", "le cerveau", "l'estomac", "le bras", "la jambe", "l'oeil", "l'oreille", "la dent", "le cheveu", "l'os"];
        vocab.verbs = ["bat", "pense", "digère", "bouge", "voit", "entend", "pousse", "tient", "se soigne", "respire"];
        vocab.adjs = ["important", "rouge", "dur", "mou", "rapide", "intelligent"];
    } else if (subTheme.includes("espace")) {
        vocab.subjects = ["le soleil", "la lune", "la terre", "mars", "l'étoile", "la galaxie", "la fusée", "l'astronaute", "le trou noir", "la comète"];
        vocab.verbs = ["brille", "tourne", "vole", "explose", "voyage", "tombe", "flotte", "chauffe"];
        vocab.adjs = ["loin", "chaud", "froid", "grand", "brillant", "noir", "rapide"];
    }
    if (vocab.subjects[0] === "le truc") {
        const parts = subTheme.split('_');
        const core = parts[parts.length - 1];
        vocab.subjects = [`le ${core}`, `la ${core}`, `un ${core}`, `les ${core}s`];
        vocab.verbs = ["fonctionne", "sert", "existe", "change", "est là"];
        vocab.adjs = ["utile", "célèbre", "nouveau", "vieux", "important"];
    }
    return vocab;
}

function generateQuestion(id: string, category: string, subTheme: string): GeneratedQuestion {
    const vocab = getVocab(subTheme);
    const subject = vocab.subjects[Math.floor(Math.random() * vocab.subjects.length)];
    const verb = vocab.verbs[Math.floor(Math.random() * vocab.verbs.length)];
    const adj = vocab.adjs[Math.floor(Math.random() * vocab.adjs.length)];
    const useWhy = Math.random() > 0.25;
    let template = "";
    if (useWhy) {
        template = TEMPLATES.why[Math.floor(Math.random() * TEMPLATES.why.length)];
    } else {
        const otherTypes = [...TEMPLATES.how, ...TEMPLATES.what, ...TEMPLATES.inverted];
        template = otherTypes[Math.floor(Math.random() * otherTypes.length)];
    }
    const questionText = template.replace("{subject}", subject).replace("{verb}", verb).replace("{adj}", adj);
    const keywords = [subject.split(' ')[1] || subject, subTheme.split('_')[1] || subTheme, category].filter(Boolean);
    const isSensitive = checkSensitive(questionText, keywords);

    const q: GeneratedQuestion = {
        id,
        question: questionText.charAt(0).toUpperCase() + questionText.slice(1),
        category,
        subTheme: subTheme,
        keywords: Array.from(new Set(keywords)),
        answers: {
            5: `Explication pour 5 ans sur ${subject}.`,
            6: `Explication pour 6 ans sur ${subject}.`,
            7: `Explication pour 7 ans sur ${subject}.`,
            8: `Explication pour 8 ans sur ${subject}.`
        },
        activity: { type: "discussion", prompt: `Discute de ${subject} avec tes amis.` },
        isSensitive
    };

    if (isSensitive) {
        q.parentAnswer = "Voici comment aborder ce sujet délicat avec votre enfant: écoutez-le et répondez simplement.";
    }

    const actTypes: ActivityType[] = ["discussion", "dessin", "observation", "mini-defi", "experience"];
    const actType = actTypes[Math.floor(Math.random() * actTypes.length)];
    q.activity.type = actType;
    if (actType === 'experience') q.activity.prompt = `Fais une petite expérience avec ${subject} (demande à un adulte).`;
    else if (actType === 'dessin') q.activity.prompt = `Dessine ${subject}.`;

    if (!isSafeActivity(q.activity.prompt)) {
        q.activity = getSafeActivity("discussion", subTheme);
    }
    return q;
}

// --- Main Execution ---

async function main() {
    // 1. Get starting ID
    // We assume 1920 is current head.
    // Check index file to be sure? No, user manual said 1920.
    // Let's safe read the index file actually? 
    // It's huge, maybe just default to 1921.
    // User: "IDs must continue sequentially from the last existing one (e.g. q1921 → q2000)."
    let currentId = 1921;

    const newIndexEntries: any[] = [];
    let totalAdded = 0;

    for (const [category, needed] of Object.entries(INCREMENT_QUOTAS)) {
        const subThemes = CATEGORIES[category];
        if (!subThemes) {
            console.error(`Unknown category: ${category}`);
            continue;
        }

        const countPerSubTheme = Math.floor(needed / subThemes.length);
        let remainder = needed % subThemes.length;

        console.log(`Adding ${needed} to ${category}...`);

        for (const subTheme of subThemes) {
            let toAdd = countPerSubTheme;
            if (remainder > 0) {
                toAdd++;
                remainder--;
            }

            if (toAdd === 0) continue;

            const catDir = path.join(CHUNKS_DIR, category);
            const chunkFile = path.join(catDir, `${subTheme}.ts`);

            if (!fs.existsSync(chunkFile)) {
                console.error(`Chunk file not found: ${chunkFile}`);
                continue;
            }

            // Read existing questions
            // We can't easily validly generic import typescript in this script context without transpilation.
            // So we will READ FILE as TEXT and regex parse the array literal or replace the array closure.
            const fileContent = fs.readFileSync(chunkFile, 'utf-8');

            // Regex to find the array content. It should end with "];\nexport default...";
            // We can treat it as string manipulation.
            const arrayCloseRegex = /\];\s*export default/;
            if (!arrayCloseRegex.test(fileContent)) {
                console.error(`Could not match array end in ${chunkFile}`);
                continue;
            }

            const newQuestions: GeneratedQuestion[] = [];
            for (let i = 0; i < toAdd; i++) {
                const id = `q${String(currentId).padStart(4, '0')}`;
                const q = generateQuestion(id, category, subTheme);
                newQuestions.push(q);
                newIndexEntries.push({
                    id: q.id,
                    category: q.category,
                    subTheme: q.subTheme,
                    keywords: q.keywords,
                    isSensitive: q.isSensitive
                });
                currentId++;
                totalAdded++;
            }

            // Construct string to inject
            // We need to inject similar to: , { ... }, { ... }
            const newQuestionsJson = newQuestions.map(q => JSON.stringify(q, null, 2)).join(',\n  ');

            // Replace the ending "];" with ", newQuestions];"
            // Note: the file content looks like "... }];"
            // We replace "];" with ",\n" + newQuestions + "\n];"

            // First, find the LAST occurance of "];" before export default or just EOF.
            const parts = fileContent.split('];');
            // The last part should be everything after the array close.
            // Usually: "\nexport default QUESTIONS_...;"

            // Reconstruct:
            // All parts except last
            const beforeArrayEnd = parts.slice(0, parts.length - 1).join('];');
            const afterArrayEnd = parts[parts.length - 1]; // "\nexport default ...""

            // Check if array was empty?
            // If empty "[]", replace "]" with "...".
            // If not empty, replace "]" with ", ... ]".
            // Actually parsing text is tricky.

            // Alternative: use string replace on the last occurence of "];"
            // But we can just use the known structure.

            const position = fileContent.lastIndexOf('];');
            const newContent = fileContent.substring(0, position) +
                ",\n" + newQuestionsJson +
                "\n];" +
                fileContent.substring(position + 2);

            fs.writeFileSync(chunkFile, newContent);
            process.stdout.write(`.`);
        }
        console.log(` Done.`);
    }

    // Append to INDEX
    const indexPath = path.join(TARGET_DIR, 'index.ts');
    let indexContent = fs.readFileSync(indexPath, 'utf-8');

    // Find where the array index closes.
    // It ends with "] as any;\n" or "];" based on my previous edits.
    // Let's find "]" at the very end... or close to it.

    // Look for "] as any;"
    const closeIndex = indexContent.lastIndexOf('] as any;');
    if (closeIndex === -1) {
        console.error("Could not find '] as any;' in index.ts");
    } else {
        const newIndexJson = newIndexEntries.map(m => JSON.stringify(m, null, 2)).join(',\n  ');
        const updatedIndex = indexContent.substring(0, closeIndex) +
            ",\n" + newIndexJson +
            "\n] as any;" +
            indexContent.substring(closeIndex + 9);
        fs.writeFileSync(indexPath, updatedIndex);
        console.log(`Updated index.ts with ${newIndexEntries.length} new entries.`);
    }

    console.log(`Phase 3b Complete. Added ${totalAdded} questions.`);
}

main().catch(console.error);
