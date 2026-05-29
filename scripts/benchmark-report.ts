import { QUESTION_INDEX, QuestionMeta } from '../src/data/questions/index';
import { findBestMatch, normalizeText } from '../src/lib/questions';
import * as fs from 'fs';

async function runBenchmark() {
    console.log("=== Structure & Counts ===");
    console.log(`Total questions: ${QUESTION_INDEX.length}`);
    console.log("");

    const fuzzyQueries = [
        { q: "pourquoi il pleut", exp: "pluie" }, { q: "d'ou vient la neige", exp: "neige" }, { q: "le vent c'est quoi", exp: "vent" }, { q: "pourquoi l'orage fait du bruit", exp: "orage" }, { q: "pourquoi ya des tremblements de terre", exp: "seismes" }, { q: "comment se forme un volcan", exp: "volcans" }, { q: "pourquoi le ciel est bleu", exp: "lumiere" }, { q: "c'est quoi un arc en ciel", exp: "lumiere" }, { q: "ou va le soleil la nuit", exp: "soleil" }, { q: "les nuages sont en coton ?", exp: "nuages" },
        { q: "c'est quoi une etoile filante", exp: "etoile" }, { q: "pourquoi la lune change de forme", exp: "lune" }, { q: "c'est grand comment l'univers", exp: "univers" }, { q: "on peut aller sur mars", exp: "planete" }, { q: "les trous noirs ca aspire tout", exp: "trou" }, { q: "comment les fusees montent", exp: "fusee" }, { q: "les astronautes volent ?", exp: "gravite" }, { q: "le soleil est une etoile ?", exp: "soleil" }, { q: "c'est quoi la voie lactee", exp: "galaxie" }, { q: "il y a des extraterrestres", exp: "extraterrestre" },
        { q: "pourquoi on doit dormir", exp: "dormir" }, { q: "a quoi sert le coeur", exp: "coeur" }, { q: "pourquoi le sang est rouge", exp: "sang" }, { q: "pourquoi on cligne des yeux", exp: "yeux" }, { q: "quand je respire ca fait quoi", exp: "respirer" }, { q: "pourquoi on a de la fievre", exp: "fievre" }, { q: "comment on digere", exp: "digestion" }, { q: "a quoi sert le cerveau", exp: "cerveau" }, { q: "pourquoi les dents tombent", exp: "dents" }, { q: "pourquoi on rigole", exp: "rire" },
        { q: "pourquoi le chien remue la queue", exp: "chien" }, { q: "pourquoi les chats ronronnent", exp: "chat" }, { q: "pourquoi la vache fait du lait", exp: "vache" }, { q: "comment le cheval dort", exp: "cheval" }, { q: "les poules ont des dents ?", exp: "poule" }, { q: "le mouton il a froid quand on le tond", exp: "mouton" }, { q: "comment les poissons respirent dans l'eau", exp: "poisson" }, { q: "mon lapin mange ses crottes", exp: "lapin" }, { q: "est-ce que le chocolat est dangereux pour le chien", exp: "chocolat" }, { q: "pourquoi le coq chante", exp: "coq" },
        { q: "pourquoi l'ours hiberne", exp: "hiberner" }, { q: "le renard est mechant ?", exp: "renard" }, { q: "comment la chouette voit la nuit", exp: "chouette" }, { q: "pourquoi l'ecureuil cache ses noisettes", exp: "ecureuil" }, { q: "le lion d'afrique", exp: "lion" }, { q: "pk la girafe a un lon cou", exp: "girafe" }, { q: "les elephants onts des grandes oreilles", exp: "elephant" }, { q: "pq le singe grimpe", exp: "singe" }, { q: "comment dort le zebre", exp: "zebre" }, { q: "le tigre a des rayures", exp: "tigre" },
        { q: "pourquoi le feu brule", exp: "feu" }, { q: "c'est quoi l'air", exp: "air" }, { q: "pourquoi le glacon fond", exp: "eau" }, { q: "comment marchent les aimants", exp: "aimant" }, { q: "c'est quoi l'electricite", exp: "electricite" }, { q: "comment on fait la lumiere", exp: "lumiere" }, { q: "pourquoi les objets tombent", exp: "gravite" }, { q: "le son ca voyage comment", exp: "son" }, { q: "pourquoi le savon mousse", exp: "melange" }, { q: "c'est quoi la photosynthese", exp: "photosynthese" },
        { q: "pourquoi les feuilles tombent en automne", exp: "feuilles" }, { q: "comment la graine pousse", exp: "graine" }, { q: "les arbres boivent l'eau", exp: "eau" }, { q: "les fleurs sont des filles", exp: "fleurs" }, { q: "pourquoi les cactus ont des piquants", exp: "cactus" }, { q: "la pomme de terre", exp: "terre" }, { q: "comment respirent les plontes", exp: "respirer" }, { q: "pourquoi l'arbre a de la mousse", exp: "mousse" }, { q: "c'est quoi les grandes forets", exp: "foret" }, { q: "les racines", exp: "racines" },
        { q: "comment volent les avions", exp: "avion" }, { q: "les bateaux pourquoi ils flottent", exp: "bateau" }, { q: "qui invente les voitures", exp: "voiture" }, { q: "le velo c'est magique", exp: "velo" }, { q: "comment marchent les trains", exp: "train" }, { q: "la ceinture", exp: "securite" }, { q: "pourquoi ya des routes", exp: "routes" }, { q: "les moteurs comment ca tourne", exp: "moteurs" }, { q: "les voitures volantes", exp: "futur" }, { q: "voiture sans poluer", exp: "ecologie" },
        { q: "comment marche internet", exp: "internet" }, { q: "c'est quoi un robot", exp: "robots" }, { q: "comment l'ordinateur il sait tout", exp: "donnees" }, { q: "les hackers", exp: "hacker" }, { q: "le telephone comment on parle de loin", exp: "telephone" }, { q: "comment se fait l'electricite des ecrans", exp: "ecran" }, { q: "jeu video", exp: "jeu" }, { q: "les inteligences artifisieles", exp: "ia" }, { q: "pourquoi l'ecran est lumineux", exp: "ecran" }, { q: "c'est quoi le mot de passe", exp: "passe" },
        { q: "c'est la plus grande montagne", exp: "montagnes" }, { q: "ou est le grand ocean", exp: "oceans" }, { q: "pourquoi il fait chaud dans le desert", exp: "deserts" }, { q: "les autres pays ils mangent quoi", exp: "nourriture" }, { q: "comment on dit bonjour ailleur", exp: "langues" }, { q: "les fètes d'ailleur", exp: "fetes" }, { q: "les grandes villes", exp: "villes" }, { q: "c'est quoi la tour eiffel", exp: "monuments" }, { q: "tous les enfants vont a l'ecole ?", exp: "ecoles" }, { q: "y a combien de pays", exp: "pays" }
    ];

    const expectedAnswersMap: Record<string, string> = {
        "pourquoi il pleut": "Comment se forme la pluie ?",
        "d'ou vient la neige": "Comment la pluie devient de la neige en tombant ?",
        "le vent c'est quoi": "C'est quoi le vent ?",
        "pourquoi l'orage fait du bruit": "Pourquoi l'orage fait un bruit très fort ?",
        "pourquoi ya des tremblements de terre": "Comment les tremblements de terre arrivent à fabriquer des montagnes ?", 
        "comment se forme un volcan": "Comment un volcan se réveille et crache du feu ?",
        "pourquoi le ciel est bleu": "Pourquoi le ciel est bleu le jour ?",
        "c'est quoi un arc en ciel": "Pourquoi il y a un arc-en-ciel dans le ciel ?",
        "ou va le soleil la nuit": "Pourquoi le Soleil ne réchauffe pas la nuit ?",
        "les nuages sont en coton ?": "Pourquoi les nuages ont l'air doux comme du coton ?",
        "c'est quoi une etoile filante": "Pourquoi les étoiles filantes vont si vite ?",
        "pourquoi la lune change de forme": "Pourquoi la Lune change de forme tout le temps ?",
        "c'est grand comment l'univers": "Est-ce que l'univers a une fin ?",
        "on peut aller sur mars": "Comment on ira sur Mars plus tard ?",
        "les trous noirs ca aspire tout": "Est-ce qu'un trou noir peut avaler la Terre ?",
        "comment les fusees montent": "Pourquoi les fusées font autant de feu ?",
        "les astronautes volent ?": "Comment les astronautes font pour dormir et manger en flottant ?",
        "le soleil est une etoile ?": "Est-ce que le Soleil est une étoile ?",
        "c'est quoi la voie lactee": "Pourquoi on dit qu'on habite dans la Voie Lactée ?",
        "il y a des extraterrestres": "Est-ce qu'il y a de la vie ailleurs dans l'univers ?",
        "le velo c'est magique": "Pourquoi le vélo tient debout quand on roule ?",
        "pourquoi ya des routes": "Pourquoi on a inventé les routes ?",
        "pk la girafe a un lon cou": "Pourquoi la girafe a un très long cou ?",
        "les elephants onts des grandes oreilles": "Pourquoi les éléphants ont de grandes oreilles ?",
        "pq le singe grimpe": "Pourquoi le singe est si fort pour grimper aux arbres ?",
        "pourquoi les fourmis marchent en ligne": "Pourquoi les fourmis marchent toujours les unes derrière les autres ?"
    };

    let exactSuccess = 0;
    const exactQueries = QUESTION_INDEX.slice(0, 50).map(q => q.question);
    for (const q of exactQueries) {
        const res = await findBestMatch(q, true);
        const normQ = normalizeText(q);
        const bestCandidateId = res.match?.id || res.debug?.candidates[0]?.id;
        const bestMeta = bestCandidateId ? QUESTION_INDEX.find(meta => meta.id === bestCandidateId) : null;
        
        if (bestMeta && normalizeText(bestMeta.question) === normQ) {
            exactSuccess++;
        }
    }

    let top1Success = 0;
    let top3Success = 0;
    let totalFallbacks = 0;
    const examples: any[] = [];

    for (let i = 0; i < fuzzyQueries.length; i++) {
        const test = fuzzyQueries[i];
        const res = await findBestMatch(test.q, true);
        
        const targetQuestion = expectedAnswersMap[test.q] || test.q;
        const normTarget = normalizeText(targetQuestion);

        // Get Top 1 from debug candidates if match is null due to loader
        const top1Candidate = res.debug?.candidates[0];
        const top1Meta = top1Candidate ? QUESTION_INDEX.find(q => q.id === top1Candidate.id) : null;

        const isCorrectTop1 = top1Meta && (
            normalizeText(top1Meta.question) === normTarget ||
            (top1Meta.keywords && top1Meta.keywords.some(k => normalizeText(k) === normalizeText(test.exp)))
        );

        let isCorrectTop3 = isCorrectTop1 || false;
        if (!isCorrectTop1 && res.debug?.candidates) {
            for (const c of res.debug.candidates.slice(0, 3)) {
                const sMeta = QUESTION_INDEX.find(q => q.id === c.id);
                if (sMeta && (normalizeText(sMeta.question) === normTarget || (sMeta.keywords && sMeta.keywords.some(k => normalizeText(k) === normalizeText(test.exp))))) {
                    isCorrectTop3 = true;
                    break;
                }
            }
        }

        const isFallback = res.debug?.fallback.triggered;
        if (isFallback) totalFallbacks++;
        
        // Strictly counting success ONLY if NOT in fallback mode
        if (!isFallback && isCorrectTop1) top1Success++;
        if (!isFallback && isCorrectTop3) top3Success++;

        if (i < 20 || (!isCorrectTop1 && !isFallback)) { 
            examples.push({
                "q": test.q,
                "top1": top1Meta?.question || "NONE",
                "status": isFallback ? "FALLBACK" : (isCorrectTop1 ? "OK" : (isCorrectTop3 ? "TOP3" : "KO")),
                "reason": res.debug?.fallback.reason || "Matched",
                "routing": res.debug?.routing?.explanation || "Global"
            });
        }
    }

    let outputText = "=== Engine 2.0 Metrics ===\n";
    outputText += `Exact Match: ${((exactSuccess / exactQueries.length) * 100).toFixed(1)}%\n`;
    outputText += `Top 1 Non-Exact: ${((top1Success / fuzzyQueries.length) * 100).toFixed(1)}%\n`;
    outputText += `Top 3 Non-Exact: ${((top3Success / fuzzyQueries.length) * 100).toFixed(1)}%\n`;
    outputText += `Fallback Rate: ${((totalFallbacks / fuzzyQueries.length) * 100).toFixed(1)}%\n\n`;

    outputText += "=== Error Analysis / Sample ===\n";
    examples.forEach((ex, i) => {
        if (i < 30) {
            outputText += `${ex.status} | ${ex.q} -> ${ex.top1} (${ex.reason} | Routing: ${ex.routing})\n`;
        }
    });

    console.log(outputText);
    fs.writeFileSync('benchmark_output_v2_results.txt', outputText);
}

runBenchmark().catch(console.error);
