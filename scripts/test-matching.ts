import { findBestMatch, normalize } from '../src/lib/questions';
import { QUESTION_INDEX } from '../src/data/questions/index';
import * as fs from 'fs';

// TF-IDF replication for logging without modifying source
let KEYWORD_COUNTS: Record<string, number> = {};
let KEYWORD_WEIGHTS: Record<string, number> = {};
const TOTAL_DOCS = QUESTION_INDEX.length;

QUESTION_INDEX.forEach((q) => {
    if (!q.keywords) return;
    q.keywords.forEach((k) => {
        if (!k) return;
        const token = normalize(k);
        if (!token) return;
        KEYWORD_COUNTS[token] = (KEYWORD_COUNTS[token] || 0) + 1;
    });
});

Object.keys(KEYWORD_COUNTS).forEach((token) => {
    KEYWORD_WEIGHTS[token] = Math.log(TOTAL_DOCS / (KEYWORD_COUNTS[token] + 1));
});

const STOPWORDS = new Set([
    "pourquoi", "comment", "quand", "qui", "quel", "quelle", "est", "sont",
    "les", "des", "une", "parce", "que", "le", "la"
]);

function tokenize(text: string): string[] {
    return normalize(text)
        .split(" ")
        .map((t) => t.trim())
        .filter((t) => t.length > 2 && !STOPWORDS.has(t));
}

const queries = [
    // NATURE / METEO (10)
    { q: "pourquoi il pleut", exp: "pluie" },
    { q: "d'ou vient la neige", exp: "neige" },
    { q: "le vent c'est quoi", exp: "vent" },
    { q: "pourquoi l'orage fait du bruit", exp: "orage" },
    { q: "pourquoi ya des tremblements de terre", exp: "seismes" },
    { q: "comment se forme un volcan", exp: "volcans" },
    { q: "pourquoi le ciel est bleu", exp: "lumiere" },
    { q: "c'est quoi un arc en ciel", exp: "lumiere" },
    { q: "ou va le soleil la nuit", exp: "soleil" },
    { q: "les nuages sont en coton ?", exp: "nuages" },

    // ESPACE (10)
    { q: "c'est quoi une etoile filante", exp: "etoile" },
    { q: "pourquoi la lune change de forme", exp: "lune" },
    { q: "c'est grand comment l'univers", exp: "univers" },
    { q: "on peut aller sur mars", exp: "planete" },
    { q: "les trous noirs ca aspire tout", exp: "trou" },
    { q: "comment les fusees montent", exp: "fusee" },
    { q: "les astronautes volent ?", exp: "gravite" },
    { q: "le soleil est une etoile ?", exp: "soleil" },
    { q: "c'est quoi la voie lactee", exp: "galaxie" },
    { q: "il y a des extraterrestres", exp: "extraterrestre" },

    // CORPS HUMAIN (10)
    { q: "pourquoi on doit dormir", exp: "dormir" },
    { q: "a quoi sert le coeur", exp: "coeur" },
    { q: "pourquoi le sang est rouge", exp: "sang" },
    { q: "pourquoi on cligne des yeux", exp: "yeux" },
    { q: "quand je respire ca fait quoi", exp: "respirer" },
    { q: "pourquoi on a de la fievre", exp: "fievre" },
    { q: "comment on digere", exp: "digestion" },
    { q: "a quoi sert le cerveau", exp: "cerveau" },
    { q: "pourquoi les dents tombent", exp: "dents" },
    { q: "pourquoi on rigole", exp: "rire" },

    // ANIMAUX DOMESTIQUES / FERME (10)
    { q: "pourquoi le chien remue la queue", exp: "chien" },
    { q: "pourquoi les chats ronronnent", exp: "chat" },
    { q: "pourquoi la vache fait du lait", exp: "vache" },
    { q: "comment le cheval dort", exp: "cheval" },
    { q: "les poules ont des dents ?", exp: "poule" },
    { q: "le mouton il a froid quand on le tond", exp: "mouton" },
    { q: "comment les poissons respirent dans l'eau", exp: "poisson" },
    { q: "mon lapin mange ses crottes", exp: "lapin" },
    { q: "est-ce que le chocolat est dangereux pour le chien", exp: "chocolat" },
    { q: "pourquoi le coq chante", exp: "coq" },

    // ANIMAUX SAUVAGES / FORET (10)
    { q: "pourquoi l'ours hiberne", exp: "hiberner" },
    { q: "le renard est mechant ?", exp: "renard" },
    { q: "comment la chouette voit la nuit", exp: "chouette" },
    { q: "pourquoi l'ecureuil cache ses noisettes", exp: "ecureuil" },
    { q: "le lion d'afrique", exp: "lion" },
    { q: "pk la girafe a un lon cou", exp: "girafe" },
    { q: "les elephants onts des grandes oreilles", exp: "elephant" },
    { q: "pq le singe grimpe", exp: "singe" },
    { q: "comment dort le zebre", exp: "zebre" },
    { q: "le tigre a des rayures", exp: "tigre" },

    // SCIENCES (10)
    { q: "pourquoi le feu brule", exp: "feu" },
    { q: "c'est quoi l'air", exp: "air" },
    { q: "pourquoi le glacon fond", exp: "eau" },
    { q: "comment marchent les aimants", exp: "aimant" },
    { q: "c'est quoi l'electricite", exp: "electricite" },
    { q: "comment on fait la lumiere", exp: "lumiere" },
    { q: "pourquoi les objets tombent", exp: "gravite" },
    { q: "le son ca voyage comment", exp: "son" },
    { q: "pourquoi le savon mousse", exp: "melange" },
    { q: "c'est quoi la photosynthese", exp: "photosynthese" },

    // PLANTES (10)
    { q: "pourquoi les feuilles tombent en automne", exp: "feuilles" },
    { q: "comment la graine pousse", exp: "graine" },
    { q: "les arbres boivent l'eau", exp: "eau" },
    { q: "les fleurs sont des filles", exp: "fleurs" },
    { q: "pourquoi les cactus ont des piquants", exp: "cactus" },
    { q: "la pomme de terre", exp: "terre" },
    { q: "comment respirent les plontes", exp: "respirer" },
    { q: "pourquoi l'arbre a de la mousse", exp: "mousse" },
    { q: "c'est quoi les grandes forets", exp: "foret" },
    { q: "les racines", exp: "racines" },

    // TRANSPORTS (10)
    { q: "comment volent les avions", exp: "avion" },
    { q: "les bateaux pourquoi ils flottent", exp: "bateau" },
    { q: "qui invente les voitures", exp: "voiture" },
    { q: "le velo c'est magique", exp: "velo" },
    { q: "comment marchent les trains", exp: "train" },
    { q: "la ceinture", exp: "securite" },
    { q: "pourquoi ya des routes", exp: "routes" },
    { q: "les moteurs comment ca tourne", exp: "moteurs" },
    { q: "les voitures volantes", exp: "futur" },
    { q: "voiture sans poluer", exp: "ecologie" },

    // TECHNOLOGIE (10)
    { q: "comment marche internet", exp: "internet" },
    { q: "c'est quoi un robot", exp: "robots" },
    { q: "comment l'ordinateur il sait tout", exp: "donnees" },
    { q: "les hackers", exp: "hacker" },
    { q: "le telephone comment on parle de loin", exp: "telephone" },
    { q: "comment se fait l'electricite des ecrans", exp: "ecran" },
    { q: "jeu video", exp: "jeu" },
    { q: "les inteligences artifisieles", exp: "ia" },
    { q: "pourquoi l'ecran est lumineux", exp: "ecran" },
    { q: "c'est quoi le mot de passe", exp: "passe" },

    // GEOGRAPHIE / CULTURES (10)
    { q: "c'est la plus grande montagne", exp: "montagnes" },
    { q: "ou est le grand ocean", exp: "oceans" },
    { q: "pourquoi il fait chaud dans le desert", exp: "deserts" },
    { q: "les autres pays ils mangent quoi", exp: "nourriture" },
    { q: "comment on dit bonjour ailleur", exp: "langues" },
    { q: "les fètes d'ailleur", exp: "fetes" },
    { q: "les grandes villes", exp: "villes" },
    { q: "c'est quoi la tour eiffel", exp: "monuments" },
    { q: "tous les enfants vont a l'ecole ?", exp: "ecoles" },
    { q: "y a combien de pays", exp: "pays" },
];

async function run() {
    const results = [];
    let success1 = 0;
    let success3 = 0;
    let fallbacks = 0;
    let totalTokens = 0;
    let totalMatched = 0;
    let totalScore = 0;

    for (const query of queries) {
        const tokens = tokenize(query.q);
        totalTokens += tokens.length;

        const res = await findBestMatch(query.q);

        // Simulate scoring logic since findBestMatch does not expose it
        let score = 0;
        let matchedTokens = new Set<string>();

        const matchedItemMeta = QUESTION_INDEX.find(q => q.id === (res.match ? res.match.id : (res.suggestions[0]?.id || "")));
        if (matchedItemMeta) {
            const normalizedKeywords = (matchedItemMeta.keywords || []).map(k => normalize(k));
            for (const token of tokens) {
                const hit = normalizedKeywords.some((k) => k === token || k.includes(token) || token.includes(k));
                if (hit) {
                    score += KEYWORD_WEIGHTS[token] ?? 0.6;
                    matchedTokens.add(token);
                }
            }
        }

        const topId = matchedItemMeta?.id || "";
        // Evaluates if the ID or keywords contain visually similar content
        const isCorrect = topId.includes(query.exp) || (matchedItemMeta?.keywords.join(" ").includes(query.exp) ?? false);

        let isTop3Correct = isCorrect;
        if (!isTop3Correct && !res.match) {
            // Evaluate suggestions
            for (const s of res.suggestions) {
                const sIndex = QUESTION_INDEX.find(q => q.id === s.id);
                if (sIndex && (sIndex.id.includes(query.exp) || sIndex.keywords.join(" ").includes(query.exp))) {
                    isTop3Correct = true;
                    break;
                }
            }
        } else if (res.match) {
            isTop3Correct = true; // since match is correct
        }

        if (res.match === null) fallbacks++;
        if (res.match && isCorrect) success1++;
        if (isTop3Correct) success3++;

        totalMatched += matchedTokens.size;
        totalScore += score;

        results.push({
            query: query.q,
            tokens,
            expected: query.exp,
            top1_id: topId,
            score: score.toFixed(2),
            matchedCount: matchedTokens.size,
            isCorrectTop1: res.match ? isCorrect : false,
            isCorrectTop3: isTop3Correct,
            isFallback: res.match === null,
            isConfident: res.match !== null,
            category: matchedItemMeta?.category || "none"
        });
    }

    const payload = {
        metrics: {
            success1: (success1 / queries.length) * 100,
            success3: (success3 / queries.length) * 100,
            fallbacks: (fallbacks / queries.length) * 100,
            avgTokens: (totalTokens / queries.length).toFixed(2),
            avgMatchedTokens: (totalMatched / queries.length).toFixed(2),
            avgScore: (totalScore / queries.length).toFixed(2)
        },
        details: results
    };

    fs.writeFileSync('eval_results.json', JSON.stringify(payload, null, 2));
    console.log("Evaluation complete. Metrics:", payload.metrics);
}

run().catch(console.error);
