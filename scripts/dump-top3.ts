import { QUESTION_INDEX } from '../src/data/questions/index';
import { normalize } from '../src/lib/questions';
import * as fs from 'fs';

const STOPWORDS = new Set([
  "pourquoi", "comment", "quand", "qui", "quel", "quelle", "quels", "quelles",
  "est", "sont", "les", "des", "une", "parce", "que", "le", "la", "un", "de", "du",
  "ce", "ca", "a", "pour", "dans", "sur", "avec", "fait", "font", "avoir", "etre",
  "il", "ils", "elle", "elles", "on", "se", "y", "en", "ou", "quoi", "qu", "d", "l", "s", "m", "t",
  "je", "tu", "nous", "vous", "mon", "ton", "son", "ma", "ta", "sa", "mes", "tes", "ses", "aux", "au",
  "c", "est-ce", "estce", "ca", "c'est", "ces", "très", "tres"
]);

function tokenize(text: string): string[] {
  return normalize(text).split(" ").map(t => t.trim()).filter(t => t.length > 2 && !STOPWORDS.has(t));
}

const KEYWORD_COUNTS: Record<string, number> = {};
const KEYWORD_WEIGHTS: Record<string, number> = {};
const EXACT_MATCH_INDEX = new Map();
const TOTAL_DOCS = QUESTION_INDEX.length;

QUESTION_INDEX.forEach(q => {
  if (q.question) EXACT_MATCH_INDEX.set(normalize(q.question), q);
  if (q.keywords) q.keywords.forEach(k => {
    const t = normalize(k);
    if (t) KEYWORD_COUNTS[t] = (KEYWORD_COUNTS[t] || 0) + 1;
  });
  tokenize(q.question || "").forEach(t => KEYWORD_COUNTS[t] = (KEYWORD_COUNTS[t] || 0) + 1);
});

Object.keys(KEYWORD_COUNTS).forEach(token => {
  KEYWORD_WEIGHTS[token] = Math.log(TOTAL_DOCS / (KEYWORD_COUNTS[token] + 1));
});

function simulateEngine(query: string) {
  const normQuery = normalize(query);
  if (EXACT_MATCH_INDEX.has(normQuery)) {
    return { isFallback: false, isExact: true, top1: EXACT_MATCH_INDEX.get(normQuery), top3: [], score: 99.0, tokensMatched: tokenize(query).length, tokens: tokenize(query) };
  }

  const tokens = tokenize(query);
  const candidates = QUESTION_INDEX.map(item => {
    let score = 0;
    const matchedTokens = new Set<string>();
    const normKeywords = (item.keywords || []).map(k => normalize(k));
    const normQuestion = normalize(item.question || "");
    const qWords = normQuestion.split(" ");

    for (const token of tokens) {
      const hitKeyword = normKeywords.some(k => k === token || (token.length > 3 && k.includes(token)) || (k.length > 3 && token.includes(k)));
      const hitQuestion = token.length > 3 ? normQuestion.includes(token) : qWords.includes(token);
      if (hitKeyword || hitQuestion) {
        let weight = KEYWORD_WEIGHTS[token] ?? 0.6;
        if (hitQuestion) weight += 2.0;
        score += weight;
        matchedTokens.add(token);
      }
    }
    return { item, score, uniqueTokensMatched: matchedTokens.size };
  });

  candidates.sort((a, b) => {
    if (Math.abs(b.score - a.score) > 0.01) return b.score - a.score;
    return b.uniqueTokensMatched - a.uniqueTokensMatched;
  });

  const topCandidates = candidates.filter(c => c.score > 0).slice(0, 5);
  if (topCandidates.length === 0) {
    return { isFallback: true, isExact: false, top1: null, top3: [], score: 0, tokensMatched: 0, tokens };
  }

  const best = topCandidates[0];
  const isConfident = best.uniqueTokensMatched >= 2 || best.score >= 1.5;
  const top3 = topCandidates.slice(0, 3).map(c => c.item);

  return {
    isFallback: !isConfident,
    isExact: false,
    top1: isConfident ? best.item : null,
    top3: top3,
    score: best.score,
    tokensMatched: best.uniqueTokensMatched,
    tokens
  };
}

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

let mdTable = "| Requête | Theme Cible | Top 1 Résultat | Top 2 Résultat | Top 3 Résultat | Mode | Score |\n";
mdTable += "|---|---|---|---|---|---|---|\n";

fuzzyQueries.forEach(test => {
    const res = simulateEngine(test.q);
    const mode = res.isFallback ? "FALLBACK" : (res.isExact ? "EXACT" : "FUZZY");
    const t1 = res.top3[0]?.question || "-";
    const t2 = res.top3[1]?.question || "-";
    const t3 = res.top3[2]?.question || "-";
    
    mdTable += `| ${test.q} | ${test.exp} | ${t1} | ${t2} | ${t3} | ${mode} | ${res.score.toFixed(2)} |\n`;
});

fs.writeFileSync('audit_dump.md', mdTable);
console.log("Dump generated: audit_dump.md");
