/**
 * Alias conceptuels contrôlés
 *
 * But :
 * - enrichir la requête enfant avec quelques concepts proches
 * - corriger les formes verbales / formulations naturelles
 * - éviter une vraie lemmatisation lourde
 *
 * Règles :
 * - les alias doivent rester peu nombreux et ciblés
 * - on préfère des concepts présents dans le dataset
 * - on évite les expansions trop larges ou trop "adultes"
 */

export const CONCEPT_ALIASES: Record<string, string[]> = {
  // =========================================================
  // FORMULATIONS ENFANT / INTENTION
  // =========================================================
  "pourquoi": [],
  "comment": [],
  "quoi": [],
  "pourquoi?": [],
  "comment?": [],
  "hein": [],
  "pk": ["pourquoi"],
  "pq": ["pourquoi"],
  "cest": ["quoi"],
  "c": ["quoi"],

  // =========================================================
  // MÉTÉO / NATURE
  // =========================================================
  "pleut": ["pluie"],
  "pleuvoir": ["pluie"],
  "pleuvent": ["pluie"],
  "pluvieux": ["pluie"],
  "neige": ["neige"],
  "neiger": ["neige"],
  "neigeait": ["neige"],
  "neigent": ["neige"],
  "grêle": ["grele"],
  "grele": ["grele"],
  "grêler": ["grele"],
  "grêlent": ["grele"],
  "orage": ["orage", "foudre", "éclair"],
  "orageux": ["orage"],
  "orages": ["orage"],
  "éclair": ["foudre", "orage"],
  "eclair": ["foudre", "orage"],
  "éclairs": ["foudre", "orage"],
  "eclairs": ["foudre", "orage"],
  "foudre": ["éclair", "orage"],
  "tonnerre": ["orage", "bruit"],
  "vent": ["air"],
  "venteux": ["vent"],
  "souffle": ["vent", "air"],
  "souffler": ["vent", "air"],
  "soufflent": ["vent", "air"],
  "nuage": ["nuages", "ciel"],
  "nuages": ["nuage", "ciel"],
  "brouillard": ["nuage", "air"],
  "arc": ["arc_en_ciel"],
  "ciel": ["nuage", "air", "espace"],
  "saisons": ["saison"],
  "hiver": ["froid", "saison"],
  "été": ["ete", "chaud", "saison"],
  "ete": ["chaud", "saison"],
  "automne": ["saison", "feuille"],
  "printemps": ["saison", "fleur"],

  // =========================================================
  // EAU / MER / RIVIÈRES
  // =========================================================
  "eau": ["mer", "rivière"],
  "rivière": ["riviere", "eau"],
  "riviere": ["eau", "mer"],
  "fleuve": ["rivière", "riviere", "eau"],
  "mer": ["eau", "océan"],
  "ocean": ["mer", "eau"],
  "océan": ["ocean", "mer", "eau"],
  "vague": ["mer", "eau"],
  "vagues": ["mer", "eau"],
  "coule": ["eau"],
  "couler": ["eau"],
  "déborde": ["deborde", "eau"],
  "deborde": ["eau"],
  "déborder": ["deborde", "eau"],
  "flotte": ["eau"],
  "flotter": ["eau"],
  "nage": ["eau"],
  "nager": ["eau"],

  // =========================================================
  // ESPACE
  // =========================================================
  "soleil": ["étoile", "etoile", "lumière", "lumiere"],
  "lune": ["satellite", "espace"],
  "étoile": ["etoile", "soleil", "espace"],
  "etoile": ["étoile", "soleil", "espace"],
  "étoiles": ["etoile", "espace"],
  "etoiles": ["étoile", "espace"],
  "planète": ["planete", "espace"],
  "planete": ["planète", "espace"],
  "planètes": ["planete", "espace"],
  "planetes": ["planete", "espace"],
  "galaxie": ["espace", "voie_lactee"],
  "galaxies": ["galaxie", "espace"],
  "univers": ["espace", "galaxie"],
  "astronaute": ["espace", "fusée", "fusee"],
  "astronautes": ["astronaute", "espace"],
  "fusée": ["fusee", "espace"],
  "fusee": ["fusée", "espace"],
  "fusées": ["fusee", "espace"],
  "fusees": ["fusee", "espace"],
  "satellite": ["espace"],
  "orbite": ["tourne", "rotation", "espace"],
  "rotation": ["tourne", "orbite"],
  "tourne": ["rotation", "orbite"],
  "tourner": ["rotation", "orbite"],
  "brille": ["lumière", "lumiere", "étoile", "etoile", "soleil"],
  "briller": ["lumière", "lumiere", "étoile", "etoile", "soleil"],
  "noir": ["espace"],
  "trou": [],
  "trou_noir": ["espace", "galaxie", "gravité", "gravite", "étoile", "etoile"],
  "voie_lactee": ["galaxie", "espace"],
  "étoile_filante": ["etoile", "espace"],
  "etoile_filante": ["étoile", "espace"],

  // =========================================================
  // TRANSPORTS
  // =========================================================
  "avion": ["ailes", "air", "vol"],
  "avions": ["avion", "ailes", "air", "vol"],
  "vole": ["vol", "air", "avion", "oiseau"],
  "volent": ["vol", "air", "avion", "oiseau"],
  "voler": ["vol", "air", "avion", "oiseau"],
  "vol": ["avion", "air"],
  "hélicoptère": ["helicoptere", "air", "vol"],
  "helicoptere": ["hélicoptère", "air", "vol"],
  "train": ["rail", "rails"],
  "trains": ["train", "rail"],
  "rail": ["train"],
  "rails": ["train", "rail"],
  "voiture": ["roue", "moteur", "route"],
  "voitures": ["voiture", "roue", "moteur"],
  "bateau": ["eau", "mer"],
  "bateaux": ["bateau", "eau", "mer"],
  "route": ["voiture", "roue"],
  "routes": ["route", "voiture"],
  "moteur": ["roue", "machine"],
  "volant": ["tourner", "voiture", "roue"],

  // =========================================================
  // CORPS HUMAIN
  // =========================================================
  "respire": ["respiration", "air", "poumon", "poumons"],
  "respirer": ["respiration", "air", "poumon", "poumons"],
  "respirent": ["respiration", "air", "poumon", "poumons"],
  "respiration": ["air", "poumon", "poumons"],
  "poumon": ["respiration", "air"],
  "poumons": ["respiration", "air", "poumon"],
  "coeur": ["cœur", "sang"],
  "cœur": ["coeur", "sang"],
  "sang": ["cœur", "coeur"],
  "digère": ["digestion", "manger"],
  "digere": ["digestion", "manger"],
  "digérer": ["digestion", "manger"],
  "digestion": ["manger", "ventre", "estomac"],
  "mange": ["digestion", "nourriture"],
  "manger": ["digestion", "nourriture"],
  "mangent": ["digestion", "nourriture"],
  "ventre": ["digestion", "estomac"],
  "estomac": ["digestion", "ventre"],
  "yeux": ["voir", "vision", "lumière", "lumiere"],
  "oeil": ["œil", "yeux", "vision"],
  "œil": ["oeil", "yeux", "vision"],
  "voir": ["vision", "yeux"],
  "vision": ["voir", "yeux"],
  "oreille": ["entendre", "son"],
  "oreilles": ["oreille", "entendre", "son"],
  "entendre": ["oreille", "oreilles", "son"],
  "nez": ["odorat", "sentir"],
  "sent": ["odorat", "nez", "sentir"],
  "sentir": ["odorat", "nez"],
  "os": ["squelette"],
  "muscle": ["mouvement", "sport"],
  "muscles": ["muscle", "mouvement"],
  "marche": ["mouvement", "jambe", "jambes"],
  "marcher": ["mouvement", "jambe", "jambes"],
  "marchent": ["mouvement", "jambe", "jambes"],
  "court": ["mouvement", "sport"],
  "courir": ["mouvement", "sport"],
  "courent": ["mouvement", "sport"],
  "fatigué": ["fatigue", "sommeil"],
  "fatigue": ["sommeil"],
  "dormir": ["sommeil"],
  "dorment": ["sommeil"],
  "sommeil": ["dormir"],
  "baille": ["fatigue", "sommeil"],
  "bâille": ["fatigue", "sommeil"],

  // =========================================================
  // ANIMAUX
  // =========================================================
  "chien": ["animal"],
  "chat": ["animal"],
  "oiseau": ["animal", "vol"],
  "oiseaux": ["oiseau", "animal", "vol"],
  "poisson": ["animal", "eau"],
  "poissons": ["poisson", "animal", "eau"],
  "insecte": ["animal"],
  "insectes": ["insecte", "animal"],
  "fourmi": ["animal", "insecte"],
  "fourmis": ["fourmi", "animal", "insecte"],
  "abeille": ["animal", "insecte", "miel"],
  "abeilles": ["abeille", "animal", "insecte"],
  "papillon": ["animal", "insecte"],
  "papillons": ["papillon", "animal", "insecte"],
  "hiberne": ["hibernation", "dormir"],
  "hiberner": ["hibernation", "dormir"],
  "hibernation": ["hiberne", "dormir"],

  // =========================================================
  // PLANTES
  // =========================================================
  "plante": ["pousse", "croissance"],
  "plantes": ["plante", "pousse", "croissance"],
  "pousse": ["croissance", "plante"],
  "pousser": ["croissance", "plante"],
  "poussent": ["croissance", "plante"],
  "grandit": ["croissance"],
  "grandir": ["croissance"],
  "graines": ["graine", "plante"],
  "graine": ["plante", "croissance"],
  "fleur": ["plante"],
  "fleurs": ["fleur", "plante"],
  "arbre": ["plante"],
  "arbres": ["arbre", "plante"],
  "racine": ["plante", "terre"],
  "racines": ["racine", "plante", "terre"],
  "feuille": ["plante", "arbre"],
  "feuilles": ["feuille", "plante", "arbre"],
  "fruit": ["plante"],
  "fruits": ["fruit", "plante"],
  "légume": ["legume", "plante"],
  "legume": ["légume", "plante"],
  "légumes": ["legume", "plante"],
  "legumes": ["legume", "plante"],
  "photosynthèse": ["photosynthese", "plante", "lumière", "lumiere", "air"],
  "photosynthese": ["plante", "lumière", "lumiere", "air"],

  // =========================================================
  // SCIENCES GÉNÉRALES
  // =========================================================
  "aimant": ["magnétique", "magnetique"],
  "aimants": ["aimant", "magnétique", "magnetique"],
  "attire": ["aimant", "magnétique", "magnetique"],
  "attirent": ["aimant", "magnétique", "magnetique"],
  "attirer": ["aimant", "magnétique", "magnetique"],
  "repousse": ["aimant", "magnétique", "magnetique"],
  "repoussent": ["aimant", "magnétique", "magnetique"],
  "repousser": ["aimant", "magnétique", "magnetique"],

  "électricité": ["electricite", "courant"],
  "electricite": ["électricité", "courant"],
  "courant": ["électricité", "electricite"],
  "prise": ["électricité", "electricite"],
  "fils": ["électricité", "electricite"],

  "feu": ["chaleur", "brûler", "bruler"],
  "brûle": ["bruler", "feu", "chaleur"],
  "brule": ["brûler", "feu", "chaleur"],
  "brûler": ["bruler", "feu", "chaleur"],
  "bruler": ["brûler", "feu", "chaleur"],

  "chauffe": ["chaleur"],
  "chauffer": ["chaleur"],
  "chaud": ["chaleur"],
  "froid": ["température", "temperature"],
  "température": ["temperature", "chaud", "froid"],
  "temperature": ["température", "chaud", "froid"],

  "fond": ["fusion", "chaleur"],
  "fondre": ["fusion", "chaleur"],
  "gèle": ["gele", "froid"],
  "gele": ["gèle", "froid"],
  "geler": ["gèle", "froid"],

  "tombe": ["chute", "gravité", "gravite"],
  "tomber": ["chute", "gravité", "gravite"],
  "tombent": ["chute", "gravité", "gravite"],
  "gravité": ["gravite", "tombe", "chute"],
  "gravite": ["gravité", "tombe", "chute"],

  "son": ["bruit", "oreille"],
  "bruit": ["son", "oreille"],
  "lumière": ["lumiere", "voir", "yeux"],
  "lumiere": ["lumière", "voir", "yeux"],

  // =========================================================
  // OBJETS / QUOTIDIEN / TECH
  // =========================================================
  "perceuse": ["outil", "trou"],
  "cassette": ["musique", "son"],
  "radio": ["musique", "son"],
  "télévision": ["television", "écran", "ecran"],
  "television": ["télévision", "écran", "ecran"],
  "écran": ["ecran", "télévision", "television"],
  "ecran": ["écran", "télévision", "television"],
  "ordinateur": ["machine", "écran", "ecran"],
  "robot": ["machine"],
  "gps": ["satellite", "position"],
  "internet": ["ordinateur", "machine"],

  // =========================================================
  // MOTS FAIBLES À NE PAS SUR-ÉTENDRE
  // =========================================================
  "fait": [],
  "faire": [],
  "grand": [],
  "petit": [],
  "gros": [],
  "vite": [],
  "lent": [],
};