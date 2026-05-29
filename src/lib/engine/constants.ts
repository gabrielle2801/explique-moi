import { Intent } from './types';

export const HARD_STOPWORDS = new Set([
  "le", "la", "les", "un", "une", "des", "ce", "ca", "a", "au", "aux", "du", "de", "d", "l",
  "je", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles",
  "mon", "ma", "mes", "ton", "ta", "tes", "son", "sa", "ses",
  "est", "sont", "ete", "etre", "fait", "font", "faire",
  "dans", "sur", "pour", "avec", "par", "mais", "ou", "et", "donc", "ni", "car", "que", "qu",
  "ne", "pas", "plus", "moins", "tres", "trop"
]);

/**
 * Mots faibles qui ne doivent pas peser lourd dans le matching
 */
export const WEAK_WORDS = new Set([
  "pourquoi", "comment", "quand", "qui", "quel", "quelle", "quels", "quelles",
  "est-ce", "estce", "c'est", "cest", "quoi", "objet", "chose", "truc",
  "fonctionnement", "mecanisme", "fonctionne", "systeme",
  "marche", "marchent", "va", "vont", "aller", "petit", "petits", "grande", "grandes",
  "fait", "font", "faire", "servir", "sert", "servent", "donne", "donnent", "tombe", "tombent",
  "forme", "forment", "arrive", "arrivent", "devient", "deviennent", "va", "vont",
  "etre", "est", "sont", "avoir", "a", "ont", "peut", "peuvent", "doit", "doivent"
]);

/**
 * Phrases composées à détecter (N-Grams)
 */
export const MULTI_WORD_EXPRESSIONS: Record<string, string> = {
  "trou noir": "trou_noir",
  "trous noirs": "trou_noir",
  "voie lactee": "voie_lactee",
  "etoile filante": "etoile_filante",
  "etoiles filantes": "etoile_filante",
  "arc en ciel": "arc_en_ciel",
  "arcs en ciel": "arc_en_ciel",
  "tremblement de terre": "seisme",
  "tremblements de terre": "seisme",
  "système solaire": "systeme_solaire",
  "corps humain": "corps_humain",
  "comment ca marche": "fonctionnement",
  "comment ca fonctionne": "fonctionnement",
  "c est quoi": "definition",
  "faire dodo": "sommeil"
};

/**
 * Matrice de morphologie (Lemmatisation légère)
 */
export const MORPHO_MAP: Record<string, string> = {
  "vaches": "vache",
  "chats": "chat",
  "ronron": "ronronner",
  "chiens": "chien",
  "poissons": "poisson",
  "etoiles": "etoile",
  "planetes": "planete",
  "pluies": "pluie",
  "pleut": "pluie",
  "neiges": "neige",
  "nuages": "nuage",
  "yeux": "oeil",
  "dents": "dent",
  "cheveux": "cheveu",
  "oiseaux": "oiseau",
  "fleurs": "fleur",
  "racines": "racine",
  "feuilles": "feuille",
  "voitures": "voiture",
  "moteurs": "moteur",
  "fusees": "fusee",
  "routes": "route",
  "insectes": "insecte",
  "dinosaures": "dinosaure",
  "volcans": "volcan",
  "aimants": "aimant",
  "forets": "foret",
  "plantes": "plante",
  "graines": "graine",
  "fruits": "fruit",
  "legumes": "legume",
  "dormir": "sommeil",
  "repondre": "reponse",
  "aider": "aide",
  "aller": "va",
  "vient": "venir",
  "vienne": "venir",
  "font": "faire",
  "fait": "faire",
  "faites": "faire",
  "marche": "fonctionne",
  "marcher": "fonctionne",
  "fonctionnent": "fonctionne",
  "ecrans": "ecran",
  "ordinateurs": "ordinateur",
  "telephones": "telephone",
  "soleils": "soleil",
  "lunes": "lune",
  "toutankhamon": "pharaon",
  "rugir": "cri",
  "rugissent": "cri",
  "rugissement": "cri",
  "manger": "nourriture",
  "mange": "nourriture",
  "boire": "eau",
  "respirer": "air",
  "respirant": "air",
  "respirent": "air",
  "volent": "vol",
  "volant": "vol",
  "voler": "vol",
  "naitre": "metamorphose",
  "naissance": "metamorphose",
  "bebe": "enfant",
  "bebes": "enfant",
  "petit": "enfant",
  "gros": "geant",
  "immense": "geant",
  "enorme": "geant",
  "pyramide": "egypte",
  "pyramides": "egypte",
  "momie": "egypte",
  "momies": "egypte",
  "chateau": "histoire_chateaux",
  "chateaux": "histoire_chateaux",
  "mechant": "peur",
  "gentil": "ami",
  "faire": "fabriquer"
};

/**
 * Paramètres de scoring configurables
 */
export const SCORING_CONFIG = {
  PHRASE_BONUS: 5.5,
  ANCHOR_BONUS_RATIO: 0.55,
  ANCHOR_PENALTY_RATIO: 0.3,
  WEAK_WORD_MALUS: 0.1,
  COOCCURRENCE_BONUS: 2.5,
  MIN_CONFIDENCE_THRESHOLD: 1.0, 
  MIN_SEPARATION_THRESHOLD: 0.05,
  DILUTION_FACTOR: 4, // Aggressive dilution to favor short, punchy questions
  CONCEPT_WEIGHT: 0.4
};

/**
 * Matrice de compatibilité d'intention
 * 0 = compatible, 1 = mismatch léger, 2 = mismatch moyen, 3 = mismatch fort
 */
export const INTENT_COMPATIBILITY: Record<Intent, Partial<Record<Intent, number>>> = {
  WHY: { HOW: 1, WHAT: 2, WHERE: 3, WHO: 3, HOW_MANY: 3, YES_NO: 3 },
  HOW: { WHY: 1, WHAT: 2, WHERE: 3, WHO: 3, HOW_MANY: 2, YES_NO: 3 },
  WHAT: { WHY: 2, HOW: 2, YES_NO: 2, WHERE: 3, WHO: 2, HOW_MANY: 3 },
  WHERE: { WHY: 3, HOW: 3, WHAT: 3, WHO: 3, HOW_MANY: 3, YES_NO: 3 },
  WHO: { WHY: 3, HOW: 3, WHAT: 2, WHERE: 3, HOW_MANY: 3, YES_NO: 3 },
  HOW_MANY: { HOW: 2, WHAT: 3, WHY: 3, YES_NO: 3, WHERE: 3, WHO: 3 },
  YES_NO: { WHAT: 2, WHY: 3, HOW: 3, WHERE: 3, WHO: 3, HOW_MANY: 3 },
  UNKNOWN: {}
};

/**
 * High-quality questions for noisy/empty fallbacks
 */
export const EVERGREEN_QUESTION_IDS = [
  "espace_galaxies_670",           // C’est quoi un trou noir ?
  "nature_meteo_arc_en_ciel_1199", // Pourquoi il y a un arc-en-ciel dans le ciel ?
  "animaux_domestiques_3"          // Pourquoi le chat ronronne quand on le caresse ?
];
