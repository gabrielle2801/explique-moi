import { Category } from './types';

export interface QuestionMeta {
  id: string;
  category: Category;
  subTheme: string;
  keywords: string[];
  isSensitive?: boolean;
  question: string;
}

export const QUESTION_INDEX: QuestionMeta[] = [
 {
  "id": "animaux_domestiques_0",
  "question": "Pourquoi le chien renifle toujours par terre ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chien",
   "renifler",
   "odeur",
   "nez",
   "information"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_1",
  "question": "Est-ce que les chats voient dans le noir ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chat",
   "vision",
   "nuit",
   "lumiere",
   "yeux",
   "pupille",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_2",
  "question": "Pourquoi le chien penche-t-il la tête de côté quand on lui parle ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chien",
   "audition",
   "communication",
   "observation",
   "tete",
   "pencher"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_3",
  "question": "Pourquoi le chat ronronne quand on le caresse ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chat",
   "ronronnement",
   "caresse",
   "gorge",
   "bien-etre",
   "vibration",
   "ronronner"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_4",
  "question": "Est-ce que le hamster dort toute la journée ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "hamster",
   "dormir",
   "nuit",
   "jour",
   "nocturne"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_5",
  "question": "Pourquoi le chien tire la langue quand il court ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chien",
   "langue",
   "chaleur",
   "haletement",
   "refroidissement",
   "temperature",
   "tirer"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_6",
  "question": "Où se cache le lapin quand il a peur ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "lapin",
   "peur",
   "terrier",
   "cachette",
   "securite",
   "cacher"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_7",
  "question": "Comment le chien sait que c'est l'heure de manger ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chien",
   "manger",
   "routine",
   "repas",
   "gamelle",
   "heure",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_8",
  "question": "Pourquoi le chat déteste l'eau ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chat",
   "eau",
   "pelage",
   "lourd",
   "detester"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_9",
  "question": "Est-ce que mon chien comprend quand je lui parle ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chien",
   "communication",
   "son",
   "apprentissage",
   "voix",
   "conditionnement",
   "comprendre"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_10",
  "question": "Pourquoi le chat mange de l'herbe ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chat",
   "herbe",
   "poil",
   "digestion",
   "vomir",
   "manger"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_11",
  "question": "Comment le poisson dort sans fermer les yeux ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "poisson",
   "yeux",
   "dormir",
   "repos",
   "paupiere"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_12",
  "question": "Pourquoi le chien remue la queue ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chien",
   "queue",
   "communication",
   "emotion",
   "remuer"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_13",
  "question": "Est-ce que mon chien fait des cauchemars ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "reve",
   "sommeil",
   "chien",
   "cerveau",
   "mouvement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_14",
  "question": "Pourquoi le cochon d'Inde couine tout le temps ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "cochon d inde",
   "couinement",
   "bruit",
   "communication",
   "vocalisation",
   "couiner",
   "cochon"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_15",
  "question": "Comment le chat fait pour toujours retomber sur ses pattes ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chat",
   "patte",
   "equilibre",
   "reflexe",
   "souplesse",
   "chute",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_16",
  "question": "Pourquoi le chien tourne en rond avant de s'allonger ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chien",
   "instinct",
   "dormir",
   "confort",
   "ancetre",
   "securite",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_17",
  "question": "Est-ce que mon chat me reconnaît ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chat",
   "reconnaissance",
   "odeur",
   "voix",
   "odorat",
   "ouie"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_18",
  "question": "Pourquoi le lapin a de si longues oreilles ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "oreille",
   "lapin",
   "ouie",
   "son",
   "defense",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_domestiques_19",
  "question": "Comment le chien entend de si loin ?",
  "category": "animaux",
  "subTheme": "animaux_domestiques",
  "keywords": [
   "chien",
   "oreille",
   "audition",
   "son",
   "frequence"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_20",
  "question": "Pourquoi la vache mange toute la journée ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "vache",
   "manger",
   "herbe",
   "ruminant",
   "estomac",
   "lait"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_21",
  "question": "Est-ce que les poules ont des dents ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "poule",
   "bec",
   "gesier",
   "digestion",
   "oiseau",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_22",
  "question": "Comment le coq sait quand il faut chanter le matin ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "coq",
   "chanter",
   "matin",
   "lumiere",
   "horloge biologique",
   "aube",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_23",
  "question": "Pourquoi le cochon se roule dans la boue ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "cochon",
   "boue",
   "chaleur",
   "rafraichir",
   "temperature",
   "rouler"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_24",
  "question": "Comment on récupère le lait de la vache ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "lait",
   "vache",
   "traite",
   "pis",
   "ferme"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_25",
  "question": "Est-ce que les moutons ont froid quand on les tond ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "mouton",
   "tonte",
   "laine",
   "chaleur",
   "saison",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_26",
  "question": "Pourquoi le cheval dort debout ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "cheval",
   "dormir",
   "debout",
   "securite",
   "jambe"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_27",
  "question": "Comment le poussin sort de son œuf ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "poussin",
   "uf",
   "coquille",
   "bec",
   "eclosion",
   "diamant",
   "sortir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_28",
  "question": "Pourquoi les chèvres ont des cornes ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "chevre",
   "corne",
   "animal",
   "defense",
   "ferme",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_29",
  "question": "Est-ce que les canards sont mouillés quand ils nagent ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "canard",
   "nager",
   "plume",
   "eau",
   "impermeable",
   "sebum",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_30",
  "question": "Pourquoi l'âne fait hi-han ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "ane",
   "hi-han",
   "braiment",
   "communication",
   "son",
   "vocalisation",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_31",
  "question": "Pourquoi dit-on que le taureau déteste le rouge ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "taureau",
   "rouge",
   "couleur",
   "mouvement",
   "vision",
   "detester"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_32",
  "question": "Pourquoi les poules picorent le sol ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "poule",
   "picorer",
   "nourriture",
   "bec",
   "insecte",
   "graine"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_33",
  "question": "Est-ce que le cheval peut reculer ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "cheval",
   "reculer",
   "mouvement",
   "animal",
   "ferme",
   "locomotion",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_34",
  "question": "Pourquoi la vache a des taches ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "vache",
   "tache",
   "couleur",
   "pelage",
   "genetique",
   "melanine",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_35",
  "question": "Comment on sait si un œuf va faire un poussin ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "uf",
   "poussin",
   "feconde",
   "embryon",
   "mirage",
   "savoir",
   "oeuf"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_36",
  "question": "Pourquoi le dindon gonfle ses plumes ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "dindon",
   "plume",
   "communication",
   "defense",
   "parade",
   "gonfler"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_37",
  "question": "Pourquoi les animaux fuient les gros bruits ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "animal",
   "bruit",
   "danger",
   "instinct",
   "fuite"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_38",
  "question": "Pourquoi les moutons restent toujours ensemble ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "mouton",
   "troupeau",
   "gregaire",
   "securite",
   "instinct",
   "rester"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_ferme_39",
  "question": "Comment le cheval court si vite avec un cavalier ?",
  "category": "animaux",
  "subTheme": "animaux_ferme",
  "keywords": [
   "cheval",
   "courir",
   "vitesse",
   "muscle",
   "cavalier"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_40",
  "question": "Pourquoi l'écureuil cache des noisettes partout ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "ecureuil",
   "noisette",
   "hiver",
   "nourriture",
   "reserve",
   "cacher"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_41",
  "question": "Est-ce que l'ours dort tout l'hiver ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "our",
   "hiver",
   "hibernation",
   "sommeil",
   "animal",
   "dormir",
   "ours"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_42",
  "question": "Comment le hibou tourne sa tête à l'envers ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "hibou",
   "cou",
   "rotation",
   "vertebre",
   "vision",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_43",
  "question": "Pourquoi le cerf perd ses bois ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "cerf",
   "bois",
   "chute",
   "repousse",
   "saison"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_44",
  "question": "Où va le renard quand il pleut ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "renard",
   "pluie",
   "abri",
   "taniere",
   "terrier",
   "foret",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_45",
  "question": "Est-ce que le sanglier voit bien dans la nuit ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "sanglier",
   "vision nocturne",
   "odorat",
   "foret",
   "animal",
   "nuit",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_46",
  "question": "Pourquoi le pic-vert tape sur les arbres ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "pic-vert",
   "oiseau",
   "arbre",
   "insecte",
   "bec",
   "taper"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_47",
  "question": "Comment le hérisson se met en boule ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "herisson",
   "protection",
   "piquant",
   "defense",
   "muscle",
   "mettre"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_48",
  "question": "Pourquoi la chauve-souris dort la tête en bas ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "chauve-souri",
   "sommeil",
   "accrochee",
   "patte",
   "griffe",
   "dormir",
   "chauve-souris"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_49",
  "question": "Est-ce que le loup hurle vraiment à la lune ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "loup",
   "hurlement",
   "communication",
   "nuit",
   "animal",
   "hurler"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_50",
  "question": "Pourquoi le blaireau vit sous la terre ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "blaireau",
   "terrier",
   "sous terre",
   "abri",
   "animal fouisseur",
   "vivre"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_51",
  "question": "Comment le cerf court dans la forêt sans se cogner ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "cerf",
   "course",
   "foret",
   "vision",
   "reflexe",
   "obstacle",
   "courir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_52",
  "question": "Pourquoi l'escargot laisse une trace quand il avance ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "escargot",
   "trace",
   "mucu",
   "bave",
   "glisser",
   "deplacement",
   "laisser"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_53",
  "question": "Est-ce que le faon a froid l'hiver ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "faon",
   "hiver",
   "froid",
   "pelage",
   "fourrure",
   "protection",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_54",
  "question": "Pourquoi la chouette chasse la nuit ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "chouette",
   "nuit",
   "chasse",
   "nocturne",
   "vision nocturne",
   "ouie",
   "chasser"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_55",
  "question": "Comment la grenouille respire sous la boue ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "grenouille",
   "respiration",
   "peau",
   "oxygene",
   "amphibien",
   "boue",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_56",
  "question": "Pourquoi la biche n'a pas de bois sur la tête ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "biche",
   "cerf",
   "bois",
   "femelle",
   "male",
   "hormone",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_57",
  "question": "Est-ce que l'ours a faim quand il se réveille ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "our",
   "faim",
   "hibernation",
   "hiver",
   "graisse",
   "eveil",
   "avoir",
   "ours"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_58",
  "question": "Pourquoi le castor coupe les arbres avec ses dents ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "castor",
   "arbre",
   "dent",
   "barrage",
   "rongeur",
   "habitat",
   "couper"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_foret_59",
  "question": "Comment l'écureuil retrouve ses noisettes sous la neige ?",
  "category": "animaux",
  "subTheme": "animaux_foret",
  "keywords": [
   "ecureuil",
   "noisette",
   "odorat",
   "neige",
   "hiver",
   "retrouver"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_60",
  "question": "Pourquoi la mouche frotte ses pattes avant ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "mouche",
   "patte",
   "nettoyer",
   "insecte",
   "sens"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_61",
  "question": "Est-ce que les fourmis dorment la nuit ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "fourmi",
   "sommeil",
   "repos",
   "insecte",
   "torpeur",
   "nuit",
   "dormir",
   "fourmis"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_62",
  "question": "Comment le ver à soie fabrique son fil ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "ver a soie",
   "soie",
   "cocon",
   "fil",
   "insecte",
   "avoir",
   "vers"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_63",
  "question": "Pourquoi le moustique pique juste certaines personnes ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "moustique",
   "piqure",
   "odeur",
   "peau",
   "attirance",
   "piquer"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_64",
  "question": "Où va le papillon quand il pleut très fort ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "papillon",
   "pluie",
   "abri",
   "insecte",
   "aile",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_65",
  "question": "Est-ce que les abeilles piquent sans raison ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "abeille",
   "piquer",
   "dard",
   "defense",
   "ruche",
   "venin"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_66",
  "question": "Pourquoi la chenille fabrique un cocon ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "chenille",
   "cocon",
   "papillon",
   "metamorphose",
   "soie",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_67",
  "question": "Comment la coccinelle vole avec sa carapace ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "coccinelle",
   "vol",
   "aile",
   "carapace",
   "insecte",
   "elytre",
   "voler"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_68",
  "question": "Pourquoi le gendarme a des dessins sur le dos ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "gendarme",
   "insecte",
   "couleur",
   "protection",
   "avertissement",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_69",
  "question": "Est-ce que les insectes entendent les bruits ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "insecte",
   "ouie",
   "bruit",
   "vibration",
   "perception",
   "entendre"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_70",
  "question": "Pourquoi la guêpe fait du bruit en volant ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "guepe",
   "vol",
   "bruit",
   "aile",
   "bourdonnement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_71",
  "question": "Comment la sauterelle saute aussi haut ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "sauterelle",
   "insecte",
   "saut",
   "patte",
   "muscle",
   "energie",
   "sauter"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_72",
  "question": "Pourquoi les fourmis marchent en ligne ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "fourmi",
   "ligne",
   "pheromone",
   "odeur",
   "chemin",
   "insecte",
   "marcher",
   "fourmis"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_73",
  "question": "Est-ce que la luciole a de la lumière dans le ventre ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "luciole",
   "lumiere",
   "insecte",
   "bioluminescence",
   "abdomen",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_74",
  "question": "Pourquoi le bourdon est si gros pour voler ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "bourdon",
   "voler",
   "aile",
   "muscle",
   "air",
   "gros",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_75",
  "question": "Comment la mouche marche au plafond sans tomber ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "mouche",
   "patte",
   "coller",
   "plafond",
   "poil",
   "adherence",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_76",
  "question": "Pourquoi les insectes volent vers la lumière la nuit ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "insecte",
   "vol",
   "lumiere",
   "nuit",
   "desorientation",
   "voler"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_77",
  "question": "Est-ce que les papillons ont un nez pour sentir les fleurs ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "papillon",
   "antenne",
   "odeur",
   "insecte",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_78",
  "question": "Pourquoi l'abeille meurt quand elle pique ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "abeille",
   "dard",
   "piqure",
   "anatomie",
   "mourir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_insectes_79",
  "question": "Comment le grillon fait le bruit qu'on entend le soir ?",
  "category": "animaux",
  "subTheme": "animaux_insectes",
  "keywords": [
   "grillon",
   "stridulation",
   "aile",
   "son",
   "insecte",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_80",
  "question": "Pourquoi la pieuvre a huit tentacules ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "pieuvre",
   "tentacule",
   "ventouse",
   "milieu marin",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_81",
  "question": "Est-ce que le requin perd ses dents ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "requin",
   "dent",
   "croissance",
   "remplacement"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_82",
  "question": "Comment la baleine crache de l'eau par le haut ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "baleine",
   "event",
   "respiration",
   "condensation",
   "cracher"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_83",
  "question": "Pourquoi la méduse pique quand on la touche ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "meduse",
   "tentacule",
   "venin",
   "cellule",
   "piquer"
  ],
  "isSensitive": true
 },
 {
  "id": "animaux_marins_84",
  "question": "Où va le dauphin pour dormir dans l'eau ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "dauphin",
   "sommeil",
   "respiration",
   "cerveau",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_85",
  "question": "Est-ce que les poissons boivent l'eau de la mer ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "poisson",
   "eau",
   "sel",
   "osmoregulation",
   "boire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_86",
  "question": "Pourquoi le crabe marche sur le côté ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "crabe",
   "anatomie",
   "locomotion",
   "articulation",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_87",
  "question": "Comment le poulpe crache de l'encre noire ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "poulpe",
   "encre",
   "defense",
   "ocean",
   "cracher"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_88",
  "question": "Pourquoi l'hippocampe nage droit dans l'eau ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "hippocampe",
   "anatomie",
   "verticalite",
   "nageoire",
   "nager"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_89",
  "question": "Est-ce que la raie a des os dans son corps ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "raie",
   "cartilage",
   "squelette",
   "poisson",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_90",
  "question": "Pourquoi l'étoile de mer a cinq bras ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "etoile de mer",
   "symetrie",
   "echinoderme",
   "bra",
   "avoir",
   "etoile"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_91",
  "question": "Comment la tortue respire quand elle est sous l'eau ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "tortue",
   "poumon",
   "oxygene",
   "surface",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_92",
  "question": "Pourquoi les poissons ont des écailles ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "poisson",
   "ecaille",
   "protection",
   "anatomie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_93",
  "question": "Est-ce que la baleine entend chanter sous l'eau ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "baleine",
   "son",
   "eau",
   "communication",
   "chanter"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_94",
  "question": "Pourquoi le poisson-clown vit dans les anémones ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "poisson-clown",
   "anemone",
   "protection",
   "symbiose",
   "vivre"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_95",
  "question": "Comment le homard change de coquille quand il grandit ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "mue",
   "homard",
   "exosquelette",
   "croissance",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_96",
  "question": "Pourquoi le requin nage sans jamais s'arrêter ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "requin",
   "respiration",
   "branchie",
   "ocean",
   "nager"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_97",
  "question": "Est-ce qu'il y a un animal dans chaque coquillage ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "coquillage",
   "mollusque",
   "exosquelette",
   "calcaire",
   "avoir",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_98",
  "question": "Pourquoi le dauphin saute en dehors de l'eau ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "dauphin",
   "saut",
   "vitesse",
   "ocean",
   "sauter"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_marins_99",
  "question": "Comment la baleine trouve sa nourriture dans le noir ?",
  "category": "animaux",
  "subTheme": "animaux_marins",
  "keywords": [
   "baleine",
   "son",
   "echolocalisation",
   "ocean",
   "trouver"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_100",
  "question": "Pourquoi les oiseaux volent en formant un V ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "oiseau",
   "vol",
   "energie",
   "aerodynamisme",
   "voler"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_101",
  "question": "Est-ce que le pigeon retrouve toujours sa maison ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "pigeon",
   "orientation",
   "nid",
   "trajet",
   "retrouver"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_102",
  "question": "Comment l'oiseau construit son nid avec des brindilles ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "oiseau",
   "nid",
   "brindille",
   "construction",
   "construire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_103",
  "question": "Pourquoi le canard a les pieds plats ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "canard",
   "palme",
   "natation",
   "adaptation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_104",
  "question": "Où vont les hirondelles quand il fait froid ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "hirondelle",
   "migration",
   "hiver",
   "insecte",
   "climat",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_105",
  "question": "Est-ce que les oiseaux tombent quand ils dorment ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "oiseau",
   "sommeil",
   "branche",
   "tendon",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_106",
  "question": "Pourquoi le perroquet peut répéter ce qu'on dit ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "imitation",
   "son",
   "syrinx",
   "communication",
   "pouvoir",
   "perroquet"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_107",
  "question": "Comment l'aigle voit une souris depuis le ciel ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "aigle",
   "vision",
   "predateur",
   "yeux",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_108",
  "question": "Pourquoi le paon ouvre ses plumes en éventail ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "paon",
   "plume",
   "parade",
   "reproduction",
   "ouvrir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_109",
  "question": "Est-ce que l'autruche peut voler avec ses ailes ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "autruche",
   "vol",
   "aile",
   "oiseau",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_110",
  "question": "Pourquoi les oiseaux perdent leurs plumes par terre ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "mue",
   "plume",
   "oiseau",
   "renouvellement",
   "perdre"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_111",
  "question": "Comment le flamant rose devient rose ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "flamant",
   "pigment",
   "plume",
   "alimentation",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_112",
  "question": "Pourquoi la cigogne a un bec si long ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "cigogne",
   "bec",
   "anatomie",
   "proie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_113",
  "question": "Est-ce que les oiseaux ont froid en volant très haut ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "plume",
   "chaleur",
   "altitude",
   "isolation",
   "avoir",
   "oiseau"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_114",
  "question": "Pourquoi le manchot a des ailes s'il ne vole pas ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "manchot",
   "nageoire",
   "propulsion",
   "adaptation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_115",
  "question": "Comment l'oisillon casse sa coquille pour sortir ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "oisillon",
   "coquille",
   "bec",
   "eclosion",
   "casser"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_116",
  "question": "Pourquoi l'oiseau chante très tôt le matin ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "oiseau",
   "chant",
   "territoire",
   "communication",
   "chanter"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_117",
  "question": "Est-ce que les oiseaux mangent des petits cailloux ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "oiseau",
   "gesier",
   "digestion",
   "graine",
   "manger"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_118",
  "question": "Pourquoi le pélican a une poche sous le bec ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "pelican",
   "poche",
   "poisson",
   "alimentation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_oiseaux_119",
  "question": "Comment l'œuf ne casse pas quand l'oiseau le couve ?",
  "category": "animaux",
  "subTheme": "animaux_oiseaux",
  "keywords": [
   "uf",
   "coquille",
   "pression",
   "solidite",
   "casser",
   "oeuf"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_120",
  "question": "Pourquoi l'ours polaire n'a pas froid sur la glace ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "ours polaire",
   "froid",
   "isolation",
   "graisse",
   "fourrure",
   "avoir",
   "ours"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_121",
  "question": "Est-ce que le manchot glisse sur le ventre ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "manchot",
   "glace",
   "deplacement",
   "banquise",
   "glisser"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_122",
  "question": "Comment le phoque nage sous la glace sans se perdre ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "phoque",
   "glace",
   "vision",
   "vibrisse",
   "navigation",
   "nager"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_123",
  "question": "Pourquoi le renard polaire devient blanc l'hiver ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "renard",
   "camouflage",
   "neige",
   "pelage",
   "saison",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_124",
  "question": "Où va le morse pour dormir dans l'eau froide ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "morse",
   "flottaison",
   "sommeil",
   "arctique",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_125",
  "question": "Est-ce que l'ours polaire glisse sur la glace ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "ours polaire",
   "glace",
   "patte",
   "friction",
   "glisser",
   "ours"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_126",
  "question": "Pourquoi le narval a une longue corne sur la tête ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "narval",
   "dent",
   "polaire",
   "incisive",
   "ocean",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_127",
  "question": "Comment le manchot retrouve son bébé parmi les autres ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "manchot",
   "cri",
   "reconnaissance",
   "vocalisation",
   "retrouver"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_128",
  "question": "Pourquoi le phoque a des moustaches ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "phoque",
   "vibrisse",
   "vibration",
   "sens",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_129",
  "question": "Est-ce que le renne a froid aux sabots dans la neige ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "renne",
   "sabot",
   "neige",
   "isolation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_130",
  "question": "Pourquoi le manchot garde l'œuf sur ses pieds ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "manchot",
   "uf",
   "chaleur",
   "froid",
   "incubation",
   "garder"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_131",
  "question": "Comment l'ours trouve à manger dans tout ce blanc ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "ours polaire",
   "odorat",
   "banquise",
   "survie",
   "trouver",
   "ours"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_132",
  "question": "Pourquoi le morse a de si longues dents ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "morse",
   "defense",
   "banquise",
   "canine",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_133",
  "question": "Est-ce qu'il y a des manchots au Pôle Nord ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "manchot",
   "pole nord",
   "antarctique",
   "geographie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_134",
  "question": "Pourquoi les chiens de traîneau ne gèlent pas la nuit ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "fourrure",
   "isolation",
   "temperature",
   "chaleur",
   "chien"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_135",
  "question": "Comment le lièvre arctique court dans la neige ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "lievre",
   "neige",
   "adaptation",
   "patte",
   "courir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_136",
  "question": "Pourquoi le phoque tape sur l'eau avec ses nageoires ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "phoque",
   "communication",
   "son",
   "nageoire",
   "taper"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_137",
  "question": "Est-ce que le béluga fait du bruit sous l'eau ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "beluga",
   "son",
   "ocean",
   "communication",
   "echolocalisation",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_138",
  "question": "Pourquoi l'ours polaire a la peau noire sous ses poils ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "ours polaire",
   "peau",
   "soleil",
   "chaleur",
   "absorption",
   "avoir",
   "ours"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_polaire_139",
  "question": "Comment les animaux trouvent de l'eau si tout est gelé ?",
  "category": "animaux",
  "subTheme": "animaux_polaire",
  "keywords": [
   "glace",
   "neige",
   "hydratation",
   "thermoregulation",
   "trouver",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_140",
  "question": "Pourquoi les dinosaures ont disparu de la Terre ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "asteroide",
   "extinction",
   "climat",
   "dinosaure",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_141",
  "question": "Est-ce que le tyrannosaure courait vite ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "tyrannosaure",
   "dinosaure",
   "vitesse",
   "masse",
   "courir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_142",
  "question": "Comment sait-on que les dinosaures ont existé ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "fossile",
   "paleontologie",
   "os",
   "preuve",
   "avoir",
   "dinosaure"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_143",
  "question": "Pourquoi le tricératops a trois cornes sur la tête ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "triceratop",
   "dinosaure",
   "defense",
   "fossile",
   "avoir",
   "triceratops"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_144",
  "question": "Où sont passés les os des dinosaures ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "fossile",
   "roche",
   "minerai",
   "sediment",
   "etre",
   "os"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_145",
  "question": "Est-ce que les hommes ont vu les dinosaures ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "dinosaure",
   "extinction",
   "prehistoire",
   "humain",
   "avoir",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_146",
  "question": "Pourquoi le diplodocus avait un cou très long ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "diplodocu",
   "dinosaure",
   "alimentation",
   "herbivore",
   "avoir",
   "diplodocus"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_147",
  "question": "Comment on devine la taille d'un dinosaure ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "paleontologie",
   "squelette",
   "os",
   "mesure",
   "deviner",
   "taille"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_148",
  "question": "Pourquoi le ptérodactyle volait sans plumes ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "pterodactyle",
   "pterosaurien",
   "patagium",
   "membrane",
   "reptile",
   "voler"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_149",
  "question": "Est-ce que les dinosaures dormaient debout ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "dinosaure",
   "sommeil",
   "fossile",
   "biologie"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_150",
  "question": "Pourquoi certains dinosaures mangeaient des cailloux ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "dinosaure",
   "gastrolithe",
   "digestion",
   "estomac",
   "caillou"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_151",
  "question": "Comment connaît-on la couleur des dinosaures ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "dinosaure",
   "fossile",
   "melanosome",
   "pigment",
   "couleur"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_152",
  "question": "Pourquoi le stégosaure a des plaques sur le dos ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "stegosaure",
   "dinosaure",
   "thermoregulation",
   "plaque",
   "evolution",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_153",
  "question": "Reste-t-il des animaux de la préhistoire aujourd'hui ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "prehistoire",
   "fossile",
   "espece",
   "adaptation",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_154",
  "question": "Pourquoi le mammouth avait autant de poils ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "mammouth",
   "froid",
   "poil",
   "isolation",
   "temperature",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_155",
  "question": "Comment l'œuf de dinosaure est devenu de la pierre ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "fossile",
   "minerai",
   "sediment",
   "dinosaure",
   "etre",
   "oeuf"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_156",
  "question": "Pourquoi le tigre à dents de sabre avait de longues dents ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "prehistoire",
   "dentition",
   "predateur",
   "adaptation",
   "avoir",
   "tigre"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_157",
  "question": "Est-ce que les dinosaures faisaient du bruit en marchant ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "dinosaure",
   "poids",
   "vibration",
   "bruit",
   "sol",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_prehistoriques_158",
  "question": "Pourquoi le vélociraptor chassait en groupe ?",
  "category": "animaux",
  "subTheme": "animaux_prehistoriques",
  "keywords": [
   "velociraptor",
   "predateur",
   "meute",
   "cooperation",
   "chasse",
   "chasser"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_159",
  "question": "Pourquoi le serpent perd toute sa peau d'un coup ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "serpent",
   "mue",
   "croissance",
   "peau"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_160",
  "question": "Est-ce que le bébé kangourou naît dans la poche ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "kangourou",
   "marsupial",
   "naissance",
   "poche",
   "bebe"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_161",
  "question": "Comment le caméléon change de couleur ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "cameleon",
   "peau",
   "lumiere",
   "cellule",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_162",
  "question": "Pourquoi le tigre a des rayures ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "tigre",
   "camouflage",
   "rayure",
   "predateur",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_163",
  "question": "Où dorment les singes quand la nuit tombe ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "singe",
   "sommeil",
   "arbre",
   "predateur",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_164",
  "question": "Est-ce que le panda mange autre chose que du bambou ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "panda",
   "bambou",
   "herbivore",
   "regime alimentaire",
   "manger"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_165",
  "question": "Pourquoi le singe se gratte tout le temps ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "singe",
   "demangeaison",
   "parasite",
   "toilettage",
   "gratter"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_166",
  "question": "Comment le crocodile respire caché sous l'eau ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "crocodile",
   "respiration",
   "narine",
   "immersion",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_167",
  "question": "Pourquoi le koala dort presque toute la journée ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "koala",
   "sommeil",
   "energie",
   "eucalyptu",
   "digestion",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_168",
  "question": "Est-ce que la panthère noire a des taches cachées ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "panthere",
   "tache",
   "melanisme",
   "fourrure",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_169",
  "question": "Pourquoi le serpent sort sa langue tout le temps ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "serpent",
   "langue",
   "odeur",
   "sens",
   "sortir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_170",
  "question": "Comment la mygale attrape ses proies ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "mygale",
   "proie",
   "venin",
   "predateur",
   "attraper"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_171",
  "question": "Pourquoi l'orang-outan a des bras si longs ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "orang-outan",
   "anatomie",
   "foret",
   "adaptation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_172",
  "question": "Est-ce que l'iguane reste toujours immobile au soleil ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "iguane",
   "soleil",
   "chaleur",
   "reptile",
   "thermoregulation",
   "rester"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_173",
  "question": "Pourquoi le toucan a un énorme bec ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "toucan",
   "bec",
   "alimentation",
   "adaptation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_174",
  "question": "Comment la grenouille fabrique son poison ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "grenouille",
   "poison",
   "alimentation",
   "defense",
   "fabriquer"
  ],
  "isSensitive": true
 },
 {
  "id": "animaux_sauvage_175",
  "question": "Pourquoi le gorille frappe fort sur son torse ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "gorille",
   "torse",
   "communication",
   "comportement"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_176",
  "question": "Est-ce que le paresseux peut courir s'il a peur ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "paresseux",
   "vitesse",
   "muscle",
   "metabolisme",
   "pouvoir",
   "paresseu"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_177",
  "question": "Pourquoi le lama crache quand il est en colère ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "lama",
   "defense",
   "comportement",
   "protection",
   "cracher"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_sauvage_178",
  "question": "Comment le lémurien saute si loin entre les arbres ?",
  "category": "animaux",
  "subTheme": "animaux_sauvage",
  "keywords": [
   "lemurien",
   "saut",
   "muscle",
   "propulsion",
   "sauter"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_179",
  "question": "Pourquoi la girafe a un cou si long ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "girafe",
   "anatomie",
   "alimentation",
   "savane",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_180",
  "question": "Est-ce que le lion chasse tous les jours ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "lion",
   "predateur",
   "chasse",
   "alimentation",
   "chasser"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_181",
  "question": "Comment l'éléphant boit avec sa trompe ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "elephant",
   "trompe",
   "aspiration",
   "anatomie",
   "boire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_182",
  "question": "Pourquoi le zèbre a des rayures ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "zebre",
   "rayure",
   "savane",
   "predateur",
   "insecte",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_183",
  "question": "Où va le guépard après avoir couru très vite ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "guepard",
   "repos",
   "fatigue",
   "muscle",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_184",
  "question": "Est-ce que l'hippopotame sait nager sous l'eau ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "hippopotame",
   "eau",
   "immersion",
   "deplacement",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_185",
  "question": "Pourquoi le rhinocéros a une corne sur le nez ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "rhinocero",
   "corne",
   "keratine",
   "defense",
   "avoir",
   "rhinoceros"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_186",
  "question": "Comment le guépard court aussi vite ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "guepard",
   "vitesse",
   "anatomie",
   "course",
   "courir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_187",
  "question": "Pourquoi le lion a une crinière ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "lion",
   "criniere",
   "poil",
   "male",
   "protection",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_188",
  "question": "Est-ce que les hyènes rigolent vraiment ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "hyene",
   "vocalisation",
   "communication",
   "savane"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_189",
  "question": "Pourquoi l'éléphant a de très grandes oreilles ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "elephant",
   "oreille",
   "temperature",
   "sang",
   "chaleur",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_190",
  "question": "Comment la girafe boit de l'eau par terre ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "girafe",
   "savane",
   "anatomie",
   "posture",
   "boire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_191",
  "question": "Pourquoi les zèbres vivent en grand troupeau ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "zebre",
   "troupeau",
   "protection",
   "savane",
   "vivre"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_192",
  "question": "Est-ce que le phacochère se fait mal avec ses défenses ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "phacochere",
   "defense",
   "anatomie",
   "dent",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_193",
  "question": "Pourquoi le gnou traverse la rivière pleine de crocodiles ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "gnou",
   "migration",
   "savane",
   "survie",
   "traverser"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_194",
  "question": "Comment le suricate prévient d'un danger ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "suricate",
   "alerte",
   "predateur",
   "survie"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_195",
  "question": "Pourquoi les zèbres posent leur tête sur les autres ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "zebre",
   "savane",
   "social",
   "vigilance"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_196",
  "question": "Est-ce que le léopard dort dans les arbres ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "leopard",
   "arbre",
   "sommeil",
   "savane",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_197",
  "question": "Pourquoi les oiseaux se posent sur le rhinocéros ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "oiseau",
   "rhinocero",
   "symbiose",
   "parasite"
  ],
  "isSensitive": false
 },
 {
  "id": "animaux_savane_198",
  "question": "Comment l'éléphant communique sans bruit ?",
  "category": "animaux",
  "subTheme": "animaux_savane",
  "keywords": [
   "elephant",
   "vibration",
   "sol",
   "communication"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_199",
  "question": "Comment le cerveau commande mes bras ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "nerf",
   "muscle",
   "mouvement"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_200",
  "question": "Pourquoi on rêve quand on dort ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "sommeil",
   "neurone",
   "memoire",
   "rever"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_201",
  "question": "Est-ce que le cerveau s'arrête de réfléchir ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "activite",
   "repos",
   "fonctionnement",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_202",
  "question": "Comment on se souvient de son anniversaire ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "memoire",
   "neurone",
   "souvenir",
   "se souvenir",
   "anniversaire"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_203",
  "question": "Pourquoi j'ai mal à la tête ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "douleur",
   "hydratation",
   "repos",
   "avoir",
   "tete"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_204",
  "question": "Est-ce que le cerveau est mou ou dur ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "crane",
   "consistance",
   "protection",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_205",
  "question": "Pourquoi on fait des grimaces sans le vouloir ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "muscle",
   "visage",
   "reflexe",
   "faire",
   "grimace"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_206",
  "question": "Comment les idées arrivent dans ma tête ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "neurone",
   "sens",
   "signal",
   "arriver",
   "idee"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_207",
  "question": "Est-ce que les animaux pensent comme nous ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "instinct",
   "animal",
   "cognition"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_208",
  "question": "Comment on fait pour se concentrer ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "attention",
   "focalisation",
   "cortex",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_209",
  "question": "Pourquoi j'oublie parfois des choses ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "memoire",
   "cerveau",
   "information",
   "neurone",
   "chose"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_210",
  "question": "Pourquoi on devient triste ou joyeux ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "emotion",
   "reaction",
   "neurotransmetteur",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_211",
  "question": "Comment le cerveau sait qu'on a faim ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "faim",
   "estomac",
   "energie",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_212",
  "question": "Est-ce que le cerveau est divisé en deux ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "hemisphere",
   "corps calleux",
   "anatomie",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_213",
  "question": "Comment le cerveau apprend à parler ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "langage",
   "neurone",
   "son",
   "apprendre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_214",
  "question": "Comment je sais que je dois faire pipi ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "vessie",
   "cerveau",
   "signal",
   "pression",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_215",
  "question": "Est-ce que le cerveau pèse lourd ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "poids",
   "masse",
   "crane"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_216",
  "question": "Pourquoi on a parfois le vertige ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "equilibre",
   "cerveau",
   "oreille interne",
   "vertige",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_217",
  "question": "Comment le cerveau reconnaît les visages ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "visage",
   "vision",
   "memoire"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_cerveau_218",
  "question": "Pourquoi les grands-parents oublient des choses ?",
  "category": "corps_humain",
  "subTheme": "corps_cerveau",
  "keywords": [
   "cerveau",
   "memoire",
   "vieillissement",
   "neurone",
   "grands-parent"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_219",
  "question": "Pourquoi le cœur bat plus vite en courant ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "c ur",
   "muscle",
   "oxygene",
   "effort",
   "coeur"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_220",
  "question": "Pourquoi le sang est rouge ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "sang",
   "hemoglobine",
   "oxygene",
   "globule",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_221",
  "question": "Où va le sang dans mon corps ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "sang",
   "c ur",
   "vaisseau",
   "oxygene",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_222",
  "question": "Pourquoi on a des croûtes quand on saigne ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "plaquette",
   "coagulation",
   "cicatrisation",
   "sang",
   "peau",
   "avoir",
   "croute"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_223",
  "question": "Comment le cœur fait du bruit ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "c ur",
   "sang",
   "valve",
   "battement",
   "faire",
   "coeur"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_224",
  "question": "Pourquoi j'ai des veines bleues sur les mains ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "sang",
   "veine",
   "peau",
   "lumiere"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_225",
  "question": "Est-ce que le cœur s'arrête de battre parfois ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "c ur",
   "sang",
   "muscle",
   "battement",
   "arreter",
   "coeur"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_226",
  "question": "Pourquoi on saigne du nez ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "sang",
   "nez",
   "vaisseau",
   "capillaire"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_227",
  "question": "Comment le sang remonte des pieds au cœur ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "sang",
   "veine",
   "muscle",
   "valvule"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_228",
  "question": "À quoi sert le sang dans mes doigts ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "sang",
   "oxygene",
   "nutriment",
   "circulation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_229",
  "question": "Comment le cœur pousse le sang ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "c ur",
   "sang",
   "muscle",
   "pompe",
   "pousser",
   "coeur"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_230",
  "question": "Est-ce que le sang est chaud ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "sang",
   "chaleur",
   "temperature",
   "corps",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_231",
  "question": "Comment le sang transporte la nourriture ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "sang",
   "nutriment",
   "digestion",
   "circulation"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_232",
  "question": "Comment on fabrique du sang ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "moelle",
   "os",
   "cellule",
   "sang",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_233",
  "question": "Est-ce qu'on a beaucoup de sang ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "sang",
   "c ur",
   "vaisseau",
   "oxygene",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_234",
  "question": "Pourquoi ça bat dans le poignet ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "c ur",
   "sang",
   "artere",
   "poul",
   "poignet"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_235",
  "question": "Comment le cœur grandit avec nous ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "c ur",
   "muscle",
   "sang",
   "croissance",
   "grandir",
   "coeur"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_236",
  "question": "Pourquoi le sang ne coule pas tout seul ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "c ur",
   "vaisseau",
   "circulation",
   "peau",
   "couler",
   "sang"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_237",
  "question": "Pourquoi mon cœur bat tout le temps ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "c ur",
   "sang",
   "muscle",
   "pompe",
   "oxygene",
   "coeur"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_coeur_sang_238",
  "question": "Pourquoi a-t-on l'impression d'entendre son cœur battre dans ses oreilles quand on court très vite ?",
  "category": "corps_humain",
  "subTheme": "corps_coeur_sang",
  "keywords": [
   "coeur",
   "sang",
   "pression",
   "circulation",
   "courir",
   "oreille"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_239",
  "question": "Pourquoi on fait des prout ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "digestion",
   "gaz",
   "intestin",
   "bacterie",
   "faire",
   "prout"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_240",
  "question": "Où va la nourriture dans mon ventre ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "estomac",
   "digestion",
   "nutriment",
   "energie",
   "aller",
   "nourriture"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_241",
  "question": "Pourquoi on fait caca tous les jours ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "digestion",
   "dechet",
   "intestin",
   "nutrition",
   "faire",
   "jour"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_242",
  "question": "Comment les aliments deviennent du caca ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "digestion",
   "estomac",
   "nutriment",
   "intestin",
   "dechet",
   "devenir",
   "aliment"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_243",
  "question": "Pourquoi mon ventre gargouille quand j'ai faim ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "estomac",
   "digestion",
   "muscle",
   "bruit",
   "ventre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_244",
  "question": "À quoi servent les dents pour manger ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "dent",
   "mastication",
   "digestion",
   "aliment",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_245",
  "question": "Pourquoi on vomit quand on est malade ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "estomac",
   "vomissement",
   "digestion",
   "cerveau",
   "protection",
   "etre"
  ],
  "isSensitive": true
 },
 {
  "id": "corps_digestion_246",
  "question": "Pourquoi la digestion prend du temps ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "estomac",
   "aliment",
   "nutriment",
   "energie",
   "prendre",
   "digestion"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_247",
  "question": "Pourquoi on doit mâcher longtemps ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "digestion",
   "dent",
   "salive",
   "mastication",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_248",
  "question": "Pourquoi on a de la salive dans la bouche ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "salive",
   "digestion",
   "enzyme",
   "aliment",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_249",
  "question": "Pourquoi le caca change de couleur ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "digestion",
   "alimentation",
   "bile",
   "bilirubine",
   "changer",
   "caca"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_250",
  "question": "Comment l'estomac casse la nourriture ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "estomac",
   "digestion",
   "suc",
   "muscle",
   "casser"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_251",
  "question": "Pourquoi on a parfois mal au ventre ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "digestion",
   "estomac",
   "douleur",
   "muscle",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_252",
  "question": "Est-ce que les aliments tombent dans les jambes ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "estomac",
   "digestion",
   "nutriment",
   "systeme digestif",
   "tomber",
   "aliment"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_253",
  "question": "Pourquoi on rote après avoir bu ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "estomac",
   "gaz",
   "digestion",
   "air",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_254",
  "question": "Où va l'eau quand je bois ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "estomac",
   "sang",
   "rein",
   "urine",
   "aller",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_255",
  "question": "Pourquoi les bonbons ne sont pas bons pour l'estomac ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "sucre",
   "digestion",
   "estomac",
   "sante",
   "etre",
   "bonbon"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_256",
  "question": "Est-ce que l'intestin est très long ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "intestin",
   "digestion",
   "ventre",
   "corps",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_257",
  "question": "Pourquoi on ne peut pas manger en dormant ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "digestion",
   "sommeil",
   "deglutition",
   "securite",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_digestion_258",
  "question": "Comment le corps choisit ce qu'il garde ?",
  "category": "corps_humain",
  "subTheme": "corps_digestion",
  "keywords": [
   "digestion",
   "nutriment",
   "intestin",
   "metabolisme",
   "choisir",
   "corps"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_259",
  "question": "Pourquoi on doit se laver les mains ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "hygiene",
   "microbe",
   "savon",
   "sante",
   "devoir",
   "main"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_260",
  "question": "Comment les microbes entrent dans le corps ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "microbe",
   "bacterie",
   "hygiene",
   "infection",
   "entrer"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_261",
  "question": "Comment les microbes nous rendent malades ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "microbe",
   "infection",
   "cellule",
   "immunite",
   "rendre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_262",
  "question": "Est-ce que les microbes sont vivants ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "microbe",
   "bacterie",
   "organisme",
   "vivant",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_263",
  "question": "Pourquoi on ne voit pas les microbes ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "microbe",
   "microscope",
   "invisible",
   "cellule",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_264",
  "question": "Comment on donne ses microbes ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "microbe",
   "transmission",
   "contact",
   "hygiene",
   "donner"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_265",
  "question": "Est-ce qu'il y a des bons microbes ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "microbe",
   "bacterie",
   "digestion",
   "microbiote",
   "sante",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_266",
  "question": "Pourquoi on a de la fièvre ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "fievre",
   "corps",
   "microbe",
   "immunite",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "corps_microbes_267",
  "question": "Comment le corps tue les microbes ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "systeme immunitaire",
   "globules blanc",
   "anticorp",
   "microbe",
   "corps"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_268",
  "question": "Pourquoi on prend des médicaments ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "medicament",
   "bacterie",
   "sante",
   "guerison",
   "prendre"
  ],
  "isSensitive": true
 },
 {
  "id": "corps_microbes_269",
  "question": "Est-ce que les microbes volent dans l'air ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "microbe",
   "air",
   "postillon",
   "bacterie",
   "voler"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_270",
  "question": "Pourquoi le savon enlève les microbes ? ",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "savon",
   "hygiene",
   "microbe",
   "nettoyage",
   "enlever"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_271",
  "question": "Pourquoi on se mouche quand on a un rhume ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "mucu",
   "microbe",
   "nez",
   "immunite",
   "avoir",
   "rhume"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_272",
  "question": "Où se cachent les microbes ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "microbe",
   "bacterie",
   "hygiene",
   "surface",
   "contact",
   "cacher"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_273",
  "question": "Est-ce que les microbes aiment la saleté ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "microbe",
   "bacterie",
   "nutriment",
   "hygiene",
   "aimer"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_274",
  "question": "Comment les microbes entrent par un bobo ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "peau",
   "microbe",
   "coupure",
   "barriere",
   "entrer"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_275",
  "question": "Pourquoi on ne doit pas manger par terre ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "microbe",
   "hygiene",
   "bacterie",
   "sante",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_276",
  "question": "Comment les vaccins nous protègent ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "vaccin",
   "systeme immunitaire",
   "anticorp",
   "microbe",
   "proteger"
  ],
  "isSensitive": true
 },
 {
  "id": "corps_microbes_277",
  "question": "Comment les microbes font des bébés ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "bacterie",
   "division",
   "cellule",
   "microbe",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_microbes_278",
  "question": "Est-ce que les animaux ont des microbes ?",
  "category": "corps_humain",
  "subTheme": "corps_microbes",
  "keywords": [
   "bacterie",
   "microbiote",
   "animal",
   "micro-organisme",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_279",
  "question": "Pourquoi on a des os ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "squelette",
   "structure",
   "protection",
   "os",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_280",
  "question": "Est-ce qu'on a beaucoup d'os ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "squelette",
   "os",
   "corps",
   "anatomie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_281",
  "question": "Pourquoi les os sont durs ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "os",
   "calcium",
   "squelette",
   "solidite",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_282",
  "question": "Comment les muscles font bouger les bras ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "muscle",
   "os",
   "tendon",
   "contraction",
   "squelette",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_283",
  "question": "Pourquoi on grandit la nuit ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "sommeil",
   "croissance",
   "hormone",
   "os",
   "grandir",
   "nuit"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_284",
  "question": "Est-ce que les dents sont des os ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "dent",
   "os",
   "email",
   "squelette",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_285",
  "question": "Comment un os cassé se répare ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "os",
   "fracture",
   "guerison",
   "cellule",
   "casser"
  ],
  "isSensitive": true
 },
 {
  "id": "corps_muscles_os_286",
  "question": "Pourquoi j'ai des muscles partout ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "muscle",
   "os",
   "mouvement",
   "squelette"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_287",
  "question": "Comment le squelette me fait tenir debout ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "squelette",
   "os",
   "soutien",
   "structure",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_288",
  "question": "Pourquoi mes genoux se plient ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "articulation",
   "genou",
   "os",
   "mouvement",
   "plier"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_289",
  "question": "Est-ce que les os sont creux ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "squelette",
   "os",
   "moelle",
   "sang",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_290",
  "question": "Pourquoi le crâne est solide ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "crane",
   "os",
   "protection",
   "cerveau",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_291",
  "question": "Comment on devient plus fort ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "muscle",
   "effort",
   "energie",
   "croissance",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_292",
  "question": "Est-ce que mes os peuvent se tordre ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "squelette",
   "os",
   "rigidite",
   "fracture",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_293",
  "question": "Est-ce que les muscles peuvent se fatiguer ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "muscle",
   "fatigue",
   "energie",
   "effort",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_294",
  "question": "Pourquoi on a des côtes sur la poitrine ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "cote",
   "squelette",
   "organe",
   "protection",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_295",
  "question": "Pourquoi on ne peut pas plier les doigts en arrière ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "articulation",
   "os",
   "ligament",
   "doigt",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_296",
  "question": "Comment les os tiennent ensemble ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "squelette",
   "os",
   "ligament",
   "articulation",
   "tenir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_297",
  "question": "Est-ce que les bébés ont les mêmes os ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "squelette",
   "os",
   "croissance",
   "fusion",
   "avoir",
   "bebe"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_muscles_os_298",
  "question": "Pourquoi on a mal aux muscles après le sport ?",
  "category": "corps_humain",
  "subTheme": "corps_muscles_os",
  "keywords": [
   "muscle",
   "effort",
   "reparation",
   "micro-lesion",
   "avoir",
   "sport"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_299",
  "question": "Pourquoi on a des grains de beauté ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "melanocyte",
   "pigment",
   "cellule",
   "avoir",
   "grain"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_300",
  "question": "Pourquoi on bronze au soleil ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "soleil",
   "peau",
   "melanine",
   "protection"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_301",
  "question": "À quoi servent les poils ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "poil",
   "peau",
   "protection",
   "temperature",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_302",
  "question": "Pourquoi on transpire quand il fait chaud ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "sueur",
   "chaleur",
   "temperature",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_303",
  "question": "Pourquoi la peau change de couleur ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "soleil",
   "melanine",
   "pigment",
   "protection",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_304",
  "question": "Comment la peau se répare après un bobo ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "cicatrisation",
   "cellule",
   "sang",
   "reparer"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_305",
  "question": "Pourquoi on a des lignes sur les doigts ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "doigt",
   "peau",
   "adherence",
   "dermatoglyphe",
   "avoir",
   "ligne"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_306",
  "question": "Est-ce que la peau respire ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "poumon",
   "oxygene",
   "protection",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_307",
  "question": "Pourquoi on a des bleus quand on se cogne ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "bleu",
   "peau",
   "sang",
   "choc",
   "avoir",
   "bleus"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_308",
  "question": "Pourquoi la peau devient fripée dans le bain ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "eau",
   "cellule",
   "epiderme",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_309",
  "question": "Pourquoi on a des frissons quand on a froid ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "froid",
   "muscle",
   "chaleur",
   "temperature",
   "avoir",
   "frisson"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_310",
  "question": "À quoi servent les ongles ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "ongle",
   "keratine",
   "doigt",
   "protection",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_311",
  "question": "Pourquoi on a des taches de rousseur ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "soleil",
   "melanine",
   "pigment",
   "avoir",
   "tache"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_312",
  "question": "Comment la peau protège le corps ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "protection",
   "barriere",
   "epiderme",
   "proteger"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_313",
  "question": "Pourquoi ça gratte quand un moustique pique ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "moustique",
   "peau",
   "demangeaison",
   "systeme immunitaire",
   "gratter"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_314",
  "question": "Comment la peau sent le chaud et le froid ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "temperature",
   "nerf",
   "cerveau",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_315",
  "question": "Pourquoi la peau plisse aux coudes ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "coude",
   "articulation",
   "elasticite"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_316",
  "question": "Est-ce que la peau tombe quand on grandit ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "croissance",
   "cellule",
   "elasticite",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_317",
  "question": "Pourquoi les lèvres sont plus rouges ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "levre",
   "sang",
   "peau",
   "capillaire",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_peau_318",
  "question": "Pourquoi on a de la corne sous les pieds ?",
  "category": "corps_humain",
  "subTheme": "corps_peau",
  "keywords": [
   "peau",
   "protection",
   "pression",
   "epiderme",
   "avoir",
   "corne"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_319",
  "question": "Pourquoi on doit respirer ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "oxygene",
   "poumon",
   "energie",
   "sang",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_320",
  "question": "Où va l'air quand j'inspire ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "poumon",
   "oxygene",
   "respiration",
   "trachee",
   "aller",
   "air"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_321",
  "question": "Pourquoi on s'essouffle en courant ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "oxygene",
   "poumon",
   "muscle",
   "respiration"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_322",
  "question": "Est-ce qu'on respire quand on dort ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "respiration",
   "sommeil",
   "oxygene",
   "cerveau",
   "respirer",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_323",
  "question": "Pourquoi on a deux poumons ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "poumon",
   "oxygene",
   "respiration",
   "sang",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_324",
  "question": "Pourquoi on baille quand on est fatigué ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "respiration",
   "fatigue",
   "cerveau",
   "reflexe",
   "bailler"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_325",
  "question": "Comment l'air sort de mon nez ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "poumon",
   "air",
   "respiration",
   "diaphragme",
   "sortir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_326",
  "question": "Pourquoi on ne peut pas respirer sous l'eau ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "poumon",
   "oxygene",
   "respiration",
   "air",
   "pouvoir",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_327",
  "question": "Pourquoi on éternue ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "nez",
   "reflexe",
   "poussiere",
   "air",
   "cerveau"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_328",
  "question": "Pourquoi on a le hoquet ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "diaphragme",
   "respiration",
   "muscle",
   "nerf",
   "avoir",
   "hoquet"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_329",
  "question": "Est-ce que l'air est propre dans mon corps ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "respiration",
   "poumon",
   "filtre",
   "particule",
   "etre",
   "air"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_330",
  "question": "Pourquoi on voit sa respiration quand il fait froid ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "vapeur",
   "eau",
   "froid",
   "condensation",
   "voir",
   "respiration"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_331",
  "question": "À quoi servent les poils dans le nez ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "nez",
   "filtration",
   "poumon",
   "respiration",
   "avoir",
   "poil"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_332",
  "question": "Pourquoi on respire plus vite quand on a peur ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "poumon",
   "oxygene",
   "c ur",
   "cerveau",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_333",
  "question": "Est-ce que les poumons sont comme des ballons ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "poumon",
   "respiration",
   "oxygene",
   "organe",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_334",
  "question": "Pourquoi on ne peut pas bloquer sa respiration longtemps ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "oxygene",
   "cerveau",
   "respiration",
   "sang",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_335",
  "question": "Pourquoi la voix change quand on se bouche le nez ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "son",
   "resonance",
   "voies aerienne",
   "vibration",
   "changer",
   "voix"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_336",
  "question": "Comment l'air va dans le sang ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "poumon",
   "oxygene",
   "sang",
   "alveole",
   "aller",
   "air"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_337",
  "question": "Pourquoi on ronfle ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "respiration",
   "gorge",
   "sommeil",
   "vibration"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_respiration_338",
  "question": "Est-ce que les arbres nous aident à respirer ?",
  "category": "corps_humain",
  "subTheme": "corps_respiration",
  "keywords": [
   "oxygene",
   "arbre",
   "respiration",
   "photosynthese",
   "aider"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_339",
  "question": "Pourquoi on voit des couleurs ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "lumiere",
   "il",
   "cerveau",
   "couleur",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_340",
  "question": "Comment les oreilles entendent les bruits ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "vibration",
   "tympan",
   "cerveau",
   "son",
   "entendre",
   "oreille"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_341",
  "question": "Pourquoi la nourriture a du goût ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "langue",
   "papille",
   "saveur",
   "cerveau",
   "avoir",
   "nourriture"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_342",
  "question": "Pourquoi on sent les odeurs avec le nez ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "nez",
   "odeur",
   "cerveau",
   "molecule",
   "sens",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_343",
  "question": "Comment la peau sent si c'est doux ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "peau",
   "toucher",
   "recepteur",
   "cerveau",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_344",
  "question": "Pourquoi on ferme les yeux pour dormir ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "sommeil",
   "paupiere",
   "repos",
   "lumiere",
   "fermer",
   "oeil"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_345",
  "question": "Pourquoi certains bruits font mal aux oreilles ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "son",
   "tympan",
   "vibration",
   "oreille",
   "pression",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_346",
  "question": "Pourquoi on ne sent plus rien quand on est enrhumé ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "odorat",
   "nez",
   "mucu",
   "olfaction",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_347",
  "question": "Est-ce que tout le monde voit la même chose ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "vision",
   "cerveau",
   "il",
   "perception",
   "voir",
   "monde"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_348",
  "question": "Pourquoi les yeux pleurent quand on coupe des oignons ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "oignon",
   "gaz",
   "larme",
   "protection",
   "pleurer",
   "oeil"
  ],
  "isSensitive": true
 },
 {
  "id": "corps_sens_349",
  "question": "Comment on sait d'où vient un bruit ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "oreille",
   "cerveau",
   "son",
   "localisation",
   "savoir",
   "ou"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_350",
  "question": "Pourquoi on aime le sucre mais pas l'amer ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "gout",
   "energie",
   "toxine",
   "cerveau",
   "survie",
   "aimer",
   "sucre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_351",
  "question": "Comment le corps fait pour ne pas tomber ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "equilibre",
   "cerveau",
   "oreille",
   "muscle",
   "faire",
   "corps"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_352",
  "question": "Pourquoi on a des chatouilles ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "systeme nerveux",
   "peau",
   "reflexe",
   "cerveau",
   "avoir",
   "chatouille"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_353",
  "question": "Pourquoi le noir des yeux change de taille ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "pupille",
   "lumiere",
   "iri",
   "vision",
   "changer",
   "noir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_354",
  "question": "Pourquoi notre propre voix nous semble-t-elle bizarre quand on l'écoute sur un enregistrement ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "son",
   "vibrations",
   "oreilles",
   "crâne"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_355",
  "question": "Comment les aveugles lisent avec les doigts ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "braille",
   "tactile",
   "alphabet",
   "toucher",
   "aveugle"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_356",
  "question": "Pourquoi on a de la cire dans les oreilles ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "cerumen",
   "oreille",
   "protection",
   "proprete",
   "avoir",
   "cire"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_357",
  "question": "Pourquoi on voit flou dans l'eau ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "lumiere",
   "il",
   "refraction",
   "vision",
   "voir",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sens_358",
  "question": "Comment on devient sourd ou aveugle ?",
  "category": "corps_humain",
  "subTheme": "corps_sens",
  "keywords": [
   "sens",
   "il",
   "oreille",
   "cerveau",
   "sante",
   "devenir",
   "sourd"
  ],
  "isSensitive": true
 },
 {
  "id": "corps_sommeil_359",
  "question": "Pourquoi on doit dormir tous les soirs ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "energie",
   "memoire",
   "recuperation",
   "devoir",
   "soir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_360",
  "question": "Pourquoi on bouge dans son lit pendant qu'on dort ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "corps",
   "muscle",
   "mouvement",
   "bouger",
   "lit"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_361",
  "question": "Est-ce que le corps travaille quand on dort ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "repos",
   "cerveau",
   "recuperation",
   "dormir",
   "corps"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_362",
  "question": "Pourquoi on se réveille le matin ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "reveil",
   "lumiere",
   "cerveau",
   "reveiller",
   "matin"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_363",
  "question": "Pourquoi on fait des cauchemars ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "cerveau",
   "reve",
   "memoire",
   "faire",
   "cauchemar"
  ],
  "isSensitive": true
 },
 {
  "id": "corps_sommeil_364",
  "question": "Pourquoi on a des cernes sous les yeux ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "fatigue",
   "sommeil",
   "peau",
   "sang",
   "avoir",
   "cerne"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_365",
  "question": "Comment le corps sait qu'il faut dormir ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "cerveau",
   "melatonine",
   "horloge biologique",
   "savoir",
   "corps"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_366",
  "question": "Pourquoi on parle parfois en dormant ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "cerveau",
   "parole",
   "muscle",
   "parler"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_367",
  "question": "Pourquoi on a sommeil quand il fait noir ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "melatonine",
   "lumiere",
   "cerveau",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_368",
  "question": "Pourquoi on frotte ses yeux quand on est fatigué ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "yeux",
   "larme",
   "fatigue",
   "lubrification",
   "etre",
   "oeil"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_369",
  "question": "Est-ce qu'on peut dormir debout ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "equilibre",
   "dormir",
   "debout",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_370",
  "question": "Pourquoi on ne se souvient pas de tous ses rêves ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "cerveau",
   "sommeil",
   "memoire",
   "reve",
   "se souvenir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_371",
  "question": "Pourquoi on doit faire la sieste ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "energie",
   "repos",
   "cerveau",
   "devoir",
   "sieste"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_372",
  "question": "Pourquoi la tête tombe quand on s'endort ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "muscle",
   "tonu",
   "cou",
   "tomber",
   "tete"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_373",
  "question": "Comment on sait qu'on rêve ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "cerveau",
   "sommeil",
   "reve",
   "activite",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_374",
  "question": "Pourquoi on sursaute avant de s'endormir ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "cerveau",
   "reflexe",
   "muscle",
   "endormir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_375",
  "question": "Pourquoi on a besoin de silence pour dormir ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "bruit",
   "cerveau",
   "repos",
   "avoir",
   "silence"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_376",
  "question": "Comment les yeux restent fermés en dormant ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "paupiere",
   "muscle",
   "sommeil",
   "cerveau",
   "rester",
   "oeil"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_377",
  "question": "Pourquoi on se sent grognon sans sommeil ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "sommeil",
   "fatigue",
   "cerveau",
   "emotion",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sommeil_378",
  "question": "Pourquoi on a de la \"sable\" dans les yeux au réveil ?",
  "category": "corps_humain",
  "subTheme": "corps_sommeil",
  "keywords": [
   "larme",
   "paupiere",
   "sommeil",
   "il",
   "avoir",
   "sable"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_379",
  "question": "Pourquoi le sport muscle le corps ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "muscle",
   "effort",
   "fibre",
   "hypertrophie",
   "sport"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_380",
  "question": "Pourquoi on doit manger des légumes ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "nutriment",
   "vitamine",
   "energie",
   "sante",
   "devoir",
   "legume"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_381",
  "question": "Pourquoi on est fatigué après avoir couru ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "muscle",
   "energie",
   "repos",
   "effort",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_382",
  "question": "Pourquoi on doit boire de l'eau souvent ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "hydratation",
   "eau",
   "organisme",
   "sante",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_383",
  "question": "Pourquoi le sucre donne de l'énergie ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "sucre",
   "energie",
   "glucose",
   "cellule",
   "metabolisme",
   "donner"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_384",
  "question": "Comment on devient plus souple ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "etirement",
   "muscle",
   "souplesse",
   "articulation",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_385",
  "question": "Pourquoi on doit se brosser les dents ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "hygiene",
   "dent",
   "carie",
   "bacterie",
   "email",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_386",
  "question": "Pourquoi le sport rend de bonne humeur ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "sport",
   "endorphine",
   "cerveau",
   "bien-etre",
   "rendre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_387",
  "question": "Comment les fruits nous rendent forts ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "vitamine",
   "nutriment",
   "sante",
   "energie",
   "rendre",
   "fruit"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_388",
  "question": "Est-ce que le cœur devient plus fort avec le sport ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "c ur",
   "sport",
   "muscle",
   "sang",
   "devenir",
   "coeur"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_389",
  "question": "Pourquoi on doit s'échauffer avant de bouger ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "muscle",
   "articulation",
   "temperature",
   "sport",
   "devoir",
   "bouger"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_390",
  "question": "Pourquoi on grandit si on mange bien ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "nutrition",
   "croissance",
   "cellule",
   "nutriment",
   "grandir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_391",
  "question": "Pourquoi on a soif quand on fait du vélo ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "transpiration",
   "temperature",
   "hydratation",
   "effort",
   "avoir",
   "velo"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_392",
  "question": "Est-ce que marcher est un sport ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "marche",
   "sport",
   "muscle",
   "activite physique",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_393",
  "question": "Pourquoi on a très chaud quand on court ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "muscle",
   "chaleur",
   "energie",
   "sueur",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_394",
  "question": "Pourquoi manger trop salé donne soif ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "sel",
   "soif",
   "eau",
   "sale",
   "equilibre",
   "manger"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_395",
  "question": "Comment les poumons s'habituent à courir ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "poumon",
   "oxygene",
   "respiration",
   "effort",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_396",
  "question": "Pourquoi le lait rend les os solides ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "lait",
   "calcium",
   "os",
   "squelette",
   "rendre"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_397",
  "question": "Pourquoi on doit bien s'asseoir ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "posture",
   "colonne vertebrale",
   "dos",
   "squelette",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "corps_sport_sante_398",
  "question": "Est-ce que dormir aide à rester en bonne santé ?",
  "category": "corps_humain",
  "subTheme": "corps_sport_sante",
  "keywords": [
   "sommeil",
   "energie",
   "sante",
   "recuperation",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_578",
  "question": "Pourquoi on a un meilleur ami ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "amitie",
   "social",
   "partage",
   "interaction",
   "avoir",
   "ami"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_579",
  "question": "Est-ce qu'on peut être ami avec un chat ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "chat",
   "relation",
   "comportement",
   "domestication",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_amities_580",
  "question": "Pourquoi on se dispute avec ses copains ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "desaccord",
   "conflit",
   "communication",
   "partage",
   "disputer",
   "copain"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_581",
  "question": "Comment on devient ami avec quelqu'un ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "partage",
   "interaction",
   "confiance",
   "echange",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_582",
  "question": "Est-ce qu'on peut avoir deux meilleurs amis ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "amitie",
   "social",
   "relation",
   "partage",
   "pouvoir",
   "ami"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_583",
  "question": "Pourquoi on se ressemble quand on est amis ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "imitation",
   "comportement",
   "socialisation",
   "groupe",
   "ressembler"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_584",
  "question": "Est-ce qu'une amitié peut durer toujours ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "amitie",
   "relation",
   "evolution",
   "temps",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_585",
  "question": "Pourquoi on s'ennuie quand les copains ne sont pas là ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "interaction",
   "stimulation",
   "sociabilite",
   "cerveau",
   "etre",
   "copain"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_586",
  "question": "Est-ce qu'on peut être ami avec un adulte ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "adulte",
   "enfant",
   "relation",
   "encadrement",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_amities_587",
  "question": "Pourquoi on se prête nos secrets ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "confiance",
   "secret",
   "amitie",
   "partage",
   "preter"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_588",
  "question": "Comment on fait pour se réconcilier ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "excuse",
   "communication",
   "reparation",
   "relation",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_589",
  "question": "Pourquoi on invite les amis à son anniversaire ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "fete",
   "amitie",
   "groupe",
   "partage",
   "avoir",
   "amis"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_590",
  "question": "Est-ce qu'on peut être ami avec quelqu'un de différent ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "amitie",
   "diversite",
   "partage",
   "sociabilite",
   "pouvoir",
   "ami"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_591",
  "question": "Pourquoi on a besoin de jouer avec les autres ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "partage",
   "cooperation",
   "sociabilite",
   "interaction",
   "avoir",
   "autre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_592",
  "question": "Est-ce que les amis se disent tout ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "amitie",
   "confiance",
   "intimite",
   "secret",
   "dire",
   "amis"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_593",
  "question": "Pourquoi on défend son copain dans la cour ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "amitie",
   "solidarite",
   "protection",
   "groupe",
   "copain"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_594",
  "question": "Est-ce qu'on peut perdre un ami ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "amitie",
   "changement",
   "socialisation",
   "relation",
   "pouvoir",
   "ami"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_amities_595",
  "question": "Pourquoi on rit plus quand on est ensemble ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "rire",
   "social",
   "communication",
   "groupe",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_596",
  "question": "Comment on sait si quelqu'un est un vrai ami ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "amitie",
   "confiance",
   "respect",
   "reciprocite",
   "savoir",
   "ami"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_amities_597",
  "question": "Pourquoi on pleure quand un copain déménage ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_amities",
  "keywords": [
   "tristesse",
   "separation",
   "emotion",
   "amitie",
   "pleurer",
   "copain"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_399",
  "question": "Pourquoi on a envie de taper quand on est fâché ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "colere",
   "energie",
   "muscle",
   "reaction",
   "avoir",
   "taper"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_colere_400",
  "question": "Est-ce que la colère peut faire exploser le cœur ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "c ur",
   "colere",
   "muscle",
   "rythme",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_401",
  "question": "Pourquoi on crie très fort sans le faire exprès ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "emotion",
   "reflexe",
   "cerveau",
   "volonte",
   "crier",
   "expres"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_402",
  "question": "Où va la colère quand elle s'en va ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "colere",
   "emotion",
   "systeme nerveux",
   "calme",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_403",
  "question": "Pourquoi on devient tout rouge quand on s'énerve ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "colere",
   "sang",
   "c ur",
   "visage",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_404",
  "question": "Est-ce que les parents se fâchent aussi entre eux ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "colere",
   "desaccord",
   "emotion",
   "adulte",
   "facher",
   "parent"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_colere_405",
  "question": "Pourquoi on pleure parfois alors qu'on est en colère ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "colere",
   "emotion",
   "pleur",
   "corps",
   "pleurer"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_406",
  "question": "Est-ce qu'on peut rester fâché toute la vie ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "colere",
   "emotion",
   "cerveau",
   "calme",
   "pouvoir",
   "vie"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_407",
  "question": "Pourquoi c'est difficile de demander pardon ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "pardon",
   "emotion",
   "societe",
   "vulnerabilite",
   "etre",
   "demander"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_408",
  "question": "Est-ce que la colère aide à gagner ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "emotion",
   "concentration",
   "controle",
   "reussite",
   "aider",
   "colere"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_409",
  "question": "Pourquoi on casse ses jouets quand on est énervé ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "colere",
   "emotion",
   "force",
   "controle",
   "casser",
   "jouet"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_410",
  "question": "Comment on fait pour calmer son corps qui tremble ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "respiration",
   "calme",
   "physiologie",
   "stres",
   "faire",
   "corps"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_411",
  "question": "Pourquoi les adultes disent qu'il faut respirer doucement quand on est en colère ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "respiration",
   "calme",
   "cerveau",
   "emotion",
   "dire",
   "adulte"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_412",
  "question": "Est-ce que les animaux peuvent être en colère ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "animal",
   "colere",
   "instinct",
   "survie",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_413",
  "question": "Pourquoi on dit des mots qui font mal ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "colere",
   "emotion",
   "impulsion",
   "cerveau",
   "communication",
   "dire",
   "mot"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_colere_414",
  "question": "Est-ce que la colère s'attrape comme un rhume ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "emotion",
   "biologie",
   "comportement",
   "colere",
   "attraper"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_415",
  "question": "Pourquoi on ne peut pas toujours avoir ce qu'on veut ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "partage",
   "ressource",
   "regle",
   "societe",
   "pouvoir",
   "veut"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_416",
  "question": "Est-ce que tu m'aimes encore quand tu es fâché ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "colere",
   "emotion",
   "amour",
   "sentiment",
   "aimer"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_colere_417",
  "question": "Pourquoi on tape du pied par terre ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "colere",
   "emotion",
   "tension",
   "reflexe",
   "taper",
   "pied"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_colere_418",
  "question": "Est-ce qu'une dispute peut se finir sans punition ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_colere",
  "keywords": [
   "conflit",
   "dialogue",
   "solution",
   "accord",
   "disputer",
   "punition"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_419",
  "question": "Pourquoi j'ai peur de rater mon dessin ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "peur",
   "dessin",
   "reussite",
   "emotion"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_420",
  "question": "Comment on sait qu'on va réussir quelque chose ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "entrainement",
   "repetition",
   "apprentissage",
   "maitrise",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_421",
  "question": "Pourquoi on n'ose pas parler devant tout le monde ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "timidite",
   "peur",
   "stress",
   "public",
   "parler",
   "monde"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_422",
  "question": "Est-ce que les adultes savent toujours quoi faire ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "adulte",
   "experience",
   "decision",
   "apprentissage",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_423",
  "question": "Pourquoi on se sent fier quand on fait tout seul ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "fierte",
   "autonomie",
   "reussite",
   "cerveau",
   "competence",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_424",
  "question": "Est-ce qu'on peut prêter un secret à quelqu'un ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "secret",
   "confiance",
   "intimite",
   "information",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_425",
  "question": "Comment on sait si quelqu'un dit la vérité ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "verite",
   "preuve",
   "fait",
   "observation",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_426",
  "question": "Pourquoi j'ai besoin que tu me regardes pour essayer ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "regard",
   "attention",
   "securite",
   "apprentissage",
   "regarder"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_427",
  "question": "Est-ce qu'on peut perdre son courage ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "courage",
   "peur",
   "emotion",
   "cerveau",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_428",
  "question": "Pourquoi c'est dur d'aller vers les autres enfants ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "prudence",
   "inconnu",
   "interaction",
   "social",
   "etre",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_429",
  "question": "Comment on devient fort dans sa tête ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "apprentissage",
   "entrainement",
   "cerveau",
   "perseverance",
   "devenir",
   "tete"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_430",
  "question": "Pourquoi on croit les choses que les copains racontent ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "confiance",
   "amitie",
   "groupe",
   "social",
   "chose"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_431",
  "question": "Est-ce que je peux te faire confiance pour me rattraper ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "confiance",
   "robot",
   "physique",
   "interaction",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_432",
  "question": "Pourquoi on se cache quand on a honte ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "honte",
   "emotion",
   "protection",
   "comportement",
   "cacher"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_433",
  "question": "Comment on fait pour être sûr de soi ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "confiance",
   "apprentissage",
   "experience",
   "reussite",
   "faire",
   "soi"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_434",
  "question": "Pourquoi on dit \"je n'y arriverai jamais\" ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "decouragement",
   "difficulte",
   "confiance",
   "effort",
   "dire"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_435",
  "question": "Est-ce qu'on peut faire confiance à un inconnu ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "prudence",
   "securite",
   "confiance",
   "inconnu",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_confiance_436",
  "question": "Pourquoi mon ventre fait mal quand je suis timide ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "corps",
   "emotion",
   "cerveau",
   "ventre",
   "systeme nerveux",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_437",
  "question": "Comment on trouve le courage d'essayer ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "courage",
   "apprentissage",
   "cerveau",
   "repetition",
   "trouver"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_confiance_438",
  "question": "Pourquoi c'est important de tenir une promesse ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_confiance",
  "keywords": [
   "confiance",
   "engagement",
   "honnetete",
   "relation",
   "etre",
   "promesse"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_439",
  "question": "Pourquoi on doit lever la main pour parler ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "regle",
   "parole",
   "ecoute",
   "classe",
   "devoir",
   "main"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_440",
  "question": "Est-ce qu'on peut choisir ses voisins de table ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "enseignant",
   "classe",
   "organisation",
   "apprentissage",
   "pouvoir",
   "voisin"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_441",
  "question": "Pourquoi il y a des enfants qui restent seuls ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "isolement",
   "socialisation",
   "emotion",
   "autonomie",
   "avoir",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_442",
  "question": "Comment on fait pour jouer tous ensemble ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "cooperation",
   "regle",
   "partage",
   "communication",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_443",
  "question": "Pourquoi la maîtresse décide de tout à l'école ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "ecole",
   "regle",
   "organisation",
   "apprentissage",
   "decider",
   "maitresse"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_444",
  "question": "Est-ce qu'on a le droit de ne pas aimer quelqu'un ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "preference",
   "respect",
   "emotion",
   "sociabilite",
   "avoir",
   "droit"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_445",
  "question": "Pourquoi on doit se mettre en rang ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "ordre",
   "securite",
   "groupe",
   "deplacement",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_446",
  "question": "Est-ce que les responsables sont les chefs ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "responsable",
   "regle",
   "groupe",
   "organisation",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_447",
  "question": "Pourquoi on doit travailler à plusieurs ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "cooperation",
   "collaboration",
   "efficacite",
   "groupe",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_448",
  "question": "Comment on répare une bêtise faite à plusieurs ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "cooperation",
   "responsabilite",
   "reparation",
   "excuse",
   "reparer",
   "betise"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_449",
  "question": "Pourquoi certains enfants se moquent des autres ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "comportement",
   "societe",
   "emotion",
   "groupe",
   "enfant"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_450",
  "question": "Est-ce qu'on peut aider un copain pendant un exercice ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "entraide",
   "apprentissage",
   "autonomie",
   "ecole",
   "pouvoir",
   "copain"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_451",
  "question": "Pourquoi on doit manger le même repas à la cantine ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "cantine",
   "organisation",
   "repas",
   "collectivite",
   "devoir",
   "catine"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_452",
  "question": "Comment on calme une dispute dans la cour ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "calme",
   "respect",
   "ecoute",
   "mediation",
   "calmer",
   "dispute"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_453",
  "question": "Pourquoi les grands ne jouent pas avec les petits ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "jeux",
   "developpement",
   "centres d interet",
   "capacite",
   "jouer",
   "grand"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_454",
  "question": "Est-ce qu'on est obligé d'être ami avec tout le monde ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "amitie",
   "choix",
   "respect",
   "societe",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_455",
  "question": "Pourquoi on change de classe chaque année ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "ecole",
   "classe",
   "apprentissage",
   "progression",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_456",
  "question": "Est-ce qu'on peut prêter ses affaires d'école ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "partage",
   "respect",
   "cooperation",
   "materiel",
   "pouvoir",
   "affaire"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_457",
  "question": "Pourquoi il y a des règles différentes chez soi ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "regle",
   "famille",
   "organisation",
   "vie quotidienne",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_ecole_vivre_ensemble_458",
  "question": "Comment on se fait des copains quand on est nouveau ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_ecole_vivre_ensemble",
  "keywords": [
   "amitie",
   "sociabilite",
   "communication",
   "interaction",
   "faire",
   "copain"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_459",
  "question": "Pourquoi je veux le jouet de mon frère ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "desir",
   "cerveau",
   "attention",
   "objet",
   "vouloir",
   "jouet"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_460",
  "question": "Est-ce que tu aimes plus le bébé que moi ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "amour",
   "famille",
   "besoin",
   "attachement",
   "aimer",
   "bebe"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_jalousie_461",
  "question": "Pourquoi mon copain a un plus gros cadeau ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "cadeau",
   "choix",
   "ressource",
   "difference",
   "avoir",
   "copain"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_462",
  "question": "Est-ce qu'on peut être jaloux de son meilleur ami ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "jalousie",
   "emotion",
   "comparaison",
   "sentiment",
   "pouvoir",
   "ami"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_463",
  "question": "Pourquoi je me sens triste quand tu portes un autre enfant ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "emotion",
   "attention",
   "attachement",
   "besoin",
   "sentir",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_464",
  "question": "Est-ce que c'est injuste s'il a une meilleure note ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "note",
   "evaluation",
   "competence",
   "apprentissage",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_465",
  "question": "Pourquoi on veut toujours ce qu'on n'a pas ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "desir",
   "cerveau",
   "comparaison",
   "recompense",
   "vouloir",
   "toujours"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_466",
  "question": "Est-ce que la jalousie ça fait mal au ventre ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "emotion",
   "stres",
   "ventre",
   "corps",
   "faire",
   "jalousie"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_jalousie_467",
  "question": "Pourquoi ma sœur a le droit de se coucher plus tard ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "sommeil",
   "croissance",
   "repos",
   "biologie",
   "avoir",
   "soeur"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_468",
  "question": "Est-ce qu'on peut arrêter d'être jaloux ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "emotion",
   "jalousie",
   "cerveau",
   "attention",
   "pouvoir",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_469",
  "question": "Pourquoi je déteste quand mon ami joue avec quelqu'un d'autre ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "jalousie",
   "emotion",
   "amitie",
   "exclusion",
   "detester",
   "ami"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_470",
  "question": "Est-ce qu'on peut partager l'amour de ses parents ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "amour",
   "famille",
   "emotion",
   "partage",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_471",
  "question": "Pourquoi on veut toujours faire mieux que les autres ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "competition",
   "comparaison",
   "apprentissage",
   "societe",
   "vouloir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_472",
  "question": "Est-ce que les adultes sont aussi jaloux ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "emotion",
   "jalousie",
   "adulte",
   "comparaison",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_473",
  "question": "Pourquoi j'ai envie de casser l'objet de mon copain ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "jalousie",
   "frustration",
   "possession",
   "emotion",
   "casser"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_jalousie_474",
  "question": "Est-ce que c'est possible d'avoir tout pareil ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "difference",
   "individu",
   "besoin",
   "propriete",
   "etre",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_475",
  "question": "Pourquoi ça m'énerve quand mon frère gagne ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "emotion",
   "competition",
   "frustration",
   "cerveau",
   "frere"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_476",
  "question": "Comment on fait pour être content pour quelqu'un d'autre ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "empathie",
   "felicitation",
   "partage",
   "amitie",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_477",
  "question": "Est-ce qu'on peut être jaloux d'un chien ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "jalousie",
   "emotion",
   "attention",
   "affection",
   "pouvoir",
   "chien"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_jalousie_478",
  "question": "Pourquoi je suis fâché quand tu ne grondes pas mon frère ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_jalousie",
  "keywords": [
   "injustice",
   "regle",
   "emotion",
   "equite",
   "etre",
   "frere"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_joie_479",
  "question": "Pourquoi on a envie de sauter quand on est content ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "joie",
   "energie",
   "mouvement",
   "cerveau",
   "avoir",
   "sauter"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_480",
  "question": "Est-ce que les rires peuvent s'entendre très loin ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "son",
   "vibration",
   "onde",
   "bruit",
   "pouvoir",
   "rire"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_481",
  "question": "Pourquoi on sourit sans s'en rendre compte ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "sourire",
   "cerveau",
   "muscle",
   "emotion",
   "rendre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_482",
  "question": "Est-ce qu'on peut mourir de rire ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "rire",
   "sante",
   "corps",
   "physiologie",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_483",
  "question": "Pourquoi le chocolat nous rend heureux ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "chocolat",
   "cerveau",
   "sucre",
   "plaisir",
   "rendre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_484",
  "question": "Est-ce que les animaux sont joyeux ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "comportement",
   "cerveau",
   "emotion",
   "bien-etre",
   "etre",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_485",
  "question": "Pourquoi on pleure de joie parfois ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "emotion",
   "larme",
   "cerveau",
   "reaction",
   "pleurer",
   "joie"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_486",
  "question": "Comment on fait pour garder sa bonne humeur ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "humeur",
   "emotion",
   "equilibre",
   "cerveau",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_487",
  "question": "Pourquoi faire des blagues fait du bien ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "rire",
   "cerveau",
   "endorphine",
   "bien-etre",
   "faire",
   "blague"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_488",
  "question": "Est-ce que la joie peut durer toute la journée ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "emotion",
   "joie",
   "cerveau",
   "changement",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_489",
  "question": "Pourquoi on chante quand on est de bonne humeur ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "joie",
   "cerveau",
   "musique",
   "emotion",
   "chanter",
   "humeur"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_490",
  "question": "Est-ce que les bébés rient dans leurs rêves ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "sommeil",
   "bebe",
   "reflexe",
   "cerveau"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_491",
  "question": "Pourquoi on se sent léger quand on rit ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "rire",
   "detente",
   "muscle",
   "cerveau",
   "endorphine",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_492",
  "question": "Comment on donne le sourire aux autres ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "sourire",
   "gentillesse",
   "interaction",
   "emotion",
   "donner"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_493",
  "question": "Pourquoi les fêtes nous rendent si contents ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "joie",
   "sociabilite",
   "cerveau",
   "dopamine",
   "rendre",
   "fete"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_494",
  "question": "Est-ce qu'on peut fabriquer de la joie ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "emotion",
   "joie",
   "cerveau",
   "reaction",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_495",
  "question": "Pourquoi on a hâte que demain arrive ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "anticipation",
   "cerveau",
   "impatience",
   "futur",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_496",
  "question": "Est-ce que le soleil aide à être heureux ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "soleil",
   "humeur",
   "cerveau",
   "biologie",
   "aider"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_joie_497",
  "question": "Pourquoi on fait des câlins quand on est content ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "calin",
   "emotion",
   "contact",
   "hormone",
   "social",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_joie_498",
  "question": "Est-ce qu'on peut être joyeux tout seul ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_joie",
  "keywords": [
   "joie",
   "cerveau",
   "emotion",
   "autonomie",
   "pouvoir",
   "joyeu"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_499",
  "question": "Pourquoi je dois prêter mon jouet préféré ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "amitie",
   "echange",
   "cooperation",
   "devoir",
   "jouet"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_500",
  "question": "Est-ce qu'on peut partager un gâteau en dix ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "division",
   "quantite",
   "fraction",
   "pouvoir",
   "gateau"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_501",
  "question": "Pourquoi mon copain ne me prête pas son vélo ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "propriete",
   "choix",
   "respect",
   "objet",
   "preter",
   "copain"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_502",
  "question": "Est-ce qu'on doit partager ses secrets ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "secret",
   "confidentialite",
   "vie privee",
   "securite",
   "devoir"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_partage_503",
  "question": "Pourquoi on se sent bien après avoir donné ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "cerveau",
   "emotion",
   "recompense",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_504",
  "question": "Comment on décide qui commence à jouer ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "hasard",
   "equite",
   "decision",
   "jeu",
   "decider"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_505",
  "question": "Pourquoi on doit prêter à des gens qu'on ne connaît pas ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "cooperation",
   "entraide",
   "societe",
   "devoir",
   "gen"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_506",
  "question": "Est-ce que les adultes prêtent leurs voitures ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "propriete",
   "responsabilite",
   "assurance",
   "securite",
   "preter",
   "adulte"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_507",
  "question": "Pourquoi on partage la même chambre ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "espace",
   "logement",
   "organisation",
   "partage",
   "partager",
   "chambre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_508",
  "question": "Comment on fait si on veut le même objet ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "tour de role",
   "cooperation",
   "negociation",
   "faire",
   "objet"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_509",
  "question": "Est-ce qu'on peut reprendre ce qu'on a donné ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "propriete",
   "don",
   "accord",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_510",
  "question": "Pourquoi on ne peut pas tout garder pour soi ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "societe",
   "cooperation",
   "groupe",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_511",
  "question": "Est-ce que le partage c'est toujours moitié-moitié ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "equite",
   "repartition",
   "besoin",
   "partager"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_512",
  "question": "Pourquoi on doit attendre son tour ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "regle",
   "organisation",
   "equite",
   "devoir",
   "tour"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_513",
  "question": "Comment on prête sans avoir peur de la casse ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "materiel",
   "fragilite",
   "responsabilite",
   "preter",
   "casse"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_514",
  "question": "Pourquoi on donne de l'argent aux pauvres ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "besoin",
   "solidarite",
   "economie",
   "donner",
   "argent"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_partage_515",
  "question": "Est-ce que partager rend plus ami ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "amitie",
   "cooperation",
   "relation",
   "partager"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_516",
  "question": "Pourquoi on échange des cartes à la récré ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "troc",
   "partage",
   "collection",
   "interaction",
   "avoir",
   "carte"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_517",
  "question": "Pourquoi on doit partager la place sur la banquette ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "espace",
   "banquette",
   "cohabitation",
   "devoir",
   "place"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_partage_518",
  "question": "Pourquoi on coupe la pomme en deux ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_partage",
  "keywords": [
   "partage",
   "division",
   "equite",
   "alimentation",
   "couper",
   "pomme"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_519",
  "question": "Pourquoi on a peur dans le noir ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "obscurite",
   "cerveau",
   "vue",
   "vigilance",
   "avoir",
   "noir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_520",
  "question": "Est-ce que les monstres existent sous le lit ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "imagination",
   "fiction",
   "realite",
   "sommeil",
   "exister",
   "monstre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_521",
  "question": "Pourquoi mon cœur bat vite quand j'ai peur ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "coeur",
   "peur",
   "adrenaline",
   "muscle",
   "corps"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_522",
  "question": "Est-ce que les papas ont peur de quelque chose ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "peur",
   "emotion",
   "cerveau",
   "reaction",
   "avoir",
   "papa"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_523",
  "question": "Pourquoi les ombres bougent sur le mur ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "lumiere",
   "ombre",
   "projection",
   "mouvement",
   "bouger"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_524",
  "question": "Pourquoi on a peur des araignées ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "peur",
   "araignee",
   "instinct",
   "defense",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_525",
  "question": "Est-ce que la peur nous protège ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "peur",
   "cerveau",
   "danger",
   "protection",
   "survie",
   "proteger"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_526",
  "question": "Comment on arrête d'avoir peur du vide ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "hauteur",
   "equilibre",
   "securite",
   "cerveau",
   "arreter",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_527",
  "question": "Pourquoi on a peur des bruits qu'on ne connaît pas ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "peur",
   "cerveau",
   "bruit",
   "protection",
   "survie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_528",
  "question": "Est-ce que les chiens sentent quand on a peur ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "chien",
   "peur",
   "odorat",
   "molecule",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_529",
  "question": "Pourquoi on ferme les yeux quand on a peur ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "peur",
   "reflexe",
   "cerveau",
   "vision",
   "fermer",
   "oeil"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_530",
  "question": "Est-ce que l'orage peut entrer dans la maison ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "orage",
   "meteo",
   "maison",
   "protection",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_531",
  "question": "Pourquoi on a peur d'être perdu au magasin ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "peur",
   "securite",
   "protection",
   "cerveau",
   "attachement",
   "avoir",
   "etre"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_peur_532",
  "question": "Comment on fait pour devenir courageux ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "courage",
   "peur",
   "action",
   "emotion",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_533",
  "question": "Pourquoi les films font peur alors que c'est faux ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "cerveau",
   "reaction",
   "fiction",
   "stimuli",
   "faire",
   "film"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_534",
  "question": "Est-ce que la peur peut s'envoler avec une veilleuse ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "peur",
   "lumiere",
   "securite",
   "cerveau",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_535",
  "question": "Pourquoi on a peur d'aller chez le docteur ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "peur",
   "docteur",
   "cerveau",
   "stress",
   "avoir",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_536",
  "question": "Est-ce que tout le monde a peur du loup ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "loup",
   "peur",
   "emotion",
   "nature",
   "avoir",
   "monde"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_537",
  "question": "Pourquoi on frissonne quand on a peur ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "peur",
   "frisson",
   "corps",
   "systeme",
   "nerveux",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_peur_598",
  "question": "Pourquoi on crie quand on a très peur ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_peur",
  "keywords": [
   "peur",
   "reflexe",
   "cerveau",
   "alerte",
   "crier"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_538",
  "question": "Pourquoi on n'a pas le droit de dire de gros mots ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "respect",
   "langage",
   "communication",
   "regle",
   "avoir",
   "droit"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_539",
  "question": "Est-ce que les parents ont aussi des règles ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "loi",
   "regle",
   "societe",
   "citoyen",
   "avoir",
   "parent"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_540",
  "question": "Pourquoi on doit s'arrêter au feu rouge ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "securite",
   "regle",
   "code de la route",
   "signalisation",
   "devoir"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_regles_541",
  "question": "Qui a inventé les règles de l'école ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "reglement",
   "ecole",
   "organisation",
   "societe",
   "avoir",
   "regle"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_542",
  "question": "Pourquoi on doit s'habiller pour sortir ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "protection",
   "temperature",
   "peau",
   "hygiene",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_543",
  "question": "Est-ce qu'on peut changer les règles du jeu ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "regle",
   "accord",
   "jeu",
   "consensu",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_544",
  "question": "Pourquoi on est puni quand on désobéit ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "regle",
   "consequence",
   "comportement",
   "securite",
   "etre"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_regles_545",
  "question": "Est-ce que les règles sont les mêmes partout ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "regle",
   "societe",
   "loi",
   "norme",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_546",
  "question": "Pourquoi on doit dire bonjour aux gens ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "politesse",
   "socialisation",
   "communication",
   "interaction",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_547",
  "question": "Pourquoi on ne peut pas manger de bonbons le matin ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "sucre",
   "nutrition",
   "sante",
   "energie",
   "pouvoir",
   "bonbon"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_548",
  "question": "Est-ce que la police surveille tout le monde ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "police",
   "loi",
   "securite",
   "regle"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_549",
  "question": "Pourquoi on doit demander l'autorisation ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "respect",
   "consentement",
   "regle",
   "propriete",
   "devoir",
   "autorisation"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_550",
  "question": "Est-ce qu'on peut vivre sans aucune règle ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "regle",
   "societe",
   "ordre",
   "securite",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_551",
  "question": "Pourquoi on doit ranger sa chambre ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "organisation",
   "espace",
   "hygiene",
   "efficacite",
   "devoir",
   "chambre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_552",
  "question": "Qui décide de l'heure du dodo ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "sommeil",
   "regle",
   "croissance",
   "parent",
   "decider",
   "heure"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_553",
  "question": "Pourquoi il faut chuchoter dans la bibliothèque ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "bibliotheque",
   "silence",
   "concentration",
   "respect",
   "lecture",
   "falloir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_554",
  "question": "Est-ce que les animaux suivent des règles ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "instinct",
   "groupe",
   "comportement",
   "survie",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_555",
  "question": "Pourquoi on doit s'excuser quand on bouscule quelqu'un ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "excuse",
   "respect",
   "interaction",
   "comportement",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_556",
  "question": "Est-ce qu'on peut tricher si personne ne voit ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "regle",
   "honnetete",
   "jeu",
   "equite",
   "pouvoir",
   "personne"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_regles_557",
  "question": "Pourquoi on met sa ceinture en voiture ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_regles",
  "keywords": [
   "securite",
   "voiture",
   "physique",
   "mouvement",
   "mettre",
   "ceinture"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_558",
  "question": "Pourquoi on pleure quand on a de la peine ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "larme",
   "tristesse",
   "cerveau",
   "emotion",
   "pleurer",
   "peine"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_559",
  "question": "Est-ce que la tristesse peut s'en aller toute seule ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "tristesse",
   "emotion",
   "temps",
   "cerveau",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_560",
  "question": "Pourquoi on est triste quand un ballon s'envole ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "tristesse",
   "perte",
   "emotion",
   "objet",
   "etre",
   "ballon"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_561",
  "question": "Est-ce que les papas pleurent aussi ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "emotion",
   "physiologie",
   "tristesse",
   "humain",
   "pleurer",
   "papa"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_562",
  "question": "Pourquoi on a une boule dans la gorge ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "emotion",
   "muscle",
   "gorge",
   "corps",
   "avoir",
   "boule"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_563",
  "question": "Est-ce que doudou peut nous consoler ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "reconfort",
   "emotion",
   "objet",
   "apaisement",
   "pouvoir",
   "doudou"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_564",
  "question": "Pourquoi on est triste quand il pleut ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "meteo",
   "humeur",
   "lumiere",
   "cerveau",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_565",
  "question": "Où vont les larmes quand elles coulent ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "larme",
   "evaporation",
   "glande",
   "eau",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_566",
  "question": "Pourquoi on ne veut voir personne quand on pleure ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "tristesse",
   "isolement",
   "emotion",
   "cerveau",
   "vouloir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_567",
  "question": "Est-ce qu'on peut être triste sans raison ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "tristesse",
   "emotion",
   "cerveau",
   "humeur",
   "pouvoir",
   "raison"
  ],
  "isSensitive": true
 },
 {
  "id": "emotions_societe_tristesse_568",
  "question": "Pourquoi on pleure en regardant des photos ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "emotion",
   "memoire",
   "souvenir",
   "cerveau",
   "larme",
   "pleurer",
   "photo"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_569",
  "question": "Comment on remonte le moral d'un ami ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "amitie",
   "soutien",
   "empathie",
   "presence",
   "moral"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_570",
  "question": "Pourquoi on est triste de quitter l'école ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "tristesse",
   "ecole",
   "ami",
   "changement",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_571",
  "question": "Est-ce que les animaux sont tristes quand on part ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "animal",
   "attachement",
   "separation",
   "stres",
   "comportement",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_572",
  "question": "Pourquoi on soupire quand on a de la peine ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "respiration",
   "emotion",
   "tension",
   "corps",
   "avoir",
   "peine"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_573",
  "question": "Est-ce que la musique peut rendre triste ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "musique",
   "emotion",
   "cerveau",
   "son",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_574",
  "question": "Pourquoi on veut un câlin quand on n'y arrive pas ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "emotion",
   "contact",
   "cerveau",
   "apaisement",
   "ocytocine",
   "vouloir",
   "calin"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_575",
  "question": "Est-ce qu'on pleure toujours de la même façon ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "larme",
   "emotion",
   "biologie",
   "visage",
   "pleurer",
   "facon"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_576",
  "question": "Pourquoi on se sent fatigué après avoir pleuré ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "energie",
   "pleur",
   "fatigue",
   "corps",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "emotions_societe_tristesse_577",
  "question": "Est-ce que le sourire peut revenir vite ?",
  "category": "emotions_societe",
  "subTheme": "emotions_societe_tristesse",
  "keywords": [
   "emotion",
   "sourire",
   "cerveau",
   "humeur",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_599",
  "question": "Comment les astronautes font pipi dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "apesanteur",
   "aspiration",
   "astronaute",
   "fluide",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_600",
  "question": "Pourquoi les astronautes flottent dans la station spatiale ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "impesanteur",
   "gravite",
   "orbite",
   "station",
   "spatiale",
   "flotter",
   "astronaute"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_601",
  "question": "Comment les astronautes mangent sans que la nourriture s'envole ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "impesanteur",
   "astronaute",
   "nourriture",
   "gravite",
   "manger"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_602",
  "question": "Est-ce que les astronautes peuvent pleurer dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "apesanteur",
   "astronaute",
   "larme",
   "liquide",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_603",
  "question": "Pourquoi la combinaison des astronautes est blanche ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "astronaute",
   "combinaison",
   "lumiere",
   "temperature",
   "soleil",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_604",
  "question": "Comment les astronautes dorment dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "impesanteur",
   "astronaute",
   "sommeil",
   "gravite",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_605",
  "question": "Comment les astronautes respirent dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "oxygene",
   "espace",
   "astronaute",
   "combinaison",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_606",
  "question": "Est-ce que les astronautes voient notre maison depuis l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "terre",
   "astronaute",
   "distance",
   "espace",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_607",
  "question": "Comment les astronautes se lavent dans la station spatiale ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "apesanteur",
   "hygiene",
   "lingette",
   "eau",
   "laver",
   "astronaute"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_608",
  "question": "Pourquoi le casque des astronautes ressemble à un bocal ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "astronaute",
   "casque",
   "pression",
   "espace",
   "ressembler"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_609",
  "question": "Est-ce qu'il y a internet dans la station spatiale ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "satellite",
   "internet",
   "station",
   "spatiale",
   "onde",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_610",
  "question": "Pourquoi les astronautes marchent au ralenti sur la Lune ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "gravite",
   "lune",
   "astronaute",
   "poids",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_611",
  "question": "Est-ce qu'un astronaute peut tomber dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "espace",
   "astronaute",
   "gravite",
   "orbite",
   "impesanteur",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_612",
  "question": "Comment on devient astronaute ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "astronaute",
   "science",
   "entrainement",
   "espace",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_613",
  "question": "Est-ce que les astronautes grandissent dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "astronaute",
   "gravite",
   "colonne",
   "vertebrale",
   "espace",
   "grandir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_614",
  "question": "Comment on soigne un astronaute malade dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "medecine",
   "astronaute",
   "sante",
   "telemedecine",
   "soigner"
  ],
  "isSensitive": true
 },
 {
  "id": "espace_astronautes_615",
  "question": "Est-ce que les astronautes entendent des bruits dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "son",
   "vide",
   "vibration",
   "onde",
   "entendre",
   "astronaute"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_616",
  "question": "Pourquoi les astronautes font du sport dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "gravite",
   "muscle",
   "os",
   "exercice",
   "sante",
   "faire",
   "astronaute"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_617",
  "question": "Est-ce que les astronautes ont froid dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "astronaute",
   "combinaison",
   "temperature",
   "isolation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_astronautes_618",
  "question": "Comment les astronautes font pour rentrer sur Terre ?",
  "category": "espace",
  "subTheme": "espace_astronautes",
  "keywords": [
   "vaisseau",
   "atterrissage",
   "parachute",
   "atmosphere",
   "faire",
   "astronaute"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_619",
  "question": "Pourquoi les étoiles brillent la nuit ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "lumiere",
   "energie",
   "espace",
   "briller"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_620",
  "question": "Où vont les étoiles pendant la journée ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "soleil",
   "lumiere",
   "atmosphere",
   "etoile",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_621",
  "question": "Est-ce que les étoiles peuvent tomber ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "gravite",
   "espace",
   "galaxie",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_622",
  "question": "Pourquoi les étoiles ne se ressemblent pas toutes ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "temperature",
   "couleur",
   "masse",
   "ressembler"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_623",
  "question": "Est-ce qu'on peut aller sur une étoile ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "chaleur",
   "gaz",
   "espace",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_624",
  "question": "Pourquoi les étoiles clignotent ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "atmosphere",
   "lumiere",
   "refraction",
   "clignoter"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_625",
  "question": "Est-ce qu'on peut compter toutes les étoiles ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "univers",
   "galaxie",
   "nombre",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_626",
  "question": "Est-ce que les étoiles ont toutes la même taille ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "taille",
   "masse",
   "gaz",
   "univers",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_627",
  "question": "Pourquoi certaines étoiles sont bleues ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "temperature",
   "lumiere",
   "energie",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_628",
  "question": "Est-ce que les étoiles sont chaudes ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "chaleur",
   "energie",
   "fusion",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_629",
  "question": "Comment se fabrique une étoile ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "gravite",
   "gaz",
   "energie",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_630",
  "question": "Est-ce que les étoiles vivent pour toujours ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "energie",
   "vivre",
   "vie",
   "univers"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_631",
  "question": "Pourquoi les étoiles forment des dessins dans le ciel ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "constellation",
   "perspective",
   "astronomie",
   "former"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_632",
  "question": "Est-ce que les étoiles font du bruit ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "son",
   "vide",
   "onde",
   "espace",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_633",
  "question": "Pourquoi on voit mieux les étoiles à la campagne ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "lumiere",
   "ville",
   "campagne",
   "pollution",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_634",
  "question": "Est-ce que le Soleil est une étoile ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "soleil",
   "etoile",
   "lumiere",
   "energie",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_635",
  "question": "Comment les étoiles tiennent dans le ciel ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "gravite",
   "espace",
   "univers",
   "tenir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_636",
  "question": "Est-ce que les étoiles bougent pendant la nuit ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "rotation",
   "terre",
   "astronomie",
   "mouvement",
   "bouger",
   "etoile"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_637",
  "question": "Pourquoi on dessine les étoiles avec cinq pointes ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "etoile",
   "lumiere",
   "atmosphere",
   "dessin",
   "dessiner"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_etoiles_638",
  "question": "Est-ce qu'il y a des planètes autour des autres étoiles ?",
  "category": "espace",
  "subTheme": "espace_etoiles",
  "keywords": [
   "exoplanete",
   "etoile",
   "orbite",
   "gravite",
   "avoir",
   "planete"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_639",
  "question": "Pourquoi les fusées font autant de feu ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "moteur",
   "combustion",
   "propulsion",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_640",
  "question": "Comment la fusée vole sans ailes ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "poussee",
   "reaction",
   "moteur",
   "voler"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_641",
  "question": "Pourquoi on compte à l'envers avant le départ d'une fusée ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "decollage",
   "synchronisation",
   "chronologie",
   "compter"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_642",
  "question": "Est-ce qu'une fusée peut s'arrêter en route ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "espace",
   "inertie",
   "mouvement",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_643",
  "question": "Pourquoi la fusée perd des bouts en montant ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "poids",
   "carburant",
   "etageage"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_644",
  "question": "Comment la fusée traverse les nuages sans casser ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "materiau",
   "aerodynamisme",
   "pression",
   "traverser"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_645",
  "question": "Est-ce qu'il y a un volant pour conduire la fusée ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "trajectoire",
   "navigation",
   "ordinateur",
   "avoir",
   "volant"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_646",
  "question": "Pourquoi les fusées vont si vite ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "poussee",
   "moteur",
   "vitesse",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_647",
  "question": "Comment on met l'essence dans la fusée ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "carburant",
   "reservoir",
   "poussee",
   "tuyau",
   "mettre",
   "essence"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_648",
  "question": "Où retombent les morceaux de la fusée ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "ocean",
   "atmosphere",
   "debri",
   "morceau"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_649",
  "question": "Est-ce qu'une fusée peut aller sur le Soleil ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "soleil",
   "fusee",
   "chaleur",
   "etoile",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_650",
  "question": "Pourquoi on lance les fusées près de la mer ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "securite",
   "decollage",
   "ocean"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_651",
  "question": "Comment la fusée freine dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "moteur",
   "poussee",
   "vitesse",
   "freiner"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_652",
  "question": "Est-ce qu'une fusée fait du bruit dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "son",
   "espace",
   "vide",
   "vibration",
   "propagation",
   "faire",
   "bruit"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_653",
  "question": "Pourquoi les fusées sont très grandes ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "carburant",
   "gravite",
   "espace",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_654",
  "question": "Est-ce qu'on peut prendre une fusée comme un avion ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "avion",
   "espace",
   "gravite",
   "propulsion",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_655",
  "question": "Comment la fusée fait pour ne pas brûler en redescendant ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "bouclier thermique",
   "friction",
   "chaleur",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_656",
  "question": "Est-ce qu'une fusée pollue l'air ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "combustion",
   "pollution",
   "atmosphere",
   "polluer",
   "air"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_657",
  "question": "À quoi ça sert d'envoyer une fusée dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "satellite",
   "orbite",
   "astronomie",
   "fusee",
   "telecommunication",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_fusees_658",
  "question": "Est-ce que les fusées peuvent exploser ?",
  "category": "espace",
  "subTheme": "espace_fusees",
  "keywords": [
   "fusee",
   "explosion",
   "carburant",
   "technique",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_659",
  "question": "Pourquoi on dit qu'on habite dans la Voie Lactée ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "etoile",
   "voie lactee",
   "univers",
   "dire",
   "voie"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_660",
  "question": "Comment les étoiles tiennent ensemble dans une galaxie ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "etoile",
   "galaxie",
   "gravite",
   "orbite",
   "tenir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_661",
  "question": "Est-ce qu'on peut voir d'autres galaxies ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "etoile",
   "telescope",
   "univers",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_662",
  "question": "Pourquoi les galaxies tournent comme des tourbillons ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "gravite",
   "rotation",
   "etoile",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_663",
  "question": "Est-ce qu'il y a beaucoup de galaxies dans l'univers ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "univers",
   "galaxie",
   "etoile",
   "espace",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_664",
  "question": "Est-ce que les galaxies peuvent se cogner ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "collision",
   "gravite",
   "espace",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_665",
  "question": "Pourquoi le milieu de la galaxie brille très fort ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "etoile",
   "lumiere",
   "densite",
   "briller",
   "milieu"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_666",
  "question": "Est-ce qu'on peut sortir de notre galaxie ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "voie lactee",
   "espace",
   "distance",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_667",
  "question": "Comment on prend des photos de toute la galaxie ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "telescope",
   "espace",
   "lumiere",
   "galaxie",
   "image",
   "prendre",
   "photo"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_668",
  "question": "Est-ce que toutes les galaxies ont la même forme ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "etoile",
   "gravite",
   "forme",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_669",
  "question": "Pourquoi il y a du noir entre les galaxies ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "vide",
   "galaxie",
   "lumiere",
   "espace",
   "avoir",
   "noir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_670",
  "question": "C’est quoi un trou noir ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "gravité",
   "trou noir",
   "matière",
   "espace",
   "lumière"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_671",
  "question": "Où se cache la Terre dans la galaxie ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "terre",
   "voie lactee",
   "galaxie",
   "systeme solaire",
   "cacher"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_672",
  "question": "Est-ce qu'il y a des gens dans les autres galaxies ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "vie",
   "espace",
   "distance",
   "avoir",
   "gen"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_673",
  "question": "Comment on sait où commence une autre galaxie ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "etoile",
   "gravite",
   "espace",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_674",
  "question": "Est-ce que les galaxies meurent un jour ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "etoile",
   "gaz",
   "vie",
   "mourir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_675",
  "question": "Pourquoi on ne sent pas notre galaxie tourner ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "mouvement",
   "vitesse",
   "inertie",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_676",
  "question": "Comment on a découvert qu'on est dans une galaxie ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "voie lactee",
   "etoile",
   "telescope",
   "galaxie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_677",
  "question": "Comment on a trouvé les autres galaxies ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "telescope",
   "etoile",
   "galaxie",
   "astronomie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_galaxies_678",
  "question": "Est-ce que notre galaxie grandit ?",
  "category": "espace",
  "subTheme": "espace_galaxies",
  "keywords": [
   "galaxie",
   "gravite",
   "etoile",
   "accretion",
   "grandir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_679",
  "question": "Pourquoi on ne s'envole pas dans le ciel ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "terre",
   "attraction",
   "masse",
   "ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_680",
  "question": "Comment la Terre nous retient par les pieds ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "terre",
   "masse",
   "force"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_681",
  "question": "Pourquoi la pomme tombe de l'arbre ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "terre",
   "masse",
   "attraction",
   "tomber",
   "pomme"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_682",
  "question": "Est-ce que la gravité marche sous l'eau ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "eau",
   "poussee",
   "force",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_683",
  "question": "Pourquoi on est plus léger sur la Lune ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "lune",
   "gravite",
   "masse",
   "attraction",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_684",
  "question": "Comment les oiseaux volent si la gravité tire en bas ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "portance",
   "aile",
   "air",
   "force",
   "voler",
   "oiseau"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_685",
  "question": "Est-ce qu'on peut couper la gravité ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "force",
   "attraction",
   "masse",
   "physique",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_686",
  "question": "Pourquoi la Lune ne tombe pas sur nous ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "lune",
   "terre",
   "vitesse",
   "orbite",
   "gravite",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_687",
  "question": "Est-ce que la gravité est un aimant ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "masse",
   "aimant",
   "force",
   "attraction",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_688",
  "question": "Pourquoi les gens en bas de la Terre ne tombent pas ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "terre",
   "attraction",
   "masse",
   "tomber",
   "gen"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_689",
  "question": "Comment les avions font pour ne pas tomber ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "avion",
   "aile",
   "air",
   "portance",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_690",
  "question": "Est-ce que la gravité change si on saute de haut ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "terre",
   "attraction",
   "poids",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_691",
  "question": "Pourquoi on a du mal à porter des choses lourdes ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "masse",
   "poids",
   "force",
   "avoir",
   "chose"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_692",
  "question": "Comment les arbres poussent vers le haut ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "croissance",
   "lumiere",
   "photosynthese",
   "phototropisme",
   "arbre",
   "pousser"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_693",
  "question": "Pourquoi les ballons à l'hélium montent tout seuls ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "helium",
   "gaz",
   "air",
   "densite",
   "poussee",
   "ballon",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_694",
  "question": "Est-ce qu'il y a de la gravité dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "attraction",
   "masse",
   "espace",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_695",
  "question": "Pourquoi on redescend quand on saute sur un trampoline ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "attraction",
   "terre",
   "force",
   "trampoline",
   "sauter"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_696",
  "question": "Pourquoi l'eau des océans ne s'échappe pas ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "terre",
   "attraction",
   "masse",
   "eau",
   "ocean"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_697",
  "question": "Est-ce que les petites planètes ont moins de gravité ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "planete",
   "masse",
   "attraction",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_gravite_698",
  "question": "Est-ce qu'on flotte si on va très très haut dans le ciel ?",
  "category": "espace",
  "subTheme": "espace_gravite",
  "keywords": [
   "gravite",
   "apesanteur",
   "espace",
   "orbite",
   "flotter",
   "ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_699",
  "question": "Pourquoi le Soleil part se cacher le soir ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "terre",
   "soleil",
   "rotation",
   "lumiere",
   "partir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_700",
  "question": "Où va la lumière pendant la nuit ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "terre",
   "soleil",
   "rotation",
   "ombre",
   "aller",
   "lumiere"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_701",
  "question": "Comment la Terre tourne sans qu'on le sente ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "terre",
   "rotation",
   "inertie",
   "mouvement",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_702",
  "question": "Pourquoi il fait noir la nuit ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "terre",
   "soleil",
   "rotation",
   "obscurite",
   "faire",
   "nuit"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_703",
  "question": "Est-ce qu'il fait nuit partout en même temps ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "terre",
   "soleil",
   "rotation",
   "lumiere",
   "faire",
   "nuit"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_704",
  "question": "Pourquoi le ciel change de couleur avant la nuit ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "soleil",
   "atmosphere",
   "lumiere",
   "horizon",
   "changer",
   "ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_705",
  "question": "Est-ce que le Soleil s'éteint pour dormir ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "soleil",
   "terre",
   "rotation",
   "lumiere",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_706",
  "question": "Pourquoi les jours font toujours la même durée ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "terre",
   "rotation",
   "duree",
   "cycle",
   "faire",
   "jour"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_707",
  "question": "Pourquoi on voit parfois la Lune l'après-midi ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "lune",
   "terre",
   "orbite",
   "lumiere",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_708",
  "question": "Est-ce qu'on pourrait vivre si c'était toujours la nuit ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "soleil",
   "photosynthese",
   "temperature",
   "survie",
   "pouvoir",
   "nuit"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_709",
  "question": "Pourquoi les ombres s'allongent le soir ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "ombre",
   "soleil",
   "rotation",
   "lumiere"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_710",
  "question": "Est-ce que la nuit est l'ombre de la Terre ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "terre",
   "soleil",
   "ombre",
   "rotation",
   "obscurite",
   "etre",
   "nuit"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_711",
  "question": "Pourquoi le Soleil ne réchauffe pas la nuit ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "terre",
   "soleil",
   "rotation",
   "ombre",
   "rechauffer"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_712",
  "question": "Comment le Soleil sait qu'il doit se lever ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "terre",
   "rotation",
   "soleil",
   "lumiere",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_713",
  "question": "Pourquoi il fait plus froid la nuit ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "soleil",
   "chaleur",
   "rayonnement",
   "terre",
   "faire",
   "nuit"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_714",
  "question": "Est-ce que les nuages font la nuit quand ils cachent le Soleil ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "soleil",
   "ombre",
   "rotation",
   "terre",
   "lumiere",
   "faire",
   "nuage"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_715",
  "question": "Comment on sait qu'il va faire nuit ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "terre",
   "soleil",
   "rotation",
   "obscurite",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_716",
  "question": "Comment on fait la différence entre le matin et le soir ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "soleil",
   "rotation",
   "terre",
   "lumiere",
   "faire",
   "difference"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_717",
  "question": "Est-ce qu'il fait toujours nuit dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "soleil",
   "lumiere",
   "etoile",
   "espace",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_jour_nuit_718",
  "question": "Pourquoi on ne voit pas les étoiles le jour ?",
  "category": "espace",
  "subTheme": "espace_jour_nuit",
  "keywords": [
   "soleil",
   "lumiere",
   "atmosphere",
   "etoile",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_719",
  "question": "Pourquoi les étoiles filantes vont si vite ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteore",
   "vitesse",
   "atmosphere",
   "friction",
   "aller",
   "etoile"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_720",
  "question": "Est-ce qu'une météorite peut tomber sur ma maison ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteorite",
   "atmosphere",
   "espace",
   "impact",
   "pouvoir",
   "maison"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_721",
  "question": "D'où viennent les cailloux de l'espace ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "asteroide",
   "roche",
   "collision",
   "systeme solaire",
   "venir",
   "caillou"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_722",
  "question": "Pourquoi les météorites brûlent en tombant ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteorite",
   "atmosphere",
   "friction",
   "chaleur",
   "bruler"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_723",
  "question": "Est-ce qu'on peut attraper une étoile filante ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteore",
   "atmosphere",
   "poussiere",
   "friction",
   "pouvoir",
   "etoile"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_724",
  "question": "Pourquoi les météorites font des trous dans le sol ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteorite",
   "impact",
   "cratere",
   "vitesse",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_725",
  "question": "Est-ce qu'une météorite ça explose en tombant dans l'atmosphère ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteorite",
   "atmosphere",
   "frottement",
   "desintegration",
   "exploser"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_726",
  "question": "Est-ce qu'il y a du feu sur les météorites ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteorite",
   "frottement",
   "chaleur",
   "atmosphere",
   "avoir",
   "feu"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_727",
  "question": "Pourquoi on fait un vœu quand on voit une étoile filante ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteore",
   "ciel",
   "tradition",
   "atmosphere",
   "faire",
   "voeu"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_728",
  "question": "Est-ce qu'une météorite peut casser la Lune ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "lune",
   "meteorite",
   "cratere",
   "impact",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_729",
  "question": "Comment on sait qu'une météorite va tomber ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "astronomie",
   "telescope",
   "asteroide",
   "trajectoire",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_730",
  "question": "Pourquoi certaines météorites ne touchent jamais la Terre ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteorite",
   "atmosphere",
   "friction",
   "chaleur",
   "toucher",
   "terre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_731",
  "question": "Est-ce que les cailloux de l'espace sont chauds ou froids ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "asteroide",
   "temperature",
   "atmosphere",
   "espace",
   "etre",
   "caillou"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_732",
  "question": "Pourquoi certaines étoiles filantes ont une queue en glace ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "comete",
   "glace",
   "soleil",
   "espace",
   "avoir",
   "queue"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_733",
  "question": "Pourquoi les comètes ont une queue brillante ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "comete",
   "soleil",
   "glace",
   "gaz",
   "poussiere",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_734",
  "question": "Est-ce qu'un avion peut percuter une météorite ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "atmosphere",
   "meteorite",
   "altitude",
   "friction",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_735",
  "question": "Pourquoi il y a des pluies d'étoiles filantes l'été ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "poussiere",
   "atmosphere",
   "meteore",
   "comete",
   "avoir",
   "pluie"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_736",
  "question": "Est-ce qu'on peut garder un morceau de météorite ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteorite",
   "roche",
   "espace",
   "atmosphere",
   "pouvoir",
   "morceau"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_737",
  "question": "Pourquoi les astéroïdes ne tombent pas tous sur Terre ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "asteroide",
   "orbite",
   "gravite",
   "espace",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_meteores_738",
  "question": "Est-ce que les météorites font du bruit quand elles tombent ?",
  "category": "espace",
  "subTheme": "espace_meteores",
  "keywords": [
   "meteorite",
   "bruit",
   "air",
   "vitesse",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_739",
  "question": "Pourquoi Mars est toute rouge ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "mars",
   "rouille",
   "fer",
   "planete",
   "surface",
   "etre",
   "mar"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_740",
  "question": "Est-ce que Saturne peut perdre ses anneaux ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "saturne",
   "anneau",
   "gravite",
   "glace",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_741",
  "question": "Pourquoi on ne peut pas respirer sur les autres planètes ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "oxygene",
   "atmosphere",
   "planete",
   "survie",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_742",
  "question": "Est-ce qu'on peut marcher sur Jupiter ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "jupiter",
   "gaz",
   "planete",
   "pression",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_743",
  "question": "Est-ce que les autres planètes ont des océans ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "planete",
   "eau",
   "temperature",
   "espace",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_744",
  "question": "Pourquoi la Terre est la seule planète avec de la vie ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "terre",
   "vie",
   "eau",
   "atmosphere",
   "soleil",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_745",
  "question": "Est-ce qu'il fait très chaud sur Vénus ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "venus",
   "chaleur",
   "atmosphere",
   "planete",
   "serre",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_746",
  "question": "Pourquoi les planètes ne se rentrent pas dedans ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "gravite",
   "orbite",
   "planete",
   "soleil",
   "rentrer"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_747",
  "question": "Est-ce que toutes les planètes tournent autour du Soleil ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "soleil",
   "planete",
   "orbite",
   "gravitation",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_748",
  "question": "Pourquoi Pluton n'est plus une planète ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "pluton",
   "planete",
   "orbite",
   "gravite",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_749",
  "question": "Est-ce qu'une planète peut exploser ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "planete",
   "gravite",
   "stabilite",
   "espace",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_750",
  "question": "Pourquoi les planètes sont toutes rondes ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "gravite",
   "matiere",
   "sphere",
   "planete",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_751",
  "question": "Est-ce que les planètes tournent à la même vitesse ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "planete",
   "soleil",
   "vitesse",
   "orbite",
   "gravite",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_752",
  "question": "Pourquoi Uranus est couchée sur le côté ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "uranus",
   "collision",
   "rotation",
   "planete",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_753",
  "question": "Est-ce qu'il pleut sur les autres planètes ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "planete",
   "atmosphere",
   "precipitation",
   "meteo"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_754",
  "question": "Comment les anneaux de Saturne tiennent autour d'elle ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "saturne",
   "gravite",
   "orbite",
   "glace",
   "tenir",
   "anneau"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_755",
  "question": "Pourquoi il y a des tempêtes sur Jupiter ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "jupiter",
   "tempete",
   "atmosphere",
   "rotation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_756",
  "question": "Est-ce qu'on pourra vivre sur Mars un jour ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "mars",
   "atmosphere",
   "oxygene",
   "planete",
   "pouvoir",
   "jour"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_757",
  "question": "Comment on fait pour peser une planète ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "gravite",
   "masse",
   "orbite",
   "astronomie",
   "faire",
   "planete"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_planetes_758",
  "question": "Pourquoi Mercure a plein de trous comme la Lune ?",
  "category": "espace",
  "subTheme": "espace_planetes",
  "keywords": [
   "mercure",
   "cratere",
   "meteorite",
   "impact",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_759",
  "question": "Pourquoi il fait froid en hiver et chaud en été ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "terre",
   "soleil",
   "inclinaison",
   "saison",
   "rayonnement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_760",
  "question": "Comment les feuilles savent qu'elles doivent tomber en automne ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "saison",
   "arbre",
   "feuille",
   "lumiere",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_761",
  "question": "Pourquoi fêtent-ils Noël en plein été en Australie ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "saisons",
   "hémisphère",
   "Terre",
   "Soleil",
   "noel",
   "feter",
   "australie"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_762",
  "question": "Est-ce que la Terre est plus loin du Soleil en hiver ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "saison",
   "inclinaison",
   "soleil",
   "terre",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_763",
  "question": "Pourquoi les jours sont plus courts quand il fait froid ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "terre",
   "soleil",
   "inclinaison",
   "saison",
   "etre",
   "jour"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_764",
  "question": "Est-ce qu'il y a des saisons dans les autres pays ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "saison",
   "terre",
   "soleil",
   "hemisphere",
   "inclinaison",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_765",
  "question": "Pourquoi il fait chaud en Australie quand on est en hiver ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "terre",
   "soleil",
   "saison",
   "hemisphere",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_766",
  "question": "Comment le printemps fait pour réveiller la nature ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "printemps",
   "soleil",
   "terre",
   "croissance",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_767",
  "question": "Est-ce qu'il y a aussi des saisons (comme l'hiver ou le printemps) sur les autres planètes ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "inclinaison",
   "planète",
   "orbite",
   "climat",
   "saison"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_768",
  "question": "Est-ce que la Terre s'arrête de tourner pendant l'hiver ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "terre",
   "rotation",
   "saison",
   "axe",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_769",
  "question": "Est-ce que l'hiver tourne autour de la Terre ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "terre",
   "soleil",
   "inclinaison",
   "orbite",
   "saison",
   "tourner",
   "hiver"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_770",
  "question": "Est-ce qu'il y a des saisons sur les autres planètes ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "planete",
   "saison",
   "soleil",
   "inclinaison",
   "orbite",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_771",
  "question": "Comment on sait quand la saison change ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "terre",
   "soleil",
   "inclinaison",
   "orbite",
   "saison",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_772",
  "question": "Pourquoi il pleut beaucoup en automne ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "pluie",
   "automne",
   "nuage",
   "condensation"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_773",
  "question": "Est-ce que l'hiver pourrait durer toute l'année ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "terre",
   "soleil",
   "orbite",
   "inclinaison",
   "saison",
   "hiver",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_774",
  "question": "Pourquoi les saisons reviennent toujours ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "terre",
   "soleil",
   "orbite",
   "inclinaison",
   "saison"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_775",
  "question": "Pourquoi le vent souffle plus fort en automne ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "vent",
   "temperature",
   "air",
   "atmosphere",
   "automne",
   "souffler"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_776",
  "question": "Pourquoi l'herbe ne pousse plus en hiver ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "soleil",
   "froid",
   "croissance",
   "saison",
   "dormance",
   "pousser",
   "herbe"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_777",
  "question": "Est-ce qu'il y a un pays où c'est toujours l'été ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "soleil",
   "equateur",
   "chaleur",
   "rayon",
   "avoir",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_saisons_778",
  "question": "Pourquoi on ne peut pas avoir deux fois le printemps ?",
  "category": "espace",
  "subTheme": "espace_saisons",
  "keywords": [
   "saison",
   "terre",
   "soleil",
   "orbite",
   "pouvoir",
   "printemps"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_779",
  "question": "Comment le Soleil fait pour brûler sans bois ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "soleil",
   "energie",
   "fusion",
   "hydrogene",
   "atome",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_780",
  "question": "Pourquoi la Lune change de forme tout le temps ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "lune",
   "soleil",
   "terre",
   "phase",
   "orbite",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_781",
  "question": "Est-ce que le Soleil peut s'éteindre un jour ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "soleil",
   "energie",
   "etoile",
   "hydrogene",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_782",
  "question": "Pourquoi la Lune brille si elle n'a pas de feu ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "lune",
   "soleil",
   "reflet",
   "lumiere",
   "briller"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_783",
  "question": "Comment le Soleil fait pour nous chauffer d'aussi loin ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "soleil",
   "chaleur",
   "rayonnement",
   "energie",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_784",
  "question": "Est-ce qu'on peut aller sur le Soleil en vaisseau ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "soleil",
   "temperature",
   "espace",
   "vaisseau",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_785",
  "question": "Pourquoi la Lune a des taches grises ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "lune",
   "cratere",
   "basalte",
   "volcanisme",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_786",
  "question": "Est-ce que la Lune nous suit quand on roule en voiture ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "lune",
   "distance",
   "illusion",
   "espace",
   "rouler"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_787",
  "question": "Pourquoi on ne voit jamais l'autre côté de la Lune ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "lune",
   "terre",
   "rotation",
   "synchronisation",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_788",
  "question": "Comment le Soleil a été fabriqué ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "soleil",
   "gravite",
   "gaz",
   "etoile",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_789",
  "question": "Est-ce que la Lune tourne autour de nous ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "lune",
   "terre",
   "orbite",
   "gravite",
   "satellite",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_790",
  "question": "Pourquoi on a mal aux yeux quand on regarde le Soleil ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "soleil",
   "lumiere",
   "yeux",
   "retine",
   "rayonnement",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "espace_soleil_lune_791",
  "question": "Comment la Lune fait bouger la mer pour les marées ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "lune",
   "gravite",
   "maree",
   "ocean",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_792",
  "question": "Est-ce que le Soleil est plus gros que la Terre ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "soleil",
   "terre",
   "etoile",
   "taille",
   "espace",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_793",
  "question": "Pourquoi la Lune cache parfois le Soleil ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "lune",
   "soleil",
   "eclipse",
   "ombre",
   "cacher"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_794",
  "question": "Est-ce qu'il fait chaud ou froid sur la Lune ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "lune",
   "temperature",
   "atmosphere",
   "soleil",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_795",
  "question": "Pourquoi la Lune ne s'éloigne pas dans l'espace ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "gravite",
   "orbite",
   "terre",
   "lune"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_796",
  "question": "Est-ce que le Soleil bouge dans le ciel ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "terre",
   "soleil",
   "rotation",
   "mouvement",
   "bouger"
  ],
  "isSensitive": false
 },
 {
  "id": "espace_soleil_lune_797",
  "question": "Pourquoi le Soleil est jaune et parfois rouge ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "soleil",
   "lumiere",
   "atmosphere",
   "couleur",
   "etre"
  ],
  "isSensitive": true
 },
 {
  "id": "espace_soleil_lune_798",
  "question": "Est-ce qu'il y a du vent sur la Lune ?",
  "category": "espace",
  "subTheme": "espace_soleil_lune",
  "keywords": [
   "lune",
   "vent",
   "atmosphere",
   "gaz",
   "air",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_799",
  "question": "Pourquoi il y a du sable dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "sable",
   "roche",
   "erosion",
   "desert",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_800",
  "question": "Comment les animaux trouvent de l'eau dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "hydratation",
   "survie",
   "ecosysteme",
   "trouver",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_801",
  "question": "Est-ce qu'il pleut parfois dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "pluie",
   "climat",
   "meteo"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_802",
  "question": "Pourquoi il fait si chaud dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "soleil",
   "chaleur",
   "sable",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_803",
  "question": "Est-ce qu'il y a des déserts de neige ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "precipitation",
   "froid",
   "climat",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_804",
  "question": "Comment les cactus font pour vivre sans eau ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "cactus",
   "desert",
   "stockage",
   "eau",
   "survie",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_805",
  "question": "Où s'arrête le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "aridite",
   "pluie",
   "vegetation",
   "climat",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_806",
  "question": "Est-ce qu'il y a des gens qui habitent dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "habitation",
   "nomade",
   "climat",
   "avoir",
   "gen"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_807",
  "question": "Pourquoi la nuit il fait froid dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "sable",
   "chaleur",
   "temperature",
   "faire",
   "nuit"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_808",
  "question": "Comment on fait pour se déplacer dans le sable ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "sable",
   "pression",
   "chameau",
   "deplacement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_809",
  "question": "Est-ce qu'il y a des routes dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "sable",
   "route",
   "geographie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_810",
  "question": "Est-ce qu'il y a des rivières cachées dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "eau",
   "nappe",
   "riviere",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_811",
  "question": "Pourquoi les chameaux ont des bosses sur le dos ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "chameau",
   "desert",
   "graisse",
   "energie",
   "survie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_812",
  "question": "Est-ce qu'on peut planter des arbres dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "arbre",
   "eau",
   "racine",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_813",
  "question": "Où va l'eau quand il pleut dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "sable",
   "evaporation",
   "nappe phreatique",
   "aller",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_814",
  "question": "Est-ce qu'il y a des poissons sous le sable ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "poisson",
   "sable",
   "desert",
   "habitat",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_815",
  "question": "Pourquoi il y a des tempêtes de sable dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "vent",
   "sable",
   "desert",
   "erosion",
   "avoir",
   "tempete"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_816",
  "question": "Comment on construit des maisons dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "architecture",
   "terre",
   "inertie",
   "construire",
   "maison"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_817",
  "question": "Est-ce qu'on peut se perdre dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "orientation",
   "repere",
   "geographie",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_deserts_818",
  "question": "Pourquoi il n'y a presque pas d'herbe dans le désert ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_deserts",
  "keywords": [
   "desert",
   "pluie",
   "eau",
   "sable",
   "vegetation",
   "avoir",
   "herbe"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_819",
  "question": "Comment sont les écoles dans les autres pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "monde",
   "apprentissage",
   "education",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_820",
  "question": "Est-ce que tous les enfants vont à l'école ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "education",
   "monde",
   "droit",
   "aller",
   "enfant"
  ],
  "isSensitive": true
 },
 {
  "id": "geographie_cultures_ecoles_monde_821",
  "question": "Pourquoi certains enfants n'ont pas d'école ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "education",
   "ecole",
   "pauvrete",
   "geographie",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "geographie_cultures_ecoles_monde_822",
  "question": "Est-ce qu'on apprend partout les mêmes choses à l'école ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "monde",
   "apprentissage",
   "culture",
   "pays",
   "apprendre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_823",
  "question": "Comment on va à l'école quand on habite sur une île ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ile",
   "bateau",
   "transport",
   "ecole",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_824",
  "question": "Est-ce qu'il y a des écoles dans la forêt ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "foret",
   "education",
   "monde",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_825",
  "question": "Pourquoi il faut parfois un uniforme pour aller à l'école ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "uniforme",
   "ecole",
   "vetement",
   "identite",
   "falloir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_826",
  "question": "Est-ce que les enfants jouent aux mêmes jeux à la récré dans tous les pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "jeu",
   "recreation",
   "culture",
   "monde",
   "jouer",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_827",
  "question": "Comment sont les classes dans les pays où il fait très froid ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "froid",
   "chauffage",
   "isolation",
   "climat",
   "etre",
   "classe"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_828",
  "question": "Qu'est-ce que les enfants mangent à la cantine dans les autres pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "cantine",
   "gastronomie",
   "alimentation",
   "culture",
   "manger",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_829",
  "question": "Comment on fait l'école quand il y a la guerre ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "guerre",
   "securite",
   "education",
   "humanitaire",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "geographie_cultures_ecoles_monde_830",
  "question": "Est-ce qu'il y a des écoles sur des bateaux ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "bateau",
   "geographie",
   "education",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_831",
  "question": "Pourquoi les vacances ne sont pas en même temps partout ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "calendrier",
   "climat",
   "pays",
   "ecole",
   "etre",
   "vacance"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_832",
  "question": "Est-ce qu'il y a des maîtres et maîtresses dans toutes les écoles du monde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "enseignant",
   "apprentissage",
   "monde",
   "avoir",
   "maitre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_833",
  "question": "Comment les enfants écrivent s'il n'y a pas de papier à l'école ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "ecriture",
   "ardoise",
   "support",
   "avoir",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_834",
  "question": "Est-ce que les punitions sont pareilles dans les autres pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "regle",
   "culture",
   "discipline",
   "monde",
   "etre",
   "punition"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_835",
  "question": "Pourquoi des écoles sont dehors sans murs ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "climat",
   "apprentissage",
   "infrastructure",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_836",
  "question": "Est-ce qu'on apprend à chasser à l'école parfois ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "savoir",
   "culture",
   "tradition",
   "apprendre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_837",
  "question": "Comment les enfants font leurs devoirs s'il n'y a pas d'électricité ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "lumiere",
   "soleil",
   "etude",
   "devoir",
   "faire",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_ecoles_monde_838",
  "question": "Est-ce que les notes existent dans toutes les écoles ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_ecoles_monde",
  "keywords": [
   "ecole",
   "evaluation",
   "note",
   "apprentissage",
   "exister"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_839",
  "question": "Pourquoi on ne fête pas Noël de la même façon partout ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "culture",
   "tradition",
   "monde",
   "geographie",
   "noel"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_840",
  "question": "Comment les autres pays fêtent le Nouvel An ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "calendrier",
   "tradition",
   "terre",
   "temps",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_841",
  "question": "Est-ce qu'on mange des gâteaux d'anniversaire dans tous les pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "tradition",
   "fete",
   "culture",
   "anniversaire",
   "manger",
   "gateau"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_842",
  "question": "Pourquoi il y a des carnavals dans le monde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "carnaval",
   "fete",
   "tradition",
   "defile",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_843",
  "question": "Comment on fête Halloween dans les autres pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "tradition",
   "fete",
   "culture",
   "deguisement",
   "halloween"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_844",
  "question": "Est-ce qu'il y a des feux d'artifice pour toutes les fêtes du monde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "fete",
   "tradition",
   "feux d'artifice",
   "celebration",
   "avoir",
   "feu"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_845",
  "question": "Pourquoi on se déguise pour certaines fêtes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "tradition",
   "deguisement",
   "culture",
   "festivite"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_846",
  "question": "Est-ce qu'il y a des pays sans jours de fête ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "fete",
   "pays",
   "calendrier",
   "culture",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_847",
  "question": "Comment on fait la fête dehors dans les pays très froids ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "froid",
   "temperature",
   "vetement",
   "isolation",
   "faire",
   "fete"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_848",
  "question": "Pourquoi certaines fêtes durent plusieurs jours sans s'arrêter ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "tradition",
   "calendrier",
   "culture",
   "celebration",
   "durer",
   "fete"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_849",
  "question": "Est-ce qu'on s'offre des cadeaux dans tous les pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "culture",
   "tradition",
   "coutume",
   "pays",
   "cadeau"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_850",
  "question": "Pourquoi on jette des poudres de couleurs en Inde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "inde",
   "holi",
   "printemps",
   "couleur",
   "tradition",
   "jeter",
   "poudre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_851",
  "question": "Comment on danse pendant les fêtes en Afrique ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "danse",
   "rythme",
   "musique",
   "tradition",
   "fete"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_852",
  "question": "Est-ce qu'il y a des fêtes pour les animaux ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "animal",
   "celebration",
   "protection",
   "bien-etre",
   "avoir",
   "fete"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_853",
  "question": "Pourquoi on allume des bougies pour faire la fête ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "bougie",
   "fete",
   "lumiere",
   "tradition",
   "allumer"
  ],
  "isSensitive": true
 },
 {
  "id": "geographie_cultures_fetes_854",
  "question": "Est-ce que les parents ont les mêmes fêtes que les enfants ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "tradition",
   "culture",
   "famille",
   "celebration",
   "avoir",
   "parent"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_855",
  "question": "Comment on célèbre le début de l'été dans les autres pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "ete",
   "solstice",
   "soleil",
   "tradition",
   "debut"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_856",
  "question": "Pourquoi on mange des choses spéciales pour les fêtes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "tradition",
   "fete",
   "culture",
   "alimentation",
   "manger",
   "chose"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_857",
  "question": "Est-ce qu'il y a des fêtes qui font peur exprès ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "halloween",
   "deguisement",
   "tradition",
   "emotion",
   "avoir",
   "fete"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_fetes_858",
  "question": "Est-ce que tous les pays font la fête avec de la musique ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_fetes",
  "keywords": [
   "musique",
   "fete",
   "culture",
   "tradition",
   "faire",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_859",
  "question": "Pourquoi tout le monde ne parle pas français sur la Terre ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langage",
   "geographie",
   "communication",
   "culture",
   "parler",
   "monde"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_860",
  "question": "Comment font les bébés pour apprendre leur langue tout seuls ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langage",
   "cerveau",
   "ecoute",
   "apprentissage",
   "faire",
   "bebe"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_861",
  "question": "Est-ce qu'il y a des pays avec plusieurs langues mélangées ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langue",
   "pays",
   "communication",
   "multilinguisme",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_862",
  "question": "Est-ce qu'on peut compter toutes les langues du monde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langue",
   "linguistique",
   "recensement",
   "communication",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_863",
  "question": "Pourquoi on n'invente pas une seule langue pour tous les pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langue",
   "culture",
   "population",
   "communication",
   "inventer",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_864",
  "question": "Comment on parle avec quelqu'un si on ne connaît pas sa langue ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "communication",
   "geste",
   "langage",
   "non-verbal",
   "parler",
   "langue"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_865",
  "question": "Est-ce qu'on peut parler juste avec les mains ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langue des signe",
   "communication",
   "geste",
   "visuel",
   "pouvoir",
   "main"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_866",
  "question": "Pourquoi les lettres de l'alphabet sont différentes dans d'autres pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "alphabet",
   "ecriture",
   "langue",
   "culture",
   "etre",
   "lettre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_867",
  "question": "Est-ce que les animaux comprennent notre langue ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "animal",
   "communication",
   "son",
   "langage",
   "comprendre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_868",
  "question": "Est-ce qu'il y a des langues qu'on ne parle plus du tout ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langue",
   "transmission",
   "communication",
   "disparition",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_869",
  "question": "Pourquoi c'est difficile d'apprendre l'anglais ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langue",
   "phonetique",
   "apprentissage",
   "cerveau",
   "etre",
   "apprendre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_870",
  "question": "Comment on fait pour écrire de droite à gauche ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "ecriture",
   "sens",
   "langue",
   "convention",
   "faire",
   "droite"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_871",
  "question": "Est-ce que les mots ont la même longueur dans toutes les langues ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langue",
   "mot",
   "alphabet",
   "communication",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_872",
  "question": "Pourquoi les gens ont des accents différents quand ils parlent ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langue",
   "region",
   "son",
   "prononciation",
   "avoir",
   "gen"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_873",
  "question": "Comment on fait pour connaître plusieurs langues en même temps ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langage",
   "cerveau",
   "apprentissage",
   "memoire",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_874",
  "question": "Est-ce qu'on peut rêver dans une autre langue ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "cerveau",
   "langage",
   "reve",
   "sommeil",
   "pouvoir",
   "langue"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_875",
  "question": "Pourquoi on n'utilise pas des dessins à la place des mots ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "alphabet",
   "langage",
   "ecriture",
   "phonetique",
   "utiliser",
   "dessin"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_876",
  "question": "Comment on dit bonjour dans tous les pays du monde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langue",
   "communication",
   "pays",
   "salutation",
   "dire",
   "bonjour"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_877",
  "question": "Est-ce qu'il existe une langue secrète que personne ne comprend ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langage",
   "communication",
   "code",
   "information",
   "exister",
   "langue"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_langues_878",
  "question": "Pourquoi certains sons n'existent pas en français ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_langues",
  "keywords": [
   "langage",
   "phonetique",
   "articulation",
   "son",
   "exister"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_879",
  "question": "Comment la montagne s'est formée au tout début ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "montagne",
   "plaque",
   "terre",
   "relief",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_880",
  "question": "Pourquoi il y a de la neige tout en haut des montagnes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "montagne",
   "altitude",
   "temperature",
   "neige",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_881",
  "question": "Est-ce que la montagne grandit encore aujourd'hui ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "montagne",
   "terre",
   "plaque",
   "tectonique",
   "relief",
   "grandir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_882",
  "question": "Comment les animaux font pour respirer tout en haut des montagnes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "oxygene",
   "altitude",
   "adaptation",
   "respiration",
   "faire",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_883",
  "question": "Pourquoi l'eau coule depuis le haut des montagnes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "gravite",
   "pente",
   "altitude",
   "eau",
   "couler"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_884",
  "question": "Est-ce qu'il y a des volcans dans toutes les montagnes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "montagne",
   "volcan",
   "tectonique",
   "magma",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_885",
  "question": "Comment on construit des routes sur le bord de la montagne ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "route",
   "montagne",
   "construction",
   "ingenierie",
   "relief",
   "construire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_886",
  "question": "Pourquoi les arbres ne poussent pas tout en haut des montagnes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "montagne",
   "temperature",
   "altitude",
   "foret",
   "pousser",
   "arbre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_887",
  "question": "Est-ce que la montagne peut s'écrouler complètement ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "montagne",
   "erosion",
   "roche",
   "eboulement",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_888",
  "question": "Comment les nuages font pour s'accrocher aux montagnes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "nuage",
   "montagne",
   "humidite",
   "condensation",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_889",
  "question": "Où sont les plus grandes montagnes du monde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "himalaya",
   "asie",
   "montagne",
   "tectonique",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_890",
  "question": "Est-ce qu'il y a des montagnes cachées sous la mer ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "ocean",
   "relief",
   "tectonique",
   "montagne",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_891",
  "question": "Pourquoi il fait plus froid en haut de la montagne qu'en bas de la montagne ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "altitude",
   "temperature",
   "air",
   "atmosphere",
   "faire",
   "montagne"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_892",
  "question": "Comment les hommes vivent dans la montagne toute l'année ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "altitude",
   "climat",
   "adaptation",
   "habitat",
   "vivre",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_893",
  "question": "Est-ce que les pierres de la montagne tombent souvent ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "montagne",
   "erosion",
   "roche",
   "gravite",
   "tomber",
   "pierre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_894",
  "question": "Pourquoi certaines montagnes sont très pointues et d'autres rondes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "montagne",
   "erosion",
   "geologie",
   "sommet",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_895",
  "question": "Comment on fait pour creuser un tunnel dans la montagne ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "tunnel",
   "montagne",
   "foreuse",
   "roche",
   "construction",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_896",
  "question": "Est-ce qu'on peut faire le tour du monde juste par les montagnes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "montagne",
   "continent",
   "ocean",
   "geographie",
   "pouvoir",
   "tour"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_897",
  "question": "Pourquoi les oreilles se bouchent quand on monte dans la montagne ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "altitude",
   "pression",
   "tympan",
   "air",
   "monter",
   "oreille"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_montagnes_898",
  "question": "Comment on fait pour grimper une montagne toute droite ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_montagnes",
  "keywords": [
   "escalade",
   "montagne",
   "gravite",
   "equipement",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "geographie_cultures_monuments_899",
  "question": "Pourquoi on a construit la tour Eiffel à Paris ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "pari",
   "tour eiffel",
   "exposition universelle",
   "architecture",
   "fer",
   "avoir",
   "tour"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_900",
  "question": "Comment on a construit les pyramides sans utiliser de grosses machines ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "pyramide",
   "construction",
   "egypte",
   "rampe",
   "levier",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_901",
  "question": "Est-ce que les châteaux forts existent encore aujourd'hui ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "chateau",
   "pierre",
   "histoire",
   "monument",
   "exister"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_902",
  "question": "Pourquoi la statue de la Liberté est de couleur verte ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "cuivre",
   "oxydation",
   "statue",
   "couleur",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_903",
  "question": "Comment le mur de Chine peut être aussi long ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "muraille",
   "chine",
   "construction",
   "frontiere",
   "pouvoir",
   "mur"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_904",
  "question": "Est-ce qu'on habite encore dans les vieux monuments historiques ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "monument",
   "patrimoine",
   "conservation",
   "musee",
   "habiter"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_905",
  "question": "Pourquoi certains monuments sont cassés ou en ruine aujourd'hui ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "erosion",
   "monument",
   "degradation",
   "temps",
   "entretien",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_906",
  "question": "Comment on fait pour nettoyer les très grands monuments ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "nettoyage",
   "monument",
   "entretien",
   "technique",
   "faire",
   "tre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_907",
  "question": "Est-ce qu'il y a des monuments dans tous les pays du monde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "monument",
   "pays",
   "histoire",
   "architecture",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_908",
  "question": "Pourquoi on fait des statues en pierre des gens morts ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "statue",
   "memoire",
   "histoire",
   "monument",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_909",
  "question": "Comment les monuments font pour ne pas tomber avec le vent fort ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "fondation",
   "poids",
   "equilibre",
   "structure",
   "ancrage",
   "faire",
   "monument"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_910",
  "question": "Est-ce qu'on peut construire un nouveau monument aujourd'hui ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "architecture",
   "construction",
   "monument",
   "ingenierie",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_911",
  "question": "Pourquoi on met des barrières autour de certains monuments ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "monument",
   "protection",
   "patrimoine",
   "conservation",
   "mettre",
   "barriere"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_912",
  "question": "Comment on choisit l'endroit pour construire un grand monument ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "architecture",
   "sol",
   "construction",
   "terrain",
   "choisir",
   "endroit"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_913",
  "question": "Est-ce qu'il y a des monuments cachés sous la terre ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "archeologie",
   "fouille",
   "strate",
   "vestige",
   "avoir",
   "monument"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_914",
  "question": "Pourquoi certains monuments sont en pierre et d'autres en fer ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "materiau",
   "architecture",
   "pierre",
   "metal",
   "construction",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_915",
  "question": "Comment on faisait pour monter les grosses pierres des vieux monuments ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "construction",
   "monument",
   "physique",
   "antiquite",
   "faire",
   "pierre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_916",
  "question": "Est-ce que tous les monuments ont un toit pour se protéger ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "monument",
   "architecture",
   "toit",
   "construction",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_917",
  "question": "Pourquoi les gens veulent toujours prendre les monuments en photo ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "photographie",
   "monument",
   "souvenir",
   "memoire",
   "vouloir",
   "gen"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_monuments_918",
  "question": "Comment on sait qui a construit les monuments très anciens ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_monuments",
  "keywords": [
   "archeologie",
   "vestige",
   "datation",
   "histoire",
   "savoir",
   "monument"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_919",
  "question": "Pourquoi on ne mange pas la même chose dans tous les pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "climat",
   "agriculture",
   "geographie",
   "region",
   "manger",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_920",
  "question": "Comment on fait pour manger avec des baguettes sans faire tomber ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "baguette",
   "levier",
   "prehension",
   "stabilite",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_921",
  "question": "Est-ce que tous les enfants du monde aiment manger des frites ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "culture",
   "alimentation",
   "gout",
   "tradition",
   "aimer",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_922",
  "question": "Pourquoi en Asie les gens mangent beaucoup de riz ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "riz",
   "asie",
   "agriculture",
   "climat",
   "cereale",
   "manger",
   "gen"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_923",
  "question": "Comment on cuit à manger quand on vit dans la forêt ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "feu",
   "cuisson",
   "bois",
   "chaleur",
   "energie",
   "avoir",
   "foret"
  ],
  "isSensitive": true
 },
 {
  "id": "geographie_cultures_nourriture_924",
  "question": "Est-ce qu'il y a des pays où les gens mangent des insectes ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "insecte",
   "alimentation",
   "culture",
   "proteine",
   "entomophagie",
   "avoir",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_925",
  "question": "Pourquoi l'eau n'a pas le même goût dans tous les pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "eau",
   "minerai",
   "geologie",
   "sol",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_926",
  "question": "Comment on garde le lait frais s'il n'y a pas de frigo ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "conservation",
   "lait",
   "fermentation",
   "transformation",
   "garder"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_927",
  "question": "Est-ce qu'on trouve du pain partout dans le monde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "alimentation",
   "culture",
   "geographie",
   "cereale",
   "trouver",
   "pain"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_928",
  "question": "Pourquoi la nourriture pique très fort dans certains pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "piment",
   "capsaicine",
   "gout",
   "recepteur",
   "piquer",
   "nourriture"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_929",
  "question": "Comment on fait pour avoir des bananes chez nous en hiver ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "banane",
   "climat",
   "transport",
   "importation",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_930",
  "question": "Est-ce qu'on mange trois repas par jour partout dans le monde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "culture",
   "tradition",
   "repas",
   "geographie",
   "manger"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_931",
  "question": "Pourquoi nous on mange de la viande et certaines personnes non ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "alimentation",
   "vegetarien",
   "omnivore",
   "culture",
   "choix",
   "manger",
   "viande"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_932",
  "question": "Comment on fait cuire les vraies pizzas en Italie ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "pizza",
   "four",
   "chaleur",
   "italie",
   "cuisson",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "geographie_cultures_nourriture_933",
  "question": "Est-ce qu'on mange des aliments crus dans d'autres pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "alimentation",
   "culture",
   "nutrition",
   "cuisine",
   "manger",
   "aliment"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_934",
  "question": "Pourquoi on ne cultive pas les mêmes légumes partout ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "climat",
   "agriculture",
   "environnement",
   "botanique",
   "legume"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_935",
  "question": "Comment on fabrique du fromage dans les autres pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "lait",
   "coagulation",
   "fabrication",
   "aliment",
   "fabriquer",
   "fromage"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_936",
  "question": "Est-ce que le sucre est fabriqué de la même façon partout ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "sucre",
   "canne",
   "betterave",
   "agriculture",
   "transformation",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_937",
  "question": "Pourquoi on ne boit pas tous du thé le matin ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "culture",
   "tradition",
   "agriculture",
   "habitude",
   "boire",
   "the"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_nourriture_938",
  "question": "Comment on mange avec les doigts sans se salir les vêtements ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_nourriture",
  "keywords": [
   "doigt",
   "vetement",
   "manger",
   "alimentation",
   "hygiene",
   "aliment"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_939",
  "question": "Pourquoi l'eau de la mer est salée quand on la goûte ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "sel",
   "ocean",
   "minerai",
   "evaporation",
   "etre",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_940",
  "question": "Comment se forment les grandes vagues dans l'océan ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "ocean",
   "vent",
   "energie",
   "friction",
   "former",
   "vague"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_941",
  "question": "Est-ce que l'océan a un fond ou ça ne s'arrête jamais ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "ocean",
   "fond marin",
   "croute terrestre",
   "profondeur",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_942",
  "question": "Pourquoi la mer est bleue et pas d'une autre couleur ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "lumiere",
   "ocean",
   "spectre",
   "absorption",
   "etre",
   "mer"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_943",
  "question": "Où va l'eau quand c'est la marée basse sur la plage ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "maree",
   "ocean",
   "lune",
   "gravite",
   "aller",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_944",
  "question": "Est-ce qu'il y a des villes entières sous l'océan ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "ocean",
   "humain",
   "respiration",
   "pression",
   "avoir",
   "ville"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_945",
  "question": "Pourquoi l'eau de la mer monte et descend tous les jours sur la plage ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "marée",
   "lune",
   "gravitation",
   "océan",
   "monter",
   "descendre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_946",
  "question": "Pourquoi l'océan ne déborde pas avec toute cette eau dedans ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "ocean",
   "gravite",
   "bassin",
   "terre",
   "deborder"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_947",
  "question": "Est-ce que tous les océans de la Terre se touchent ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "ocean",
   "eau",
   "terre",
   "continent",
   "toucher"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_948",
  "question": "Comment on sait ce qu'il y a tout au fond de l'océan ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "ocean",
   "sonar",
   "robot",
   "cartographie",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_949",
  "question": "Pourquoi il y a toujours du sable au bord de la mer ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "sable",
   "erosion",
   "roche",
   "vague",
   "rivage",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_950",
  "question": "Est-ce que l'eau de l'océan gèle quand il fait très froid ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "ocean",
   "glace",
   "sel",
   "temperature",
   "geler",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_951",
  "question": "Comment les gros bateaux lourds font pour ne pas couler ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "flottaison",
   "poussee",
   "bateau",
   "eau",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_952",
  "question": "Pourquoi il fait tout noir au fond de l'océan ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "ocean",
   "lumiere",
   "profondeur",
   "absorption",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_953",
  "question": "Est-ce qu'il y a des volcans au fond de l'océan ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "volcan",
   "ocean",
   "magma",
   "lave",
   "croute terrestre",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_954",
  "question": "Comment naissent les îles qui sont toutes seules au milieu de l'océan ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "volcan",
   "magma",
   "ocean",
   "geologie",
   "etre",
   "ile"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_955",
  "question": "Pourquoi les coquillages font du bruit quand on écoute dedans ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "coquillage",
   "son",
   "resonance",
   "vibration",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_956",
  "question": "Est-ce qu'on peut vider un océan complètement un jour ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "ocean",
   "eau",
   "cycle",
   "volume",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_957",
  "question": "Comment les courants font avancer l'eau sous la mer ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "courant",
   "vent",
   "temperature",
   "densite",
   "ocean",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_oceans_958",
  "question": "Pourquoi la mer est plus chaude à certains endroits qu'à d'autres ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_oceans",
  "keywords": [
   "soleil",
   "temperature",
   "ocean",
   "equateur",
   "etre",
   "mer"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_959",
  "question": "Comment on a tracé les lignes pour séparer les pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "frontiere",
   "territoire",
   "geographie",
   "loi",
   "avoir",
   "ligne"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_960",
  "question": "Pourquoi certains pays sont très grands et d'autres sont tout petits ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "frontiere",
   "geographie",
   "territoire",
   "carte",
   "superficie",
   "etre",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_961",
  "question": "Est-ce que la terre appartient à tout le monde au fond ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "terre",
   "pays",
   "frontiere",
   "territoire",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_962",
  "question": "Comment on décide du nom d'un pays quand il est créé ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "pays",
   "nom",
   "gouvernement",
   "territoire",
   "decider"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_963",
  "question": "Pourquoi il y a des présidents et des rois dans le monde ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "gouvernement",
   "pays",
   "democratie",
   "monarchie",
   "avoir",
   "president"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_964",
  "question": "Est-ce qu'on peut créer un nouveau pays aujourd'hui si on veut ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "pays",
   "territoire",
   "souverainete",
   "frontiere",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_965",
  "question": "Comment les gens savent de quel pays ils viennent exactement ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "naissance",
   "pays",
   "papier",
   "etat civil",
   "savoir",
   "gen"
  ],
  "isSensitive": true
 },
 {
  "id": "geographie_cultures_pays_966",
  "question": "Pourquoi les drapeaux ont tous des couleurs et des dessins différents ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "drapeau",
   "pays",
   "embleme",
   "identification",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_967",
  "question": "Est-ce qu'il y a des pays où il n'y a pas de président ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "monarchie",
   "roi",
   "reine",
   "gouvernement",
   "avoir",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_968",
  "question": "Comment on fait si on veut changer de pays pour toujours ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "demenagement",
   "pays",
   "immigration",
   "loi",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "geographie_cultures_pays_969",
  "question": "Comment a-t-on décidé où se trouvaient les frontières invisibles entre les pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "frontière",
   "territoire",
   "carte",
   "souveraineté",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_970",
  "question": "Est-ce que tous les pays du monde ont une capitale ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "pays",
   "capitale",
   "gouvernement",
   "administration",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_971",
  "question": "Comment on sait où s'arrête un pays quand on est dans la mer ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "frontiere",
   "mer",
   "territoire",
   "loi",
   "savoir",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_972",
  "question": "Pourquoi les pays n'utilisent pas le même argent pour payer ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "monnaie",
   "pays",
   "economie",
   "banque",
   "utiliser"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_973",
  "question": "Est-ce qu'il y a des pays où personne n'habite du tout ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "antarctique",
   "climat",
   "geographie",
   "population",
   "avoir",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_974",
  "question": "Comment on fait pour avoir des lois différentes dans chaque pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "loi",
   "pays",
   "gouvernement",
   "frontiere",
   "souverainete",
   "faire",
   "lois"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_975",
  "question": "Pourquoi certains pays sont riches et d'autres n'ont pas beaucoup d'argent ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "economie",
   "ressource",
   "commerce",
   "industrie",
   "etre",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_976",
  "question": "Est-ce qu'un pays peut changer de forme sur la carte ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "frontiere",
   "territoire",
   "geopolitique",
   "carte",
   "pouvoir",
   "forme"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_977",
  "question": "Comment on fait pour compter tous les habitants d'un seul pays ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "recensement",
   "population",
   "habitant",
   "statistique",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_pays_978",
  "question": "Pourquoi on ne peut pas aller partout juste comme ça, sans passeport ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_pays",
  "keywords": [
   "passeport",
   "frontiere",
   "identite",
   "pays",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_979",
  "question": "Pourquoi on a commencé à construire les villes au tout début ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "sedentarisation",
   "agriculture",
   "communaute",
   "commerce",
   "avoir",
   "ville"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_980",
  "question": "Comment on décide où mettre les rues quand on construit une ville ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "urbanisme",
   "ville",
   "plan",
   "circulation",
   "decider",
   "rue"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_981",
  "question": "Est-ce qu'il y a des animaux sauvages qui vivent en ville ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "faune",
   "ville",
   "adaptation",
   "environnement",
   "survie",
   "avoir",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_982",
  "question": "Pourquoi il y a plus de monde en ville qu'à la campagne ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "ville",
   "population",
   "urbanisation",
   "densite",
   "avoir",
   "monde"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_983",
  "question": "Comment l'eau arrive toute seule dans les robinets des grands immeubles ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "eau",
   "tuyal",
   "pompe",
   "pression",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_984",
  "question": "Est-ce qu'une ville s'arrête de grandir un jour ou jamais ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "ville",
   "urbanisation",
   "habitant",
   "construction",
   "croissance",
   "arreter",
   "grandir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_985",
  "question": "Pourquoi il fait plus chaud en ville que dans les champs ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "ville",
   "chaleur",
   "beton",
   "vegetation",
   "faire",
   "champ"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_986",
  "question": "Comment on fait pour que les hauts immeubles ne tombent pas ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "immeuble",
   "architecture",
   "fondation",
   "stabilite",
   "faire",
   "haut"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_987",
  "question": "Est-ce qu'il y a des villes où il n'y a aucune voiture ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "ville",
   "pieton",
   "deplacement",
   "venise",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_988",
  "question": "Où vont toutes nos poubelles quand le camion part avec ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "dechet",
   "recyclage",
   "centre de tri",
   "environnement",
   "aller",
   "poubelle"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_989",
  "question": "Pourquoi les magasins sont souvent groupés tous au même endroit ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "commerce",
   "magasin",
   "ville",
   "clientele",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_990",
  "question": "Comment on choisit le nom des rues dans une grande ville ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "ville",
   "mairie",
   "adresse",
   "reperage",
   "choisir",
   "nom"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_991",
  "question": "Est-ce qu'il y a des villes construites sous la terre ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "ville",
   "sous-sol",
   "temperature",
   "geologie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_992",
  "question": "Pourquoi on a mis des trottoirs sur les bords de la rue ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "trottoir",
   "pieton",
   "securite",
   "ville",
   "infrastructure",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_993",
  "question": "Comment l'eau part quand il pleut beaucoup sur les routes en ville ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "pluie",
   "ville",
   "egout",
   "evacuation",
   "partir",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_994",
  "question": "Est-ce que toutes les villes ont une gare pour les trains ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "ville",
   "gare",
   "train",
   "infrastructure",
   "reseau",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_995",
  "question": "Pourquoi on met des feux rouges aux croisements des rues ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "securite",
   "signalisation",
   "trafic",
   "circulation",
   "mettre",
   "feu"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_996",
  "question": "Comment l'électricité arrive dans tous les appartements sans qu'on voit les fils ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "electricite",
   "cable",
   "reseau",
   "mur",
   "arriver"
  ],
  "isSensitive": true
 },
 {
  "id": "geographie_cultures_villes_997",
  "question": "Est-ce qu'on peut construire une ville directement sur l'eau ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "construction",
   "flottaison",
   "ville",
   "eau",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "geographie_cultures_villes_998",
  "question": "Pourquoi les gratte-ciels sont construits si hauts dans le ciel ?",
  "category": "geographie_cultures",
  "subTheme": "geographie_cultures_villes",
  "keywords": [
   "ville",
   "architecture",
   "urbanisme",
   "densite",
   "etre",
   "gratte-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_999",
  "question": "Pourquoi le pont du château se lève le soir ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "pont-levis",
   "chateau",
   "defense",
   "securite",
   "pont"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1000",
  "question": "Comment on faisait pipi dans les châteaux forts ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "latrine",
   "moyen age",
   "evacuation",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1001",
  "question": "Est-ce que les murs des châteaux sont épais pour résister aux boulets ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "pierre",
   "mur",
   "protection",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1002",
  "question": "Pourquoi les fenêtres des châteaux forts sont toutes petites ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "defense",
   "architecture",
   "meurtriere",
   "etre",
   "fenetre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1003",
  "question": "Comment on montait l'eau tout en haut du château ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "puit",
   "eau",
   "moyen age",
   "monter"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1004",
  "question": "Où dormaient les soldats qui surveillaient les châteaux ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "soldat",
   "garnison",
   "defense"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1005",
  "question": "Est-ce qu'on pouvait se noyer dans les douves du château ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "douve",
   "protection",
   "eau",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1006",
  "question": "Pourquoi les escaliers des châteaux tournent toujours en rond ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "escalier",
   "defense",
   "architecture",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1007",
  "question": "Comment les chevaliers montaient sur leur cheval avec une armure ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chevalier",
   "armure",
   "cheval",
   "moyen age",
   "monter"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_chateaux_1008",
  "question": "Où on rangeait la nourriture dans un château fort ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "nourriture",
   "conservation",
   "cellier"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1009",
  "question": "Est-ce que le roi mangeait avec ses doigts ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "moyen age",
   "couvert",
   "alimentation",
   "histoire",
   "roi"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1010",
  "question": "Pourquoi il y a des dents en haut des murs des châteaux ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "defense",
   "creneau",
   "architecture",
   "avoir",
   "dent"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1011",
  "question": "Comment on chauffait les châteaux forts sans radiateur ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "cheminee",
   "feu",
   "chaleur",
   "chateau",
   "chauffer"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_chateaux_1012",
  "question": "Est-ce que les prisons des châteaux étaient sous la terre ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "prison",
   "oubliette",
   "sous-sol",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1013",
  "question": "Pourquoi les châteaux sont souvent construits sur des collines ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "colline",
   "defense",
   "strategie",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1014",
  "question": "Comment on éteignait un incendie dans le château ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "incendie",
   "chateau",
   "eau",
   "feu"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1015",
  "question": "Est-ce que les enfants allaient à l'école dans le château ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "education",
   "moyen age",
   "precepteur",
   "aller",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1016",
  "question": "Pourquoi le fer de l'armure ne rouillait pas sous la pluie ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "armure",
   "metal",
   "rouille",
   "protection",
   "rouiller",
   "fer"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1017",
  "question": "Comment on fabriquait les clés des grandes portes de château ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "forgeron",
   "metal",
   "forge",
   "enclume",
   "fabriquer",
   "cle"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_chateaux_1018",
  "question": "Est-ce que tout le village entrait dans le château en cas d'attaque ?",
  "category": "histoire",
  "subTheme": "histoire_chateaux",
  "keywords": [
   "chateau",
   "villageois",
   "protection",
   "attaque",
   "fortification",
   "entrer",
   "village"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1019",
  "question": "Pourquoi les dinosaures ne sont plus là aujourd'hui ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "extinction",
   "asteroide",
   "climat",
   "fossile",
   "etre",
   "dinosaure"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1020",
  "question": "Est-ce que les dinosaures mangeaient aussi de l'herbe ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "herbivore",
   "vegetal",
   "regime alimentaire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1021",
  "question": "Comment le bébé dinosaure sortait de son œuf ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "eclosion",
   "oeuf",
   "coquille",
   "sortir",
   "bebe"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1022",
  "question": "Pourquoi certains dinosaures avaient des plaques sur le dos ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "plaque",
   "thermoregulation",
   "survie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1023",
  "question": "Est-ce que les oiseaux sont vraiment des dinosaures ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "oiseau",
   "evolution",
   "ancetre",
   "theropode",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1024",
  "question": "Comment les dinosaures faisaient pour dormir sans se faire manger ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "sommeil",
   "survie",
   "predateur",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1025",
  "question": "Pourquoi le cou du Diplodocus est si long ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "diplodocus",
   "herbivore",
   "adaptation",
   "paleontologie",
   "etre",
   "cou"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1026",
  "question": "Est-ce que les dinosaures avaient des plumes ou des poils ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "plume",
   "fossile",
   "evolution",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1027",
  "question": "Comment on sait de quelle couleur étaient les dinosaures ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "fossile",
   "melanosome",
   "pigment",
   "science",
   "savoir",
   "couleur"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1028",
  "question": "Pourquoi les bras du Tyrannosaure sont tout petits ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "tyrannosaure",
   "evolution",
   "prehistoire",
   "anatomie",
   "etre",
   "bras"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1029",
  "question": "Est-ce que les dinosaures vivaient dans l'eau ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "reptile",
   "terre",
   "ocean"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1030",
  "question": "Comment les os de dinosaures se sont transformés en pierre ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "fossile",
   "minerai",
   "sedimentation",
   "os",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1031",
  "question": "Est-ce qu'un dinosaure pouvait vivre dans la neige ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "neige",
   "fossile",
   "climat",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1032",
  "question": "Pourquoi il n'y avait pas d'humains à l'époque des dinosaures ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "humain",
   "temps",
   "evolution",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1033",
  "question": "Est-ce que les dinosaures se battaient tout le temps ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "survie",
   "predation",
   "territoire",
   "battre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1034",
  "question": "Comment les plus gros dinosaures faisaient pour marcher ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "poids",
   "squelette",
   "deplacement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1035",
  "question": "Pourquoi certains dinosaures volaient dans le ciel ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "vol",
   "pterosaure",
   "adaptation",
   "voler",
   "ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1036",
  "question": "Est-ce qu'on peut recréer un dinosaure avec du sang ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "adn",
   "fossile",
   "genetique",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1037",
  "question": "Comment les dinosaures se parlaient entre eux ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "dinosaure",
   "communication",
   "son",
   "vibration",
   "parler"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_dinosaures_1038",
  "question": "Pourquoi les dents du Tyrannosaure repoussaient tout le temps ?",
  "category": "histoire",
  "subTheme": "histoire_dinosaures",
  "keywords": [
   "tyrannosaure",
   "dent",
   "biologie",
   "fossile",
   "repousser"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1039",
  "question": "Pourquoi les Égyptiens fabriquaient des momies ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "momie",
   "conservation",
   "histoire",
   "fabriquer",
   "egyptien"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_egypte_1040",
  "question": "Comment les Égyptiens ont construit les pyramides sans grosses machines ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "pyramide",
   "levier",
   "rampe",
   "avoir",
   "egyptien"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1041",
  "question": "Pourquoi les pyramides ont une forme toute pointue ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "pyramide",
   "architecture",
   "stabilite",
   "egypte",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1042",
  "question": "Est-ce qu'il y a des pièges cachés dans les pyramides ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "pyramide",
   "egypte",
   "tomber",
   "bloc",
   "avoir",
   "piege"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1043",
  "question": "Pourquoi les Égyptiens écrivaient avec des dessins ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "hieroglyphe",
   "ecriture",
   "histoire",
   "egyptien"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1044",
  "question": "Comment on enlevait le cerveau pour faire une momie ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "momie",
   "cerveau",
   "embaumement",
   "enlever"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_egypte_1045",
  "question": "Pourquoi les Égyptiens aimaient autant les chats ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "chat",
   "nuisible",
   "protection",
   "recolte",
   "aimer",
   "egyptien"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1046",
  "question": "Est-ce que les enfants égyptiens jouaient avec des jouets ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "jouet",
   "archeologie",
   "histoire",
   "jouer",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1047",
  "question": "Pourquoi les Égyptiens se maquillaient les yeux en noir ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "khol",
   "soleil",
   "protection",
   "egyptien"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1048",
  "question": "Comment les bateaux égyptiens avançaient sans moteur ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "bateau",
   "vent",
   "voile",
   "navigation",
   "avancer"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1049",
  "question": "Pourquoi les Égyptiens mettaient des trésors dans les tombes ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "tomber",
   "mort",
   "croyance",
   "egyptien"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1050",
  "question": "Est-ce que tout le monde pouvait devenir Pharaon ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "pharaon",
   "egypte",
   "heredite",
   "dynastie",
   "pouvoir",
   "monde"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1051",
  "question": "Pourquoi les statues égyptiennes n'ont plus de nez aujourd'hui ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "statue",
   "erosion",
   "pierre",
   "histoire",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1052",
  "question": "Comment les Égyptiens trouvaient de l'eau dans le désert ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "nil",
   "fleuve",
   "eau",
   "trouver",
   "egyptien"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1053",
  "question": "Est-ce que les Égyptiens mangeaient la même chose que nous ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "alimentation",
   "nil",
   "cereale",
   "egyptien"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1054",
  "question": "Pourquoi les dieux égyptiens ont des têtes d'animaux ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "divinite",
   "symbole",
   "animal",
   "avoir",
   "dieu"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1055",
  "question": "Comment on faisait pour qu'une momie ne pourrisse pas ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "momification",
   "natron",
   "deshydratation",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1056",
  "question": "Pourquoi le fleuve d'Égypte débordait tous les ans ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "nil",
   "crue",
   "pluie",
   "egypte",
   "deborder",
   "fleuve"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1057",
  "question": "Est-ce que les pyramides étaient brillantes avant ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "pyramide",
   "calcaire",
   "egypte",
   "lumiere",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_egypte_1058",
  "question": "Pourquoi les Égyptiens se rasaient les cheveux ?",
  "category": "histoire",
  "subTheme": "histoire_egypte",
  "keywords": [
   "egypte",
   "hygiene",
   "climat",
   "parasite",
   "egyptien"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1059",
  "question": "Pourquoi on a inventé l'argent et les pièces ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "monnaie",
   "echange",
   "commerce",
   "economie",
   "avoir",
   "argent"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1060",
  "question": "Qui a décidé que voler c'était mal ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "loi",
   "propriete",
   "societe",
   "regle",
   "avoir",
   "decide"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1061",
  "question": "Pourquoi il y a plusieurs pays au lieu d'un seul ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "frontiere",
   "gouvernement",
   "territoire",
   "nation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1062",
  "question": "Comment on a choisi les couleurs des drapeaux ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "drapeau",
   "couleur",
   "nation",
   "symbole",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1063",
  "question": "Comment on fait pour choisir un chef de pays ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "vote",
   "election",
   "democratie",
   "citoyen",
   "faire",
   "chef"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1064",
  "question": "Comment on a inventé les noms de famille ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "famille",
   "identification",
   "histoire",
   "nom",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1065",
  "question": "Est-ce que les enfants avaient les mêmes punitions avant ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "histoire",
   "education",
   "regle",
   "loi",
   "avoir",
   "enfant"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_grandes_idees_1066",
  "question": "Est-ce qu'il y a toujours eu des rois et des chefs ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "histoire",
   "societe",
   "pouvoir",
   "evolution",
   "avoir",
   "rois"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1067",
  "question": "Pourquoi les filles ne pouvaient pas aller à l'école avant ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "ecole",
   "histoire",
   "droit",
   "societe",
   "aller",
   "fille"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_grandes_idees_1068",
  "question": "Depuis quand on fait attention aux animaux sauvages ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "conservation",
   "nature",
   "protection",
   "biodiversite",
   "faire",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1069",
  "question": "Pourquoi les pays font la guerre ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "conflit",
   "territoire",
   "ressource",
   "pouvoir",
   "faire",
   "pays"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_grandes_idees_1070",
  "question": "Qui a inventé le nom des jours de la semaine ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "calendrier",
   "temps",
   "planete",
   "histoire",
   "avoir",
   "nom"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1071",
  "question": "Comment on a décidé d'aller à l'école tous les jours ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "ecole",
   "loi",
   "education",
   "savoir",
   "avoir",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1072",
  "question": "Pourquoi on a construit les premières églises ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "eglise",
   "architecture",
   "religion",
   "communaute",
   "avoir",
   "premiere"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1073",
  "question": "Pourquoi il y a des riches et des pauvres ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "argent",
   "travail",
   "richesse",
   "inegalite",
   "avoir",
   "riche"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_grandes_idees_1074",
  "question": "Qui a écrit les toutes premières lois du monde ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "hammurabi",
   "loi",
   "mesopotamie",
   "justice",
   "histoire",
   "avoir",
   "premiere"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1075",
  "question": "Comment faisaient les hommes pour se parler sans mots ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "communication",
   "geste",
   "histoire",
   "langage",
   "faire",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1076",
  "question": "Est-ce que les présidents ont toujours existé ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "president",
   "roi",
   "republique",
   "vote",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1077",
  "question": "Pourquoi on se serre la main pour dire bonjour ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "salutation",
   "confiance",
   "histoire",
   "main",
   "dire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_grandes_idees_1078",
  "question": "Est-ce que les enfants devaient travailler il y a longtemps ?",
  "category": "histoire",
  "subTheme": "histoire_grandes_idees",
  "keywords": [
   "travail",
   "histoire",
   "loi",
   "ecole",
   "avoir",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1079",
  "question": "Pourquoi on a mis longtemps à inventer la roue ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "invention",
   "roue",
   "outil",
   "technique",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1080",
  "question": "Comment les vieux téléphones marchaient avec un fil ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "telephone",
   "electricite",
   "son",
   "vibration",
   "communication",
   "telephoner"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1081",
  "question": "Comment on fabriquait les livres avant les machines ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "scribe",
   "copie",
   "manuscrit",
   "imprimerie",
   "fabriquer",
   "livre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1082",
  "question": "Comment on a découvert l'électricité dans la nature ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "eclair",
   "orage",
   "electricite",
   "nature",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1083",
  "question": "Pourquoi les premières voitures allaient moins vite qu'un cheval ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "moteur",
   "vitesse",
   "energie",
   "invention",
   "aller",
   "premiere"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1084",
  "question": "Qui a inventé les lunettes pour mieux voir ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "invention",
   "lunette",
   "vision",
   "italie",
   "histoire",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1085",
  "question": "Qui a inventé la première piqûre pour soigner les gens ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "pravaz",
   "seringue",
   "medecine",
   "invention",
   "avoir",
   "premiere"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_inventions_1086",
  "question": "Comment le tout premier avion a réussi à s'envoler ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "aviation",
   "moteur",
   "aile",
   "portance",
   "avoir",
   "avion"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1087",
  "question": "À quoi servaient les tout premiers ordinateurs ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "ordinateur",
   "calcul",
   "mathematique",
   "technologies",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1088",
  "question": "Comment on gardait les aliments au frais avant les frigos ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "glaciere",
   "conservation",
   "froid",
   "temperature",
   "garder",
   "aliment"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1089",
  "question": "Avec quoi on se lavait avant l'invention du savon ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "hygiene",
   "savon",
   "histoire",
   "nettoyage",
   "laver",
   "invention"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1090",
  "question": "Comment la toute première ampoule a fait de la lumière ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "electricite",
   "filament",
   "energie",
   "incandescence",
   "avoir",
   "premiere"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1091",
  "question": "Pourquoi on a arrêté d'écrire avec des plumes d'oiseau ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "invention",
   "ecriture",
   "plume",
   "stylo",
   "avoir",
   "ecrire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1092",
  "question": "Comment on a inventé la boussole pour ne pas se perdre ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "boussole",
   "aimant",
   "magnetisme",
   "direction",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1093",
  "question": "Pourquoi les premiers vélos n'avaient pas de pédales ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "draisienne",
   "invention",
   "propulsion",
   "transport",
   "avoir",
   "velo"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1094",
  "question": "Comment les vieux trains avançaient juste avec de la vapeur ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "vapeur",
   "charbon",
   "piston",
   "energie",
   "mouvement",
   "avancer",
   "train"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_inventions_1095",
  "question": "Comment marchait le tout premier appareil photo ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "appareil photo",
   "lumiere",
   "chambre noire",
   "image",
   "appareil"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1096",
  "question": "Comment on envoyait des messages rapides avant les ordinateurs ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "telegraphe",
   "messager",
   "pigeon",
   "morse",
   "communication",
   "envoyer",
   "message"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1097",
  "question": "Comment on a eu l'idée de faire du papier avec du bois ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "papier",
   "bois",
   "cellulose",
   "invention",
   "fibre",
   "avoir",
   "idee"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_inventions_1098",
  "question": "Est-ce que les robots existaient déjà il y a très longtemps ?",
  "category": "histoire",
  "subTheme": "histoire_inventions",
  "keywords": [
   "robot",
   "invention",
   "technologies",
   "automate",
   "exister"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1099",
  "question": "Pourquoi les chevaliers n'existent plus aujourd'hui ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "chevalier",
   "histoire",
   "armure",
   "technologies",
   "exister"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1100",
  "question": "Comment on apprenait à dessiner les lettres en Égypte ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "scribe",
   "hieroglyphe",
   "papyrus",
   "ecriture",
   "apprendre",
   "lettre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1101",
  "question": "Pourquoi quelqu'un devait allumer les lampadaires dans la rue ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "allumeur",
   "reverbere",
   "gaz",
   "electricite",
   "devoir",
   "lampadaire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1102",
  "question": "Est-ce que les bouffons du roi pouvaient se moquer de lui ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "bouffon",
   "roi",
   "humour",
   "autorite"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1103",
  "question": "Pourquoi des enfants devaient nettoyer l'intérieur des cheminées ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "ramoneur",
   "suie",
   "cheminee",
   "travail",
   "nettoyer",
   "enfant"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_metiers_1104",
  "question": "Comment on fabriquait une épée en fer très solide ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "forgeron",
   "metal",
   "forge",
   "trempe",
   "fabriquer",
   "epee"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_metiers_1105",
  "question": "Comment on faisait pour avoir de l'eau sans robinet ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "puit",
   "riviere",
   "aqueduc",
   "gravite",
   "faire",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1106",
  "question": "Est-ce que les pirates volaient vraiment des trésors sur la mer ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "pirate",
   "vol",
   "navire",
   "cargaison",
   "voler"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1107",
  "question": "Pourquoi les bergers restaient seuls très longtemps dans la montagne ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "berger",
   "mouton",
   "transhumance",
   "paturage",
   "rester"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1108",
  "question": "Comment les vieux bateaux trouvaient leur chemin sur l'océan ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "navigation",
   "etoile",
   "ocean",
   "boussole",
   "bateau",
   "trouver"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1109",
  "question": "Pourquoi les musiciens du Moyen Âge voyageaient tout le temps ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "musique",
   "moyen age",
   "menestrel",
   "voyage",
   "musicien"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1110",
  "question": "Est-ce que les paysans d'avant gardaient ce qu'ils cultivaient ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "agriculture",
   "recolte",
   "subsistance",
   "echange",
   "garder",
   "paysan"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1111",
  "question": "Est-ce qu'on croyait pouvoir fabriquer de l'or avec des cailloux ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "alchimie",
   "or",
   "histoire",
   "science",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1112",
  "question": "Comment on a construit les immenses églises sans camions ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "batisseur",
   "architecture",
   "levier",
   "poulie",
   "pierre",
   "avoir",
   "immense"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1113",
  "question": "Pourquoi les gladiateurs se battaient devant tout le monde ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "rome",
   "gladiateur",
   "spectacle",
   "arene",
   "battre"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_metiers_1114",
  "question": "Est-ce que les cow-boys existaient pour de vrai ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "cow-boy",
   "betail",
   "elevage",
   "histoire",
   "exister"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1115",
  "question": "Pourquoi on écrivait avec des machines qui faisaient du bruit ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "machine a ecrire",
   "clavier",
   "mecanique",
   "papier",
   "faire",
   "machine"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1116",
  "question": "Comment on faisait pour trouver de l'or dans les rivières ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "or",
   "riviere",
   "densite",
   "batee",
   "sediment",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1117",
  "question": "Comment on envoyait des messages secrets avec des bips ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "telegraphe",
   "code morse",
   "electricite",
   "communication",
   "envoyer",
   "message"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_metiers_1118",
  "question": "Est-ce que les hommes d'avant voyaient les mêmes étoiles que nous ?",
  "category": "histoire",
  "subTheme": "histoire_metiers",
  "keywords": [
   "etoile",
   "astronomie",
   "temps",
   "univers",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1119",
  "question": "Pourquoi les vieux téléphones avaient un rond qui tourne ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "telephone",
   "cadran",
   "impulsion",
   "technologies",
   "telephoner"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1120",
  "question": "Comment la musique pouvait sortir d'un vieux disque noir ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "disque",
   "aiguille",
   "vibration",
   "sillon",
   "pouvoir",
   "musique"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1121",
  "question": "Pourquoi on mettait du feu dans les vieux fers à repasser ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "fer",
   "chaleur",
   "vetement",
   "braise",
   "mettre",
   "feu"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_objets_davant_1122",
  "question": "Comment on voyait la photo sur les appareils sans écran ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "photographie",
   "pellicule",
   "developpement",
   "chimie",
   "voir",
   "photo"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1123",
  "question": "Comment on s'éclairait la nuit avant les ampoules ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "bougie",
   "combustion",
   "flamme",
   "lumiere",
   "nuit"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_objets_davant_1124",
  "question": "Comment on écrivait avec une vraie plume d'oiseau ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "plume",
   "encre",
   "ecriture",
   "histoire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1125",
  "question": "À quoi servait la manivelle devant les très vieilles voitures ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "moteur",
   "manivelle",
   "mecanique",
   "voiture",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1126",
  "question": "Comment les montres d'avant fonctionnaient sans pile ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "mecanique",
   "ressort",
   "engrenage",
   "energie",
   "montre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1127",
  "question": "Pourquoi les rois portaient de grandes perruques blanches ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "perruque",
   "roi",
   "pouvoir",
   "mode",
   "porter",
   "rois"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1128",
  "question": "Comment on lavait ses vêtements avant la machine à laver ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "lessive",
   "frottement",
   "savon",
   "histoire",
   "laver",
   "vetement"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1129",
  "question": "Pourquoi les lits d'avant étaient très courts ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "sommeil",
   "histoire",
   "confort",
   "coutume",
   "etre",
   "lit"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1130",
  "question": "Comment on écrasait le café à la main avec une manivelle ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "moulin",
   "mecanique",
   "broyage",
   "energie",
   "ecraser",
   "cafe"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1131",
  "question": "Pourquoi on fermait les lettres avec de la cire rouge ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "lettre",
   "cire",
   "sceau",
   "courrier",
   "securite",
   "fermer"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1132",
  "question": "Pourquoi les vieilles télés n'avaient pas de couleurs ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "television",
   "technologies",
   "couleur",
   "electronique",
   "avoir",
   "tele"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1133",
  "question": "Pourquoi certaines vieilles pièces de monnaie avaient un trou ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "monnaie",
   "metal",
   "transport",
   "histoire",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1134",
  "question": "Comment on pesait les légumes avec des morceaux de fer ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "balance",
   "masse",
   "equilibre",
   "poids",
   "peser",
   "legume"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1135",
  "question": "Pourquoi l'encre était accrochée directement sur les bureaux de l'école ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "encre",
   "plume",
   "bureau",
   "ecriture",
   "histoire",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1136",
  "question": "C'est quoi une cassette pour écouter de la musique ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "cassette",
   "son",
   "magnetique",
   "musique",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1137",
  "question": "Pourquoi les biberons des bébés étaient en verre avant ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "verre",
   "hygiene",
   "sterilisation",
   "materiau",
   "etre",
   "biberon"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_objets_davant_1138",
  "question": "Comment on chauffait l'eau du bain avant le chauffe-eau ?",
  "category": "histoire",
  "subTheme": "histoire_objets_davant",
  "keywords": [
   "feu",
   "chaleur",
   "conduction",
   "energie",
   "chauffer",
   "eau"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_prehistoire_1139",
  "question": "Pourquoi les hommes préhistoriques vivaient dans des grottes ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "abri",
   "climat",
   "grotte",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1140",
  "question": "Comment les hommes préhistoriques ont allumé le tout premier feu ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "feu",
   "friction",
   "chaleur",
   "avoir",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1141",
  "question": "Pourquoi les hommes préhistoriques dessinaient sur les murs des grottes ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "grotte",
   "peinture",
   "temoignage",
   "dessiner",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1142",
  "question": "Est-ce que les hommes préhistoriques parlaient comme nous ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "langage",
   "evolution",
   "communication",
   "parler",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1143",
  "question": "Comment on fabriquait un couteau très coupant avec une simple pierre ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "silex",
   "percussion",
   "eclat",
   "tranchant",
   "fabriquer",
   "couteau"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1144",
  "question": "Pourquoi les hommes préhistoriques chassaient les immenses mammouths ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "mammouth",
   "prehistoire",
   "chasse",
   "survie",
   "chasser",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1145",
  "question": "Est-ce qu'on avait froid l'hiver avec de simples peaux de bêtes ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "isolant",
   "peau",
   "chaleur",
   "avoir",
   "hiver"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1146",
  "question": "Comment les hommes préhistoriques cousaient leurs vêtements sans aiguille en fer ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "os",
   "couture",
   "cuir",
   "outil",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1147",
  "question": "Pourquoi les hommes de Cro-Magnon déménageaient tout le temps ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "nomade",
   "chasse",
   "survie",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1148",
  "question": "Comment les hommes préhistoriques ont appris à planter des graines ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "agriculture",
   "graine",
   "prehistoire",
   "sedentarisation",
   "avoir",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1149",
  "question": "Est-ce qu'il y avait des chiens de compagnie à la préhistoire ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "domestication",
   "loup",
   "chien",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1150",
  "question": "Pourquoi les premiers hommes ont marché très loin pour voyager ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "nomade",
   "prehistoire",
   "chasse",
   "ressource",
   "deplacement",
   "avoir",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1151",
  "question": "Comment les hommes préhistoriques transportaient de très grosses pierres ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "transport",
   "friction",
   "physique",
   "outil",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1152",
  "question": "Est-ce que les enfants préhistoriques allaient chasser avec les grands ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "chasse",
   "survie",
   "apprentissage",
   "aller",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1153",
  "question": "Pourquoi la Terre était recouverte de glace au temps des mammouths ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "glaciation",
   "climat",
   "temperature",
   "prehistoire",
   "etre",
   "terre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1154",
  "question": "Comment on soignait les bobos à la préhistoire ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "medecine",
   "plante",
   "soin",
   "soigner",
   "bobos"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1155",
  "question": "Pourquoi les hommes préhistoriques fabriquaient des colliers en os ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "bijoux",
   "os",
   "ornement",
   "fabriquer",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1156",
  "question": "Est-ce qu'il y avait plusieurs familles d'hommes préhistoriques différentes ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "espece",
   "evolution",
   "homo",
   "ancetre",
   "avoir",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1157",
  "question": "Comment les hommes ont inventé les premiers bols en terre ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "argile",
   "ceramique",
   "faconnage",
   "cuisson",
   "avoir",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_prehistoire_1158",
  "question": "Pourquoi les hommes préhistoriques enterraient leurs morts ?",
  "category": "histoire",
  "subTheme": "histoire_prehistoire",
  "keywords": [
   "prehistoire",
   "inhumation",
   "hygiene",
   "fossile",
   "homme"
  ],
  "isSensitive": true
 },
 {
  "id": "histoire_temps_1159",
  "question": "Pourquoi une heure dure toujours soixante minutes ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "temps",
   "heure",
   "minute",
   "calcul",
   "durer"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1160",
  "question": "Comment on faisait pour savoir l'heure juste en regardant le soleil ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "soleil",
   "ombre",
   "temps",
   "cadran",
   "faire",
   "heure"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1161",
  "question": "Pourquoi il y a toujours quatre saisons dans une année ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "terre",
   "soleil",
   "inclinaison",
   "orbite",
   "saison",
   "avoir",
   "annee"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1162",
  "question": "Comment un sablier arrive à chronométrer le temps avec du sable ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "sablier",
   "gravite",
   "temps",
   "debit",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1163",
  "question": "Pourquoi le mois de février est plus court que les autres ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "calendrier",
   "temps",
   "fevrier",
   "histoire",
   "etre",
   "mois"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1164",
  "question": "Est-ce que le temps passe vraiment plus vite quand on s'amuse ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "temps",
   "cerveau",
   "perception",
   "seconde",
   "passer"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1165",
  "question": "Pourquoi il ne fait pas nuit à la même heure dans tous les pays ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "terre",
   "soleil",
   "rotation",
   "decalage",
   "faire",
   "nuit"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1166",
  "question": "Comment on s'est rendu compte que la Terre tourne sur elle-même ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "terre",
   "rotation",
   "soleil",
   "astronomie",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1167",
  "question": "Pourquoi on ajoute parfois un jour de plus à la fin de l'hiver ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "calendrier",
   "terre",
   "soleil",
   "annee",
   "ajouter",
   "jour"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1168",
  "question": "Comment les gens se réveillaient le matin avant l'invention des réveils ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "soleil",
   "sommeil",
   "histoire",
   "temps",
   "reveiller",
   "gen"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1169",
  "question": "Qui a choisi le nom des mois de notre calendrier ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "rome",
   "calendrier",
   "histoire",
   "moi",
   "avoir",
   "nom"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1170",
  "question": "Comment les vieilles horloges font tic-tac sans avoir besoin de pile ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "mecanisme",
   "ressort",
   "energie",
   "horlogerie",
   "faire",
   "horloge"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1171",
  "question": "Est-ce qu'on peut savoir à l'avance ce qui va se passer demain ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "futur",
   "temps",
   "imprevisible",
   "incertitude",
   "pouvoir",
   "avance"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1172",
  "question": "Comment on peut deviner l'âge d'un arbre en comptant ses cercles ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "arbre",
   "cerne",
   "croissance",
   "tronc",
   "pouvoir",
   "age"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1173",
  "question": "Pourquoi le soleil ne se couche pas à la même heure tous les jours ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "terre",
   "soleil",
   "inclinaison",
   "rotation",
   "coucher"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1174",
  "question": "Qui a décidé que la nouvelle année commençait le premier janvier ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "calendrier",
   "jules cesar",
   "temps",
   "date",
   "avoir",
   "annee"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1175",
  "question": "Pourquoi les montres ont des aiguilles qui tournent en rond ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "temps",
   "montre",
   "aiguille",
   "rotation",
   "cadran",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1176",
  "question": "Est-ce qu'une machine pourrait nous faire voyager dans le passé un jour ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "temps",
   "physique",
   "passe",
   "futur",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1177",
  "question": "Pourquoi le temps avance toujours et ne s'arrête jamais ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "temps",
   "mouvement",
   "entropie",
   "changement",
   "avancer"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_temps_1178",
  "question": "Comment on fait pour fabriquer un chronomètre qui ne se trompe jamais ?",
  "category": "histoire",
  "subTheme": "histoire_temps",
  "keywords": [
   "temps",
   "chronometre",
   "mesure",
   "precision",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1179",
  "question": "Pourquoi Christophe Colomb a traversé l'océan avec ses bateaux ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "navigation",
   "commerce",
   "exploration",
   "ocean",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1180",
  "question": "Comment les bateaux des Vikings résistaient aux immenses vagues de l'océan ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "viking",
   "drakkar",
   "coque",
   "ocean",
   "bateau"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1181",
  "question": "Pourquoi les explorateurs voyageaient très loin pour chercher de simples épices ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "epice",
   "commerce",
   "conservation",
   "navigation",
   "chercher",
   "explorateur"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1182",
  "question": "Comment on faisait pour voyager très loin avant l'invention de l'avion ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "voyage",
   "transport",
   "histoire",
   "energie",
   "faire",
   "invention"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1183",
  "question": "Pourquoi les voyageurs traversaient le désert avec de longs troupeaux de chameaux ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "chameau",
   "desert",
   "transport",
   "adaptation",
   "traverser",
   "voyageur"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1184",
  "question": "Comment les tout premiers hommes ont réussi à traverser la mer ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "radeau",
   "navigation",
   "hominide",
   "bois",
   "avoir",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1185",
  "question": "Pourquoi on a envoyé un chien dans une fusée avant les humains ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "espace",
   "fusee",
   "science",
   "test",
   "avoir",
   "chien"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1186",
  "question": "Comment on pouvait dessiner la carte du monde sans monter dans le ciel ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "cartographie",
   "exploration",
   "navigation",
   "geographie",
   "pouvoir",
   "carte"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1187",
  "question": "Comment la toute première montgolfière a réussi à s'envoler dans le ciel ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "montgolfiere",
   "air chaud",
   "densite",
   "poussee d archimede",
   "avoir",
   "premiere"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1188",
  "question": "Pourquoi les marins d'autrefois tombaient souvent malades sur leurs bateaux ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "marin",
   "sante",
   "vitamine",
   "bateau",
   "alimentation",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1189",
  "question": "Pourquoi les hommes ont absolument voulu voler jusqu'à la Lune ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "lune",
   "espace",
   "exploration",
   "technologies",
   "avoir",
   "homme"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1190",
  "question": "Comment les marins retrouvaient leur chemin la nuit en regardant les étoiles ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "etoile",
   "navigation",
   "boussole",
   "ciel",
   "retrouver",
   "marin"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1191",
  "question": "Est-ce qu'on peut traverser les océans de glace avec un bateau ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "brise-glace",
   "banquise",
   "navigation",
   "ocean",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1192",
  "question": "Comment les explorateurs parlaient aux gens qui ne connaissaient pas leur langue ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "langage",
   "communication",
   "explorateur",
   "geste",
   "parler"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1193",
  "question": "Pourquoi les bateaux à vapeur ont remplacé les bateaux à voiles ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "vapeur",
   "moteur",
   "vitesse",
   "energie",
   "navigation",
   "avoir",
   "bateau"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1194",
  "question": "Comment on faisait pour faire voyager des chevaux sur l'océan ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "navire",
   "transport",
   "stalle",
   "equilibre",
   "faire",
   "cheval"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1195",
  "question": "Pourquoi on a creusé des canaux immenses pour faire passer les bateaux ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "canal",
   "navire",
   "transport",
   "geographie",
   "raccourci",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1196",
  "question": "Comment les premiers grimpeurs ont fait pour monter tout en haut de l'Everest ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "everest",
   "alpinisme",
   "altitude",
   "oxygene",
   "avoir",
   "grimpeur"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1197",
  "question": "Pourquoi des gens partaient loin en bateau pour changer de pays pour toujours ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "migration",
   "voyage",
   "population",
   "ressource",
   "changer",
   "gen"
  ],
  "isSensitive": false
 },
 {
  "id": "histoire_voyages_1198",
  "question": "Comment on envoyait une lettre de l'autre côté de l'océan il y a longtemps ?",
  "category": "histoire",
  "subTheme": "histoire_voyages",
  "keywords": [
   "navire",
   "courrier",
   "ocean",
   "transport",
   "envoyer",
   "lettre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1199",
  "question": "Pourquoi il y a un arc-en-ciel dans le ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "goutte",
   "couleur",
   "spectre",
   "avoir",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1200",
  "question": "Comment se fabrique l'arc-en-ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "goutte",
   "couleur",
   "soleil",
   "prisme",
   "fabriquer",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1201",
  "question": "Où va l'arc-en-ciel à la fin ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "prisme",
   "refraction",
   "goutte",
   "aller",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1202",
  "question": "Est-ce qu'on peut toucher un arc-en-ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "toucher",
   "ciel",
   "couleur",
   "lumiere",
   "arc-en-ciel",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1203",
  "question": "Pourquoi l'arc-en-ciel a plusieurs couleurs ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "couleur",
   "goutte",
   "soleil",
   "avoir",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1204",
  "question": "Est-ce qu'il y a des arcs-en-ciel pendant la nuit ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "arc-en-ciel",
   "lumiere",
   "soleil",
   "refraction",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1205",
  "question": "Pourquoi l'arc-en-ciel est toujours courbé ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "goutte",
   "cercle",
   "soleil",
   "etre",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1206",
  "question": "Comment les couleurs de l'arc-en-ciel se mettent dans le même ordre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "goutte d eau",
   "couleur",
   "refraction",
   "mettre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1207",
  "question": "Pourquoi on ne voit pas d'arc-en-ciel à chaque pluie ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "soleil",
   "pluie",
   "gouttelette",
   "voir",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1208",
  "question": "Est-ce qu'on peut marcher sur un arc-en-ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "goutte d eau",
   "optique",
   "phenomene",
   "pouvoir",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1209",
  "question": "Où commence vraiment l'arc-en-ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "gouttelette",
   "refraction",
   "spectre",
   "commencer",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1210",
  "question": "Pourquoi l'arc-en-ciel disparaît si vite ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "gouttes d eau",
   "refraction",
   "soleil",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1211",
  "question": "Est-ce que les arcs-en-ciel existent dans l'espace ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "gouttes d eau",
   "espace",
   "optique",
   "exister",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1212",
  "question": "Comment le soleil fait l'arc-en-ciel avec les gouttes d'eau ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "goutte",
   "couleur",
   "refraction",
   "faire",
   "soleil"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1213",
  "question": "Est-ce qu'on peut passer sous un arc-en-ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "gouttes d eau",
   "optique",
   "spectre",
   "pouvoir",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1214",
  "question": "Pourquoi l'arc-en-ciel ne tombe pas par terre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "goutte",
   "optique",
   "spectre",
   "tomber",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1215",
  "question": "Est-ce que les oiseaux peuvent traverser l'arc-en-ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "optique",
   "goutte",
   "phenomene",
   "pouvoir",
   "oiseau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1216",
  "question": "Pourquoi je ne peux pas rattraper l'arc-en-ciel en marchant vers lui ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "gouttes d eau",
   "optique",
   "reflexion",
   "pouvoir",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1217",
  "question": "Comment l'eau de la pluie arrive à faire des couleurs ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "goutte",
   "spectre",
   "refraction",
   "arriver",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_arc_en_ciel_1218",
  "question": "Est-ce qu'on peut fabriquer un arc-en-ciel à la maison ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_arc_en_ciel",
  "keywords": [
   "lumiere",
   "eau",
   "couleur",
   "prisme",
   "pouvoir",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1219",
  "question": "Pourquoi il fait plus chaud sur la Terre qu'avant ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "climat",
   "temperature",
   "effet de serre",
   "carbone",
   "faire",
   "terre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1220",
  "question": "Comment on sait le temps qu'il fera demain ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "meteorologie",
   "satellite",
   "prevision",
   "atmosphere",
   "savoir",
   "temps"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1221",
  "question": "Pourquoi il fait toujours chaud en Afrique ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "soleil",
   "rayonnement",
   "equateur",
   "chaleur",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1222",
  "question": "Est-ce qu'il fait chaud partout sur la planète en même temps ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "terre",
   "soleil",
   "climat",
   "rayon",
   "faire",
   "planete"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1223",
  "question": "Pourquoi la glace du pôle Nord fond ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "glace",
   "temperature",
   "rechauffement",
   "climat"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1224",
  "question": "Comment les nuages gardent la chaleur sur la Terre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "nuage",
   "chaleur",
   "rayonnement",
   "atmosphere",
   "garder"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1225",
  "question": "Pourquoi l'été dure plus longtemps certaines années ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "climat",
   "saison",
   "chaleur",
   "atmosphere",
   "durer",
   "ete"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1226",
  "question": "Est-ce que le climat change tous les jours ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "climat",
   "meteo",
   "atmosphere",
   "temperature",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1227",
  "question": "Pourquoi la fumée des voitures réchauffe la Terre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "climat",
   "atmosphere",
   "gaz",
   "soleil",
   "rechauffer",
   "fumee"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1228",
  "question": "Comment on mesure la chaleur de toute la Terre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "temperature",
   "thermometre",
   "climat",
   "donnee",
   "chaleur"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1229",
  "question": "Pourquoi il y a des pays où il ne pleut jamais ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "climat",
   "precipitation",
   "desert",
   "humidite",
   "avoir",
   "pays"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1230",
  "question": "Est-ce qu'il va toujours faire de plus en plus chaud ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "climat",
   "atmosphere",
   "temperature",
   "carbone",
   "aller",
   "chaleur"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1231",
  "question": "Comment les animaux s'habituent quand il fait trop chaud ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "temperature",
   "adaptation",
   "ombre",
   "survie",
   "faire",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1232",
  "question": "Pourquoi il fait très froid aux pôles de la Terre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "soleil",
   "pole",
   "froid",
   "terre",
   "rayonnement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1233",
  "question": "Est-ce que la Terre peut avoir de la fièvre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "climat",
   "chaleur",
   "atmosphere",
   "effet de serre",
   "pouvoir",
   "terre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1234",
  "question": "Pourquoi il n'y a pas de neige dans tous les pays ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "neige",
   "temperature",
   "climat",
   "froid",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1235",
  "question": "Comment le soleil arrive à chauffer toute notre planète ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "soleil",
   "chaleur",
   "rayonnement",
   "energie",
   "terre",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1236",
  "question": "Pourquoi le climat est différent selon les pays ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "soleil",
   "terre",
   "climat",
   "latitude",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1237",
  "question": "Est-ce que l'air chaud monte toujours vers le ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "convection",
   "air",
   "chaleur",
   "densite",
   "monter"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_climat_1238",
  "question": "Pourquoi on ne peut pas changer le climat nous-mêmes ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_climat",
  "keywords": [
   "climat",
   "atmosphere",
   "planete",
   "systeme",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1239",
  "question": "Pourquoi la neige est blanche au lieu d'être transparente comme l'eau ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "cristal",
   "lumiere",
   "reflexion",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1240",
  "question": "Comment l'eau des nuages se transforme en neige ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "nuage",
   "froid",
   "cristal",
   "gel",
   "transformer",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1241",
  "question": "Où va la neige quand elle fond au soleil ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "fondre",
   "eau",
   "chaleur",
   "fusion",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1242",
  "question": "Est-ce que tous les flocons de neige sont vraiment différents ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "flocon",
   "neige",
   "cristal",
   "glace",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1243",
  "question": "Pourquoi la neige est si froide quand on la touche ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "froid",
   "temperature",
   "chaleur",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1244",
  "question": "Comment la neige tient sur les branches des arbres ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "froid",
   "cristal",
   "friction",
   "tenir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1245",
  "question": "Pourquoi il ne neige jamais pendant l'été ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "ete",
   "temperature",
   "fonte"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1246",
  "question": "Est-ce qu'on peut manger la neige qui tombe du ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "hygiene",
   "pollution",
   "bacterie",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "nature_meteo_neige_1247",
  "question": "Pourquoi la neige fait un bruit quand on marche dessus ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "cristal",
   "glace",
   "pression",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1248",
  "question": "Comment la pluie devient de la neige en tombant ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "froid",
   "cristal",
   "geler",
   "devenir",
   "pluie"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1249",
  "question": "Pourquoi il neige seulement en hiver chez nous ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "froid",
   "cristal",
   "temperature",
   "hiver"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1250",
  "question": "Est-ce qu'il neige à l'intérieur des nuages ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "nuage",
   "neige",
   "glace",
   "temperature",
   "avoir",
   "interieur"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1251",
  "question": "Comment la neige fait pour ne pas fondre tout de suite sur le sol ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "froid",
   "temperature",
   "glace",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1252",
  "question": "Pourquoi on glisse facilement sur la neige écrasée ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "pression",
   "friction",
   "fusion",
   "glisser"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1253",
  "question": "Est-ce que la neige est parfois sale quand elle tombe ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "poussiere",
   "atmosphere",
   "precipitation",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1254",
  "question": "Comment la neige arrive à recouvrir toute la montagne ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "montagne",
   "froid",
   "cristal",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1255",
  "question": "Pourquoi la neige est molle au début et dure le lendemain ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "cristal",
   "gel",
   "froid",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1256",
  "question": "Est-ce qu'il neige au fond des mers froides ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "ocean",
   "temperature",
   "etat de la matiere",
   "neige",
   "mer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1257",
  "question": "Pourquoi la neige fait mal aux yeux quand il y a du soleil ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "neige",
   "soleil",
   "reflexion",
   "lumiere",
   "yeux",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_neige_1258",
  "question": "Comment on sait qu'il va neiger au lieu de pleuvoir ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_neige",
  "keywords": [
   "temperature",
   "froid",
   "neige",
   "glace",
   "savoir",
   "pleuvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1259",
  "question": "Pourquoi l'orage fait un bruit très fort ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "orage",
   "eclair",
   "tonnerre",
   "chaleur",
   "son",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1260",
  "question": "Comment se fabrique la foudre dans le ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "nuage",
   "electricite",
   "foudre",
   "charge",
   "fabriquer"
  ],
  "isSensitive": true
 },
 {
  "id": "nature_meteo_orage_1261",
  "question": "Où va l'éclair quand il touche le sol ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "eclair",
   "electricite",
   "sol",
   "terre",
   "conducteur",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1262",
  "question": "Est-ce que l'orage peut me toucher à travers la fenêtre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "foudre",
   "protection",
   "electricite",
   "maison",
   "pouvoir",
   "orage"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1263",
  "question": "Pourquoi on voit l'éclair d'abord et on entend le tonnerre après ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "vitesse",
   "lumiere",
   "son",
   "orage",
   "voir",
   "eclair"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1264",
  "question": "Comment l'orage arrive tout d'un coup dans le ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "nuage",
   "orage",
   "electricite",
   "chaleur",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1265",
  "question": "Pourquoi le ciel devient tout gris ou noir avant l'orage ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "nuage",
   "lumiere",
   "orage",
   "eau",
   "devenir",
   "ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1266",
  "question": "Est-ce que les avions peuvent voler pendant un orage ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "avion",
   "orage",
   "eclair",
   "electricite",
   "securite",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1267",
  "question": "Pourquoi la foudre tombe souvent sur les grands arbres ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "foudre",
   "electricite",
   "orage",
   "hauteur",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1268",
  "question": "Comment l'orage fait pour s'arrêter à la fin ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "nuage",
   "orage",
   "electricite",
   "atmosphere",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1269",
  "question": "Pourquoi il y a beaucoup de vent quand l'orage commence ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "orage",
   "vent",
   "air",
   "courant",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1270",
  "question": "Est-ce que les oiseaux s'envolent quand il y a de l'orage ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "oiseau",
   "orage",
   "abri",
   "pluie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1271",
  "question": "Comment l'électricité arrive à se former dans les nuages ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "nuage",
   "electricite",
   "glace",
   "charge",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1272",
  "question": "Pourquoi l'éclair fait une grande lumière dans le ciel noir ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "orage",
   "eclair",
   "electricite",
   "energie",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "nature_meteo_orage_1273",
  "question": "Est-ce que la foudre peut tomber au milieu de l'eau ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "foudre",
   "eau",
   "electricite",
   "conducteur",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "nature_meteo_orage_1274",
  "question": "Pourquoi l'orage fait parfois peur aux animaux ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "orage",
   "animal",
   "ouie",
   "bruit",
   "reaction",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1275",
  "question": "Comment l'éclair fait pour éclairer tout le ciel d'un coup ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "electricite",
   "eclair",
   "lumiere",
   "orage",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1276",
  "question": "Pourquoi la maison tremble parfois quand il y a du tonnerre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "tonnerre",
   "vibration",
   "onde sonore",
   "pression",
   "trembler",
   "maison"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1277",
  "question": "Est-ce que l'orage a besoin de la pluie pour exister ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "orage",
   "electricite",
   "nuage",
   "meteo",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_orage_1278",
  "question": "Comment les nuages font pour faire des éclairs entre eux ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_orage",
  "keywords": [
   "nuage",
   "electricite",
   "foudre",
   "orage",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1279",
  "question": "Pourquoi il pleut de l'eau ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "nuage",
   "vapeur",
   "liquide",
   "gravite",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1280",
  "question": "Comment l'eau arrive à monter pour remplir les nuages ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "evaporation",
   "soleil",
   "vapeur",
   "condensation",
   "arriver",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1281",
  "question": "Où va la pluie quand la terre a tout bu ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "sol",
   "infiltration",
   "nappe",
   "phreatique",
   "eau",
   "aller",
   "pluie"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1282",
  "question": "Est-ce que les nuages se vident complètement quand il pleut ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "nuage",
   "pluie",
   "vapeur",
   "eau",
   "precipitation",
   "vider"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1283",
  "question": "Pourquoi les gouttes de pluie tombent toujours très vite ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "gravite",
   "attraction",
   "chute",
   "vitesse",
   "tomber",
   "goutte"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1284",
  "question": "Comment la pluie se fabrique tout en haut dans le ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "vapeur",
   "nuage",
   "condensation",
   "cycle",
   "fabriquer",
   "pluie"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1285",
  "question": "Pourquoi il pleut plus fort certains jours et doucement d'autres jours ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "nuage",
   "eau",
   "precipitation",
   "meteo"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1286",
  "question": "Est-ce que la pluie est toujours propre quand elle tombe ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "pluie",
   "atmosphere",
   "pollution",
   "particule",
   "eau",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1287",
  "question": "Pourquoi il ne pleut jamais de l'eau salée ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "evaporation",
   "nuage",
   "sel",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1288",
  "question": "Comment les nuages deviennent lourds avec toute cette eau ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "nuage",
   "eau",
   "condensation",
   "gravite",
   "precipitation",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1289",
  "question": "Pourquoi la pluie mouille nos vêtements ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "eau",
   "tissu",
   "absorption",
   "pluie",
   "mouiller"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1290",
  "question": "Est-ce qu'il pleut sur toute la Terre en même temps ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "pluie",
   "meteo",
   "terre",
   "nuage"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1291",
  "question": "Comment la pluie sait quand elle doit commencer à tomber ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "nuage",
   "eau",
   "gravite",
   "condensation",
   "savoir",
   "pluie"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1292",
  "question": "Pourquoi l'eau arrive à rester en l'air avant de pleuvoir ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "nuage",
   "condensation",
   "gravite",
   "gouttelette",
   "arriver",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1293",
  "question": "Est-ce que les vers de terre aiment quand il pleut ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "vers de terre",
   "pluie",
   "respiration",
   "sol",
   "aimer",
   "terre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1294",
  "question": "Pourquoi on a besoin de la pluie pour les plantes ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "eau",
   "racine",
   "croissance",
   "photosynthese",
   "avoir",
   "pluie"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1295",
  "question": "Comment la pluie décide de s'arrêter de tomber ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "nuage",
   "precipitation",
   "eau",
   "atmosphere",
   "decider",
   "pluie"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1296",
  "question": "Pourquoi l'eau de pluie n'a pas du tout de goût ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "pluie",
   "evaporation",
   "condensation",
   "minerai",
   "avoir",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1297",
  "question": "Est-ce que l'eau des nuages finit un jour par s'épuiser ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "cycle",
   "eau",
   "nuage",
   "evaporation"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_pluie_1298",
  "question": "Est-ce qu'on peut attraper une goutte de pluie en l'air ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_pluie",
  "keywords": [
   "pluie",
   "gravite",
   "vitesse",
   "mouvement",
   "pouvoir",
   "goutte"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1299",
  "question": "Pourquoi la mer est très salée ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "eau",
   "sel",
   "riviere",
   "roche",
   "ocean",
   "etre",
   "mer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1300",
  "question": "Comment l'eau fait pour arriver dans le lit de la rivière ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "pluie",
   "gravite",
   "ruissellement",
   "terrain",
   "faire",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1301",
  "question": "Où va toute l'eau de la rivière à la fin ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "riviere",
   "mer",
   "gravite",
   "embouchure",
   "aller",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1302",
  "question": "Est-ce que la mer a un fond tout en bas ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "ocean",
   "relief",
   "terre",
   "fond marin",
   "avoir",
   "mer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1303",
  "question": "Pourquoi la rivière coule sans jamais s'arrêter ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "riviere",
   "gravite",
   "eau",
   "cycle",
   "couler"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1304",
  "question": "Comment se fabriquent les grandes vagues sur la plage ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "vent",
   "surface",
   "energie",
   "onde",
   "fabriquer",
   "vague"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1305",
  "question": "Pourquoi l'eau de la rivière n'est pas salée comme la mer ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "riviere",
   "mer",
   "sel",
   "evaporation",
   "minerai",
   "etre",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1306",
  "question": "Est-ce que l'eau de la mer monte vraiment sur le sable ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "maree",
   "mer",
   "lune",
   "gravite",
   "monter",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1307",
  "question": "Pourquoi les rivières ne se vident pas totalement en été ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "riviere",
   "eau",
   "source",
   "cycle",
   "nappe",
   "vider"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1308",
  "question": "Comment le sable est arrivé au bord de l'eau de la mer ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "sable",
   "rocher",
   "erosion",
   "vague",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1309",
  "question": "Pourquoi il y a des marées hautes et des marées basses ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "lune",
   "gravite",
   "ocean",
   "maree",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1310",
  "question": "Est-ce que toutes les rivières du monde se jettent dans la mer ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "riviere",
   "mer",
   "bassin",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1311",
  "question": "Comment l'eau de la rivière fait pour creuser la terre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "riviere",
   "erosion",
   "courant",
   "sediment",
   "faire",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1312",
  "question": "Pourquoi la mer paraît bleue de loin ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "lumiere",
   "reflexion",
   "spectre",
   "ocean",
   "mer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1313",
  "question": "Est-ce qu'on peut boire l'eau qui coule dans la rivière ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "potabilite",
   "riviere",
   "bacterie",
   "hygiene",
   "pouvoir",
   "eau"
  ],
  "isSensitive": true
 },
 {
  "id": "nature_meteo_rivieres_mer_1314",
  "question": "Comment les poissons font pour respirer dans la mer ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "poisson",
   "oxygene",
   "branchie",
   "eau",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1315",
  "question": "Pourquoi l'eau de la rivière coule toujours vers le bas ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "gravite",
   "riviere",
   "pente",
   "altitude",
   "couler",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1316",
  "question": "Est-ce que la mer peut déborder de la plage un jour ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "maree",
   "mer",
   "lune",
   "eau",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_rivieres_mer_1317",
  "question": "Pourquoi il y a des courants forts sous l'eau de la mer ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "courant",
   "maree",
   "ocean",
   "densite",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "nature_meteo_rivieres_mer_1318",
  "question": "Comment l'eau de la mer fait pour se réchauffer en été ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_rivieres_mer",
  "keywords": [
   "soleil",
   "chaleur",
   "temperature",
   "energie",
   "faire",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1319",
  "question": "Pourquoi certains animaux comme le lièvre ou le renard deviennent-ils tout blancs en hiver ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "camouflage",
   "mue",
   "saison",
   "survie",
   "hiver",
   "animal",
   "blanc"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1320",
  "question": "Où se cachent les petits insectes comme les mouches ou les moustiques pendant l'hiver ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "insectes",
   "hiver",
   "cacher",
   "moustique",
   "mouche",
   "température"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1321",
  "question": "Pourquoi il fait noir beaucoup plus tôt en hiver ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "soleil",
   "terre",
   "inclinaison",
   "saison",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1322",
  "question": "Est-ce que c'est l'été partout sur la Terre en même temps ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "saison",
   "terre",
   "soleil",
   "hemisphere",
   "inclinaison",
   "etre",
   "ete"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1323",
  "question": "Pourquoi l'année a exactement quatre saisons différentes ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "terre",
   "soleil",
   "inclinaison",
   "orbite",
   "avoir",
   "annee"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1324",
  "question": "Comment les ours savent que c'est le moment de dormir pour l'hiver ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "our",
   "hibernation",
   "saison",
   "temperature",
   "savoir",
   "ours"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1325",
  "question": "Pourquoi les saisons changent quand la Terre tourne autour du soleil ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "terre",
   "soleil",
   "inclinaison",
   "orbite",
   "saison",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1326",
  "question": "Est-ce que les saisons changent d'un seul coup pendant la nuit ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "saison",
   "terre",
   "soleil",
   "rotation",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1327",
  "question": "Pourquoi les journées sont plus longues pendant l'été ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "terre",
   "soleil",
   "inclinaison",
   "saison",
   "lumiere",
   "etre",
   "journee"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1328",
  "question": "Comment les fleurs savent qu'elles doivent s'ouvrir au printemps ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "printemps",
   "temperature",
   "lumiere",
   "croissance",
   "savoir",
   "fleur"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1329",
  "question": "Pourquoi le soleil chauffe moins fort pendant l'hiver ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "soleil",
   "hiver",
   "inclinaison",
   "rayon",
   "chauffer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1330",
  "question": "Est-ce que les saisons existent en dehors de la Terre dans l'espace ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "planete",
   "saison",
   "inclinaison",
   "orbite",
   "soleil",
   "exister"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1331",
  "question": "Comment les arbres restent en vie en hiver s'ils n'ont plus de feuilles ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "dormance",
   "energie",
   "racine",
   "survie",
   "rester",
   "arbre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1332",
  "question": "Comment les oiseaux migrateurs connaissent-ils le chemin pour voler vers les pays chauds sans se perdre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "oiseaux",
   "migration",
   "chemin",
   "voler",
   "orientation",
   "magnétisme"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1333",
  "question": "Est-ce qu'on peut arrêter le changement des saisons ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "saison",
   "terre",
   "soleil",
   "rotation",
   "cycle",
   "pouvoir",
   "changement"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1334",
  "question": "Pourquoi l'herbe devient jaune au milieu de l'été ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "herbe",
   "secheresse",
   "eau",
   "chlorophylle",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1335",
  "question": "Comment les oiseaux savent que l'hiver arrive et qu'il faut voler loin ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "migration",
   "saison",
   "instinct",
   "lumiere",
   "savoir",
   "oiseau"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1336",
  "question": "Pourquoi l'hiver arrive toujours juste après l'automne ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "terre",
   "soleil",
   "saison",
   "orbite",
   "arriver",
   "hiver"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1337",
  "question": "Est-ce qu'il y a un hiver et un été sur la planète Mars ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "mar",
   "planete",
   "saison",
   "soleil",
   "inclinaison",
   "avoir",
   "hiver"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_saisons_1338",
  "question": "Pourquoi on doit changer d'heure sur les horloges selon les saisons ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_saisons",
  "keywords": [
   "heure",
   "soleil",
   "lumiere",
   "saison",
   "energie",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1339",
  "question": "Pourquoi le sol se met à trembler parfois ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "plaque",
   "roche",
   "seisme",
   "terre",
   "mettre",
   "sol"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1340",
  "question": "Comment les grosses roches bougent sous le sol de la Terre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "plaque",
   "tectonique",
   "seisme",
   "roche",
   "terre",
   "bouger"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1341",
  "question": "Où vont les secousses quand le tremblement de terre s'arrête ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "onde",
   "energie",
   "vibration",
   "sol",
   "aller",
   "secousse"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1342",
  "question": "Est-ce qu'il peut y avoir un gros séisme sous notre maison ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "terre",
   "plaque",
   "faille",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "nature_meteo_seismes_1343",
  "question": "Pourquoi le sol fait des grandes fentes quand ça tremble ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "croute terrestre",
   "plaques tectonique",
   "fracture",
   "faire",
   "sol"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1344",
  "question": "Comment les savants savent qu'un tremblement de terre va arriver ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "sismologue",
   "imprevisible",
   "sismographe",
   "savoir",
   "savant"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1345",
  "question": "Pourquoi certaines maisons tombent par terre pendant un séisme ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "vibration",
   "structure",
   "fondation",
   "tomber"
  ],
  "isSensitive": true
 },
 {
  "id": "nature_meteo_seismes_1346",
  "question": "Est-ce que la terre bouge un tout petit peu tous les jours ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "terre",
   "plaque",
   "seisme",
   "vibration",
   "sismographe",
   "bouger"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1347",
  "question": "Pourquoi on entend un bruit sourd pendant un tremblement de terre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "vibration",
   "roche",
   "onde",
   "bruit"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1348",
  "question": "Comment la terre fait pour s'arrêter de trembler ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "faille",
   "plaque",
   "roche",
   "energie",
   "seisme",
   "faire",
   "terre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1349",
  "question": "Pourquoi il y a des secousses cachées sous l'eau de la mer ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "plaque",
   "croute",
   "vibration",
   "avoir",
   "secousse"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1350",
  "question": "Est-ce que les chiens sentent les séismes avant les humains ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "chien",
   "vibration",
   "sens",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1351",
  "question": "Comment les tremblements de terre arrivent à fabriquer des montagnes ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "tectonique",
   "plaque",
   "collision",
   "relief",
   "arriver",
   "tremblement"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1352",
  "question": "Pourquoi il y a des tremblements de terre qui sont plus forts que d'autres ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "faille",
   "energie",
   "terre",
   "avoir",
   "tremblement"
  ],
  "isSensitive": true
 },
 {
  "id": "nature_meteo_seismes_1353",
  "question": "Est-ce que la terre peut vraiment s'ouvrir en deux grands morceaux ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "terre",
   "seisme",
   "plaque",
   "sol",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1354",
  "question": "Pourquoi certains pays ont beaucoup plus de séismes que le nôtre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "plaques tectonique",
   "croute terrestre",
   "seisme",
   "mouvement",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1355",
  "question": "Comment le sol fait pour se réparer après que la terre ait tremblé ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "faille",
   "roche",
   "terre",
   "faire",
   "sol"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1356",
  "question": "Pourquoi parfois la terre tremble mais ça ne casse rien ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "terre",
   "vibration",
   "roche",
   "trembler"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1357",
  "question": "Est-ce que les séismes durent des heures entières ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "seisme",
   "terre",
   "faille",
   "energie",
   "durer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_seismes_1358",
  "question": "Comment les plaques sous la terre font pour glisser les unes sur les autres ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_seismes",
  "keywords": [
   "terre",
   "plaque",
   "roche",
   "mouvement",
   "seisme",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1359",
  "question": "Pourquoi il y a du vent dans l'air ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "air",
   "pression",
   "mouvement",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1360",
  "question": "Comment l'air commence à bouger d'un seul coup ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "air",
   "vent",
   "pression",
   "temperature",
   "commencer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1361",
  "question": "Comment les météorologues arrivent-ils à mesurer la vitesse du vent alors qu'il est invisible ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "anémomètre",
   "vitesse",
   "mesurer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1362",
  "question": "Est-ce qu'on peut voir le vent avec ses yeux ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "air",
   "mouvement",
   "invisible",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1363",
  "question": "Pourquoi le vent a la force de pousser les arbres et les objets ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "air",
   "pression",
   "force",
   "mouvement",
   "avoir",
   "vent"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1364",
  "question": "Comment le vent fait pour fabriquer des grosses tempêtes ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "air",
   "temperature",
   "pression",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1365",
  "question": "Pourquoi l'air chaud aide à faire du vent ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "air",
   "vent",
   "chaleur",
   "pression",
   "aider"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1366",
  "question": "Est-ce que le vent s'arrête parfois de souffler partout en même temps ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "air",
   "atmosphere",
   "pression",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1367",
  "question": "Pourquoi le vent souffle toujours plus fort tout en haut de la montagne ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "montagne",
   "air",
   "frottement",
   "souffler"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1368",
  "question": "Comment le vent aide les grands oiseaux à voler sans bouger les ailes ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "oiseau",
   "planer",
   "air",
   "portance",
   "aider"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1369",
  "question": "Est-ce que le vent souffle aussi fort tout en haut dans l'espace ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "espace",
   "atmosphère",
   "vide"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1370",
  "question": "Est-ce que l'air du vent a un poids et pèse lourd ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "air",
   "poids",
   "matiere",
   "gravite",
   "pression",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1371",
  "question": "Comment le vent fait le tour de toute la Terre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "air",
   "vent",
   "pression",
   "terre",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1372",
  "question": "Pourquoi le vent est glacial l'hiver et chaud l'été ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "temperature",
   "saison",
   "atmosphere",
   "soleil",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1373",
  "question": "Est-ce que le vent pourrait faire tourner la Terre plus vite ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "terre",
   "rotation",
   "atmosphere",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1374",
  "question": "Pourquoi le vent change de sens dans la même journée ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "air",
   "vent",
   "temperature",
   "pression",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1375",
  "question": "Comment le vent tourne pour former les tornades en forme de toupie ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "tornade",
   "rotation",
   "air",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1376",
  "question": "Pourquoi on sent le vent sur notre visage mais on ne peut pas l'attraper ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "air",
   "vent",
   "gaz",
   "mouvement",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1377",
  "question": "Est-ce qu'il y a du vent dans l'espace autour des étoiles ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "espace",
   "vide",
   "vent stellaire",
   "particule",
   "avoir",
   "vent"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_vent_1378",
  "question": "Comment le vent arrive à soulever les nuages dans le ciel ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_vent",
  "keywords": [
   "vent",
   "nuage",
   "air",
   "deplacement",
   "atmosphere",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1379",
  "question": "Pourquoi le volcan crache du feu par son sommet ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "magma",
   "lave",
   "pression",
   "cracher"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1380",
  "question": "Comment la lave brûlante se fabrique très loin sous terre ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "magma",
   "terre",
   "chaleur",
   "roche",
   "fusion",
   "fabriquer",
   "lave"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1381",
  "question": "Où va la lave quand elle refroidit sur le sol ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "lave",
   "roche",
   "refroidissement",
   "volcan",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1382",
  "question": "Est-ce que toutes les montagnes peuvent exploser comme des volcans ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "magma",
   "montagne",
   "terre",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1383",
  "question": "Pourquoi la lave du volcan est si chaude ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "lave",
   "magma",
   "terre",
   "chaleur",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1384",
  "question": "Comment un volcan s'y prend pour se réveiller après longtemps ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "magma",
   "volcan",
   "pression",
   "terre",
   "prendre"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1385",
  "question": "Pourquoi il y a un gros nuage de fumée au-dessus du volcan ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "cendre",
   "gaz",
   "eruption",
   "avoir",
   "nuage"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1386",
  "question": "Est-ce qu'un volcan peut pousser dans mon jardin pendant la nuit ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "terre",
   "geologie",
   "magma",
   "pouvoir",
   "jardin"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1387",
  "question": "Pourquoi les roches arrivent à fondre à l'intérieur du volcan ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "magma",
   "chaleur",
   "roche",
   "terre",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1388",
  "question": "Comment on sait d'avance qu'un volcan va bientôt exploser ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "magma",
   "sismographe",
   "eruption",
   "savoir",
   "avance"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1389",
  "question": "Pourquoi la lave avance très lentement sur le bord de la montagne ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "lave",
   "volcan",
   "viscosite",
   "roche",
   "avancer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1390",
  "question": "Est-ce qu'il y a des volcans cachés au fond de l'eau ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "ocean",
   "magma",
   "lave",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1391",
  "question": "Comment la lave arrive à monter jusqu'au sommet du volcan pour sortir ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "magma",
   "pression",
   "cratere",
   "volcan",
   "arriver",
   "lave"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1392",
  "question": "Pourquoi la lave redevient de la pierre dure après l'éruption ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "lave",
   "magma",
   "refroidissement",
   "roche",
   "eruption",
   "durer"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1393",
  "question": "Est-ce qu'un volcan s'éteint pour de bon un jour ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "magma",
   "eruption",
   "geologie"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1394",
  "question": "Pourquoi des cendres grises tombent du ciel quand le volcan explose ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "cendre",
   "magma",
   "poussiere",
   "eruption",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1395",
  "question": "Est-ce que tous les volcans crachent de la lave rouge ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "lave",
   "eruption",
   "cendre",
   "cracher"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1396",
  "question": "Pourquoi ça sent mauvais très près des volcans en activité ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "gaz",
   "soufre",
   "odeur",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1397",
  "question": "Est-ce que la lave arrive à brûler l'eau si elle tombe dans la mer ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "lave",
   "volcan",
   "vapeur",
   "temperature",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "nature_meteo_volcans_1398",
  "question": "Comment la montagne autour du volcan a grandi au fil du temps ?",
  "category": "nature_meteo",
  "subTheme": "nature_meteo_volcans",
  "keywords": [
   "volcan",
   "lave",
   "roche",
   "eruption",
   "montagne",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_cuisine_1399",
  "question": "Pourquoi le frigo fait du froid ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "froid",
   "moteur",
   "chaleur",
   "fluide",
   "faire",
   "frigo"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_cuisine_1400",
  "question": "Comment l'eau bout dans la bouilloire ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "electricite",
   "chaleur",
   "ebullition",
   "energie",
   "eau"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1401",
  "question": "Pourquoi le micro-ondes tourne ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "micro-onde",
   "chaleur",
   "rotation",
   "onde",
   "tourner"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1402",
  "question": "Comment le lave-vaisselle vide l'eau sale ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "pompe",
   "eau",
   "tuyau",
   "evacuation",
   "lave-vaisselle"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_cuisine_1403",
  "question": "Pourquoi le grille-pain saute ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "grille-pain",
   "mecanisme",
   "chaleur",
   "ressort",
   "sauter"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1404",
  "question": "Pourquoi les couteaux coupent ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "lame",
   "pression",
   "coupe",
   "matiere",
   "couper",
   "couteau"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1405",
  "question": "Comment la poêle cuit la viande ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "chaleur",
   "conduction",
   "cuisson",
   "metal",
   "poele"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1406",
  "question": "Pourquoi la cocotte-minute fait du bruit ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "pression",
   "vapeur",
   "soupape",
   "chaleur",
   "faire",
   "cocotte-minute"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1407",
  "question": "Comment la balance connaît le poids ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "poids",
   "capteur",
   "gravite",
   "force",
   "connaitre",
   "balance"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_cuisine_1408",
  "question": "Pourquoi le four chauffe si fort ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "four",
   "chaleur",
   "energie",
   "resistance",
   "chauffer"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1409",
  "question": "Pourquoi le fouet a plein de fils ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "melange",
   "cuisine",
   "air",
   "outil",
   "avoir",
   "fouet"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_cuisine_1410",
  "question": "Pourquoi l'éponge garde l'eau ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "eponge",
   "eau",
   "pore",
   "absorption",
   "garder"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_cuisine_1411",
  "question": "Pourquoi la passoire a des trous ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "filtration",
   "cuisine",
   "liquide",
   "matiere",
   "avoir",
   "passoire"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_cuisine_1412",
  "question": "Comment le mixeur écrase la soupe ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "lame",
   "moteur",
   "vitesse",
   "electricite",
   "ecraser",
   "mixeur"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1413",
  "question": "Pourquoi la hotte aspire l'air ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "aspiration",
   "moteur",
   "ventilation",
   "air",
   "aspirer",
   "hotte"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_cuisine_1414",
  "question": "Comment le gaz fait du feu ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "combustion",
   "gaz",
   "energie",
   "flamme",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1415",
  "question": "Pourquoi le verre se casse ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "verre",
   "fragilite",
   "choc",
   "matiere",
   "casser"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1416",
  "question": "Pourquoi la louche est creuse ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "louche",
   "liquide",
   "forme",
   "cuisine",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_cuisine_1417",
  "question": "Comment le tire-bouchon sort le bouchon ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "tire-bouchon",
   "spirale",
   "liege",
   "pression",
   "mecanisme",
   "sortir"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_cuisine_1565",
  "question": "Pourquoi l'éponge devient dure quand elle est sèche ?",
  "category": "objets_quotidien",
  "subTheme": "objets_cuisine",
  "keywords": [
   "eponge",
   "eau",
   "evaporation",
   "matiere",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1418",
  "question": "Pourquoi la colle colle les feuilles ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "adhesif",
   "polymere",
   "sechage",
   "liaison",
   "coller",
   "feuille"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1419",
  "question": "Comment la gomme enlève le crayon ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "friction",
   "graphite",
   "adherence",
   "gomme",
   "enlever"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1420",
  "question": "Pourquoi la règle a des numéros ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "mesure",
   "longueur",
   "centimetre",
   "regle",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1421",
  "question": "Comment le stylo fait de l'encre ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "encre",
   "bille",
   "liquide",
   "reservoir",
   "faire",
   "stylo"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1422",
  "question": "Pourquoi le taille-crayon fait des copeaux ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "lame",
   "bois",
   "mine",
   "coupe",
   "cone",
   "faire",
   "taille-crayon"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1423",
  "question": "Comment l'effaceur efface le stylo ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "encre",
   "chimie",
   "effaceur",
   "molecule"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1424",
  "question": "Pourquoi le cahier a des lignes ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "ecriture",
   "ligne",
   "guide",
   "papier",
   "avoir",
   "cahier"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1425",
  "question": "Comment les ciseaux coupent le papier ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "lame",
   "pression",
   "cisaillement",
   "metal",
   "couper",
   "ciseau"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_ecole_1426",
  "question": "Pourquoi la craie fait de la poussière ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "calcaire",
   "frottement",
   "matiere",
   "particule",
   "faire",
   "craie"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1427",
  "question": "Pourquoi le feutre sèche sans bouchon ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "encre",
   "evaporation",
   "liquide",
   "air",
   "feutre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1428",
  "question": "Comment l'agrafeuse plie le fer ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "pression",
   "metal",
   "mecanique",
   "deformation",
   "plier",
   "agrafeuse"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_ecole_1429",
  "question": "Pourquoi le compas a une pointe ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "compas",
   "cercle",
   "geometrie",
   "pivot",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_ecole_1430",
  "question": "Pourquoi la peinture tache les vêtements ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "peinture",
   "vetement",
   "fibre",
   "pigment",
   "adherence"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1431",
  "question": "Pourquoi la craie s'efface sur l'ardoise ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "craie",
   "ardoise",
   "friction",
   "matiere"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1432",
  "question": "Comment le cartable ne craque pas ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "couture",
   "tissu",
   "solidite",
   "resistance",
   "cartable"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1433",
  "question": "Comment l'équerre fait des coins ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "equerre",
   "geometrie",
   "angle",
   "perpendicularite",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1434",
  "question": "Pourquoi le surligneur est transparent ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "encre",
   "transparence",
   "lumiere",
   "pigment",
   "etre",
   "surligneur"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1435",
  "question": "Pourquoi le pinceau a des poils ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "peinture",
   "fibre",
   "capillarite",
   "pinceau",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1436",
  "question": "Comment le critérium sort sa mine ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "mecanisme",
   "mine",
   "pression",
   "ressort",
   "sortir",
   "criterium"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_ecole_1566",
  "question": "Pourquoi la mine du crayon casse à l'intérieur ?",
  "category": "objets_quotidien",
  "subTheme": "objets_ecole",
  "keywords": [
   "crayon",
   "mine",
   "graphite",
   "choc",
   "casser"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_electricite_1437",
  "question": "Comment l'électricité arrive dans la prise ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "electricite",
   "cable",
   "circuit",
   "energie",
   "arriver"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1438",
  "question": "Pourquoi la lumière s'allume avec le bouton ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "electricite",
   "circuit",
   "interrupteur",
   "electron",
   "allumer",
   "lumiere"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_electricite_1439",
  "question": "Pourquoi les fils sont en plastique ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "isolant",
   "electricite",
   "conducteur",
   "securite",
   "etre",
   "fil"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1440",
  "question": "Comment la pile donne de la force ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "pile",
   "energie",
   "courant",
   "circuit",
   "donner"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_electricite_1441",
  "question": "Pourquoi l'ampoule chauffe ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "electricite",
   "chaleur",
   "filament",
   "energie",
   "chauffer",
   "ampoule"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1442",
  "question": "Pourquoi l'électricité est dangereuse ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "electricite",
   "danger",
   "courant",
   "securite",
   "etre"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1443",
  "question": "Comment l'aspirateur aspire sans balai ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "aspirateur",
   "moteur",
   "air",
   "pression",
   "aspirer"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1444",
  "question": "Comment la télécommande parle à la télé ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "telecommande",
   "infrarouge",
   "onde",
   "signal",
   "parler"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_electricite_1445",
  "question": "Comment la batterie du téléphone se remplit ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "electricite",
   "batterie",
   "chargeur",
   "energie",
   "telephoner"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_electricite_1446",
  "question": "Pourquoi le compteur tourne ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "electricite",
   "compteur",
   "energie",
   "courant",
   "tourner"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1447",
  "question": "Comment le ventilateur tourne tout seul ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "electricite",
   "moteur",
   "energie",
   "mouvement",
   "tourner",
   "ventilateur"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1448",
  "question": "Pourquoi le disjoncteur saute ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "electricite",
   "disjoncteur",
   "courant",
   "securite",
   "sauter"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1449",
  "question": "Comment l'interrupteur coupe la lumière ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "interrupteur",
   "circuit",
   "electricite",
   "courant",
   "couper"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_electricite_1567",
  "question": "Pourquoi la prise fait une étincelle au branchement ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "electricite",
   "courant",
   "etincelle",
   "circuit",
   "faire",
   "prise"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1568",
  "question": "Pourquoi le chargeur chauffe quand il est branché ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "electricite",
   "chaleur",
   "energie",
   "electronique",
   "chauffer",
   "chargeur"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1569",
  "question": "C'est quoi cette poudre blanche sur la vieille pile ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "pile",
   "chimie",
   "oxydation",
   "securite",
   "etre",
   "poudre"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1570",
  "question": "Pourquoi l'écran attire autant la poussière ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "attirer",
   "ecran",
   "image",
   "electricite",
   "statique"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_electricite_1571",
  "question": "Comment le fil de l'aspirateur rentre tout seul ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "ressort",
   "energie",
   "mecanisme",
   "tension",
   "rentrer",
   "fil"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_electricite_1572",
  "question": "Pourquoi l'ampoule grillée devient noire à l'intérieur ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "ampoule",
   "filament",
   "tungstene",
   "electricite",
   "devenir"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_electricite_1573",
  "question": "Pourquoi le sèche-cheveux sent le brûlé au démarrage ?",
  "category": "objets_quotidien",
  "subTheme": "objets_electricite",
  "keywords": [
   "poussiere",
   "resistance",
   "chaleur",
   "seche-cheveux",
   "sentir",
   "seche-cheveu"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_maison_1450",
  "question": "Comment la clé ouvre la porte ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "serrure",
   "cle",
   "mecanisme",
   "goupille",
   "ouvrir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1451",
  "question": "Pourquoi la fenêtre est transparente ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "verre",
   "lumiere",
   "transparence",
   "materiau",
   "etre",
   "fenetre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1452",
  "question": "Comment le chauffage fait du chaud ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "radiateur",
   "chaleur",
   "energie",
   "convection",
   "faire",
   "chauffage"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_maison_1453",
  "question": "Pourquoi le plancher grince ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "bois",
   "friction",
   "maison",
   "materiau",
   "plancher"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1454",
  "question": "Comment la cheminée aspire la fumée ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "fumee",
   "chaleur",
   "conduit",
   "air",
   "densite",
   "aspirer",
   "cheminee"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_maison_1455",
  "question": "Comment la sonnette fait du bruit ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "electricite",
   "circuit",
   "vibration",
   "electroaimant",
   "faire",
   "sonnette"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1456",
  "question": "Pourquoi le tapis glisse pas ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "frottement",
   "adherence",
   "stabilite",
   "matiere",
   "glisser",
   "tapis"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1457",
  "question": "Comment le volet monte tout seul ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "moteur",
   "electricite",
   "energie",
   "mouvement",
   "monter",
   "volet"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1458",
  "question": "Pourquoi le miroir montre mon visage ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "lumiere",
   "reflexion",
   "miroir",
   "rayon"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1459",
  "question": "Pourquoi la gouttière garde l'eau ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "gouttiere",
   "eau",
   "gravite",
   "evacuation",
   "garder"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1460",
  "question": "Comment l'horloge avance toute seule ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "pile",
   "moteur",
   "electricite",
   "engrenage",
   "avancer",
   "horloge"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1461",
  "question": "Pourquoi la porte claque avec le vent ? ",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "vent",
   "porte",
   "pression",
   "air",
   "mouvement"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1462",
  "question": "Comment la chaise tient sur quatre pieds ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "equilibre",
   "structure",
   "poids",
   "stabilite",
   "tenir",
   "chaise"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1463",
  "question": "Pourquoi le toit est en pente ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "toit",
   "pluie",
   "gravite",
   "evacuation",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1464",
  "question": "Comment le plafond tient au-dessus de nous ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "structure",
   "poutre",
   "mur",
   "poids",
   "tenir",
   "plafond"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1465",
  "question": "Comment la peinture sèche sur le mur ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "peinture",
   "evaporation",
   "solide",
   "liquide"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1466",
  "question": "Comment le canapé est si mou ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "mousse",
   "pression",
   "alveole",
   "elasticite",
   "etre",
   "canape"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1467",
  "question": "Pourquoi l'escalier ne bouge pas ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "escalier",
   "fixation",
   "immobilite",
   "structure",
   "bouger"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1574",
  "question": "Pourquoi le radiateur fait des bruits de claquement ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "radiateur",
   "metal",
   "chaleur",
   "dilatation",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_maison_1575",
  "question": "Pourquoi la vitre pleure de l'eau en hiver ?",
  "category": "objets_quotidien",
  "subTheme": "objets_maison",
  "keywords": [
   "condensation",
   "vapeur",
   "liquide",
   "temperature",
   "pleurer",
   "vitre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1468",
  "question": "Pourquoi le plastique fond au feu ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "plastique",
   "chaleur",
   "fusion",
   "molecule"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_materiaux_1469",
  "question": "Comment on fabrique le verre ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "sable",
   "chaleur",
   "fusion",
   "silice",
   "fabriquer",
   "verre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1470",
  "question": "Pourquoi le bois flotte sur l'eau ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "bois",
   "eau",
   "flottaison",
   "densite",
   "flotter"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1471",
  "question": "Pourquoi le fer rouille dehors ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "fer",
   "rouille",
   "oxydation",
   "eau",
   "oxygene",
   "rouiller"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1472",
  "question": "Comment le papier est fait avec du bois ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "bois",
   "cellulose",
   "pate",
   "fibre",
   "etre",
   "papier"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1473",
  "question": "Pourquoi le caoutchouc rebondit ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "caoutchouc",
   "elasticite",
   "energie",
   "matiere"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1474",
  "question": "Pourquoi le carton est plus dur que le papier ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "carton",
   "papier",
   "structure",
   "epaisseur",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1475",
  "question": "Comment on tord le métal ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "metal",
   "chaleur",
   "deformation",
   "malleable"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_materiaux_1476",
  "question": "Pourquoi la pierre est très lourde ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "matiere",
   "densite",
   "masse",
   "atome",
   "etre",
   "pierre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1477",
  "question": "Comment le coton devient un tissu ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "coton",
   "fibre",
   "filage",
   "tissage",
   "textile",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1478",
  "question": "Pourquoi la céramique se casse vite ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "ceramique",
   "matiere",
   "fragilite",
   "choc",
   "casser"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1479",
  "question": "Comment on fait du cuir ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "cuir",
   "peau",
   "tannage",
   "matiere",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_materiaux_1480",
  "question": "Pourquoi l'aluminium brille ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "aluminium",
   "lumiere",
   "reflexion",
   "metal",
   "briller"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1481",
  "question": "Comment la mousse est pleine d'air ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "matiere",
   "bulle",
   "air",
   "alveole",
   "etre",
   "mousse"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1482",
  "question": "Pourquoi le tissu se déchire ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "tissu",
   "fibre",
   "tension",
   "rupture"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1483",
  "question": "Comment on fabrique les planches de bois ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "bois",
   "scierie",
   "arbre",
   "decoupe",
   "fabriquer",
   "planche"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1484",
  "question": "Comment on fabrique la brique ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "argile",
   "cuisson",
   "materiau",
   "brique",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1485",
  "question": "Pourquoi le polystyrène fait du bruit ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "polystyrene",
   "friction",
   "bruit",
   "bille",
   "vibration",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1576",
  "question": "Pourquoi l'élastique craque quand on tire trop ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "elastique",
   "matiere",
   "tension",
   "rupture",
   "tirer"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_materiaux_1577",
  "question": "Pourquoi le plastique blanchit s'il plie trop ?",
  "category": "objets_quotidien",
  "subTheme": "objets_materiaux",
  "keywords": [
   "plastique",
   "matiere",
   "deformation",
   "molecule",
   "plier"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1486",
  "question": "Comment le marteau enfonce le clou ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "force",
   "pression",
   "energie",
   "matiere",
   "marteau"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_outils_1487",
  "question": "Pourquoi la vis a des rayures ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "vis",
   "filetage",
   "fixation",
   "materiau",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1488",
  "question": "Comment la perceuse fait un trou ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "perceuse",
   "rotation",
   "foret",
   "materiau",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_outils_1489",
  "question": "Pourquoi la scie a des dents ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "scie",
   "dent",
   "bois",
   "friction",
   "coupe",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_outils_1490",
  "question": "Comment la pince coupe le fil ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "pince",
   "pression",
   "levier",
   "tranchant",
   "couper"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_outils_1491",
  "question": "Pourquoi le tournevis a une forme spéciale ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "tournevis",
   "vis",
   "outil",
   "rotation",
   "forme",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1492",
  "question": "Comment le niveau sait que c'est droit ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "niveau",
   "bulle",
   "gravite",
   "horizontale",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1493",
  "question": "Pourquoi la clé à molette change de taille ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "cle",
   "mecanisme",
   "ecrou",
   "ajustement",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1494",
  "question": "Comment le mètre s'enroule tout seul ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "ressort",
   "energie",
   "tension",
   "ruban",
   "metre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1495",
  "question": "Pourquoi le papier de verre gratte ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "abrasion",
   "matiere",
   "frottement",
   "minerai",
   "gratter",
   "papier"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1496",
  "question": "Pourquoi la truelle est plate ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "truelle",
   "ciment",
   "outil",
   "construction",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1497",
  "question": "Pourquoi la meuleuse fait des étincelles ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "friction",
   "metal",
   "chaleur",
   "etincelle",
   "faire",
   "meuleuse"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_outils_1498",
  "question": "Comment le serre-joint bloque le bois ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "pression",
   "vis",
   "force",
   "mouvement",
   "bloquer",
   "serre-joint"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1499",
  "question": "Pourquoi le burin casse la pierre ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "burin",
   "pierre",
   "pression",
   "matiere",
   "casser"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_outils_1500",
  "question": "Comment la spatule bouche les trous ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "spatule",
   "enduit",
   "mastic",
   "surface"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1501",
  "question": "Pourquoi la lime enlève du métal ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "lime",
   "metal",
   "abrasion",
   "frottement",
   "enlever"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_outils_1502",
  "question": "Comment le boulon tient avec l'écrou ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "boulon",
   "ecrou",
   "filetage",
   "assemblage",
   "tenir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1578",
  "question": "Pourquoi la vis reste collée au tournevis ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "aimant",
   "magnetisme",
   "metal",
   "force",
   "rester",
   "vis"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1579",
  "question": "C'est quoi cette bulle d'eau dans le niveau ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "niveau",
   "bulle",
   "horizontal",
   "outil",
   "gravite",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_outils_1580",
  "question": "Pourquoi le papier de verre gratte si fort ?",
  "category": "objets_quotidien",
  "subTheme": "objets_outils",
  "keywords": [
   "abrasif",
   "frottement",
   "grain",
   "poncer",
   "gratter",
   "papier"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1503",
  "question": "Comment on trie la poubelle jaune ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "tri",
   "recyclage",
   "dechet",
   "materiau",
   "trier",
   "poubelle"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1504",
  "question": "Comment le camion écrase les poubelles ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "camion",
   "hydraulique",
   "compactage",
   "dechet",
   "ecraser"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1505",
  "question": "Pourquoi on sépare le verre ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "verre",
   "recyclage",
   "materiau",
   "fusion",
   "separer"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1506",
  "question": "Comment le plastique redevient neuf ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "recyclage",
   "plastique",
   "transformation",
   "matiere"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1507",
  "question": "Comment le vieux papier redevient neuf ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "recyclage",
   "cellulose",
   "papier",
   "fibre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1508",
  "question": "Pourquoi on ne jette pas les piles ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "pile",
   "pollution",
   "recyclage",
   "toxique",
   "jeter"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_recyclage_1509",
  "question": "Comment le composteur mange les épluchures ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "decomposition",
   "compost",
   "micro-organisme",
   "matiere organique",
   "humus",
   "manger",
   "composteur"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1510",
  "question": "Comment on recycle le vieux carton ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "recyclage",
   "carton",
   "cellulose",
   "transformation",
   "recycler"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1511",
  "question": "Comment on trie les déchets à l'usine ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "tri",
   "dechet",
   "usine",
   "materiau",
   "recyclage",
   "trier"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1512",
  "question": "Comment on recycle les vieux vêtements ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "recyclage",
   "vetement",
   "fibre",
   "textile",
   "recycler"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1513",
  "question": "Comment l'aimant attrape le métal ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "aimant",
   "metal",
   "force",
   "magnetisme",
   "attraper"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1514",
  "question": "Comment l'usine brûle les poubelles ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "incineration",
   "dechet",
   "combustion",
   "energie",
   "bruler",
   "usine"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_recyclage_1515",
  "question": "Pourquoi on ne jette pas l'huile dans l'évier ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "huile",
   "canalisation",
   "dechet",
   "blocage",
   "jeter"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1516",
  "question": "Pourquoi on répare au lieu de jeter ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "reparation",
   "dechet",
   "ressource",
   "durabilite",
   "reparer",
   "jeter"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1517",
  "question": "Pourquoi le plastique pollue la terre ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "plastique",
   "dechet",
   "decomposition",
   "environnement",
   "recyclage",
   "polluer"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1581",
  "question": "Pourquoi le carton taché d'huile va aux ordures ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "carton",
   "recyclage",
   "huile",
   "dechet",
   "cellulose",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1582",
  "question": "Pourquoi on écrase les bouteilles pour la poubelle ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "recyclage",
   "volume",
   "dechet",
   "compression",
   "ecraser",
   "bouteille"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1583",
  "question": "Pourquoi séparer le verre vert du transparent ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "verre",
   "recyclage",
   "couleur",
   "tri",
   "separer"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1584",
  "question": "Pourquoi ce bouchon reste accroché à la bouteille ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "recyclage",
   "plastique",
   "tri",
   "bouchon",
   "rester"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_recyclage_1585",
  "question": "Pourquoi les piles ont une poubelle spéciale en magasin ?",
  "category": "objets_quotidien",
  "subTheme": "objets_recyclage",
  "keywords": [
   "pile",
   "recyclage",
   "metal",
   "pollution",
   "dechet",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_salle_de_bain_1518",
  "question": "Comment la baignoire se vide si vite ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "gravite",
   "tuyau",
   "ecoulement",
   "canalisation",
   "baignoire"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1519",
  "question": "Comment le robinet mélange l'eau chaude ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "robinet",
   "melange",
   "temperature",
   "conduite",
   "melanger"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1520",
  "question": "Pourquoi le savon fait des bulles ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "savon",
   "bulle",
   "air",
   "molecule",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1521",
  "question": "Pourquoi le miroir fait de la buée ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "vapeur",
   "condensation",
   "temperature",
   "changement d etat",
   "faire",
   "miroir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1522",
  "question": "Comment la chasse d'eau nettoie les toilettes ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "reservoir",
   "gravite",
   "siphonage",
   "evacuation",
   "chasser",
   "chasse"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_salle_de_bain_1523",
  "question": "Comment le dentifrice nettoie les dents ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "hygiene",
   "dentifrice",
   "brossage",
   "email"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1524",
  "question": "Pourquoi la brosse à dents a des poils ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "hygiene",
   "dent",
   "nettoyage",
   "brosse",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1525",
  "question": "Comment la douche fait de la pluie ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "pression",
   "pommeau",
   "eau",
   "tuyau",
   "faire",
   "douche"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1526",
  "question": "Pourquoi le rideau de douche colle à la peau ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "air",
   "pression",
   "douche",
   "physique",
   "coller",
   "rideau"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1527",
  "question": "Comment la ventouse débouche le lavabo ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "pression",
   "ventouse",
   "canalisation",
   "force"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1528",
  "question": "Pourquoi le coupe-ongles coupe sans ciseaux ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "pression",
   "lame",
   "levier",
   "matiere",
   "couper",
   "coupe-ongle"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_salle_de_bain_1529",
  "question": "Pourquoi le coton-tige est doux ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "coton",
   "fibre",
   "matiere",
   "douceur",
   "etre",
   "coton-tige"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_salle_de_bain_1530",
  "question": "Comment le papier toilette se dissout dans l'eau ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "fibre",
   "cellulose",
   "eau",
   "desintegration",
   "papier"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1531",
  "question": "Pourquoi le rasoir enlève les poils ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "lame",
   "poil",
   "coupe",
   "acier",
   "enlever",
   "rasoir"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_salle_de_bain_1532",
  "question": "Comment la brosse démêle les cheveux ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "brosse",
   "cheveux",
   "noeud",
   "friction"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1586",
  "question": "Pourquoi les couleurs du dentifrice restent séparées ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "dentifrice",
   "pression",
   "viscosite",
   "tube",
   "rester",
   "couleur"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1587",
  "question": "Pourquoi le miroir s'efface quand je me douche ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "vapeur",
   "condensation",
   "temperature",
   "liquide",
   "miroir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1588",
  "question": "Pourquoi le vieux savon craquèle en petits morceaux ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "savon",
   "evaporation",
   "deshydratation",
   "matiere"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1589",
  "question": "Pourquoi le rideau de douche se colle sur moi ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "pression",
   "air",
   "mouvement",
   "physique",
   "coller",
   "rideau"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_salle_de_bain_1590",
  "question": "Pourquoi la serviette humide sent mauvais le lendemain ?",
  "category": "objets_quotidien",
  "subTheme": "objets_salle_de_bain",
  "keywords": [
   "bacterie",
   "humidite",
   "odeur",
   "tissu",
   "sentir",
   "serviette"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1533",
  "question": "Comment le détecteur de fumée sent le feu ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "detecteur",
   "fumee",
   "capteur",
   "particule",
   "sentir"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_securite_1534",
  "question": "Pourquoi la ceinture de sécurité bloque ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "securite",
   "mouvement",
   "inertie",
   "mecanisme",
   "bloquer",
   "ceinture"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1535",
  "question": "Comment l'extincteur fait de la mousse ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "extincteur",
   "pression",
   "mousse",
   "gaz",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_securite_1536",
  "question": "Pourquoi l'alarme fait autant de bruit ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "alarme",
   "bruit",
   "securite",
   "alerte",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_securite_1537",
  "question": "Comment le casque protège la tête ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "casque",
   "securite",
   "impact",
   "protection",
   "proteger"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1538",
  "question": "Pourquoi les gilets brillent dans la nuit ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "lumiere",
   "reflexion",
   "securite",
   "visibilite",
   "briller",
   "gilet"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1539",
  "question": "Comment la caméra voit dans le noir ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "camera",
   "infrarouge",
   "lumiere",
   "capteur",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1540",
  "question": "Comment le cadenas reste fermé ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "cadenas",
   "mecanisme",
   "goupille",
   "verrouillage",
   "rester"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1541",
  "question": "Pourquoi le passage à niveau se ferme-t-il ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "train",
   "barriere",
   "securite",
   "capteur",
   "avoir",
   "passage"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_securite_1542",
  "question": "Comment le code ouvre le coffre-fort ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "verrou",
   "combinaison",
   "mecanisme",
   "securite",
   "ouvrir",
   "code"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1543",
  "question": "Comment l'airbag se gonfle si vite ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "airbag",
   "choc",
   "gaz",
   "capteur",
   "securite",
   "gonfler"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_securite_1544",
  "question": "Pourquoi la bouée flotte sur l'eau ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "flottaison",
   "air",
   "densite",
   "poussee d archimede",
   "flotter",
   "bouee"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1545",
  "question": "Comment les lunettes protègent les yeux ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "protection",
   "verre",
   "barriere",
   "securite",
   "proteger",
   "lunette"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1546",
  "question": "Pourquoi le sifflet fait du bruit au loin ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "son",
   "vibration",
   "air",
   "sifflet",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1547",
  "question": "Comment le feu rouge sait quand s'allumer ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "feu",
   "capteur",
   "circulation",
   "ordinateur",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1591",
  "question": "Pourquoi ce boîtier au plafond clignote en rouge ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "detecteur",
   "fumee",
   "signal",
   "securite",
   "electricite",
   "clignoter",
   "boitier"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1592",
  "question": "Pourquoi bloquer la prise avec un bouchon plastique ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "electricite",
   "securite",
   "isolant",
   "prise",
   "bloquer"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_securite_1593",
  "question": "C'est quoi ce bout de caoutchouc derrière la porte ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "butee",
   "caoutchouc",
   "protection",
   "choc",
   "etre",
   "bout"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1594",
  "question": "Pourquoi la table basse a des coins mous ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "protection",
   "securite",
   "choc",
   "impact",
   "avoir",
   "table"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_securite_1595",
  "question": "Pourquoi je peux toucher la vitre du four allumé ?",
  "category": "objets_quotidien",
  "subTheme": "objets_securite",
  "keywords": [
   "four",
   "vitre",
   "isolation",
   "securite",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_vetements_1548",
  "question": "Comment la fermeture éclair s'accroche ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "fermeture",
   "dent",
   "curseur",
   "mecanique",
   "accrocher"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1549",
  "question": "Pourquoi la laine gratte la peau ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "laine",
   "fibre",
   "peau",
   "irritation",
   "gratter"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1550",
  "question": "Comment le bouton ferme la chemise ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "bouton",
   "boutonniere",
   "mecanique",
   "fixation",
   "fermer"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1551",
  "question": "Pourquoi les chaussettes glissent sans chaussures ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "adherence",
   "frottement",
   "surface",
   "tissu",
   "glisser",
   "chaussette"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1552",
  "question": "Comment l'imperméable repousse la pluie ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "impermeable",
   "tissu",
   "eau",
   "hydrophobe",
   "repousser"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1553",
  "question": "Pourquoi l'élastique serre le pantalon ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "elastique",
   "matiere",
   "force",
   "pression"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1554",
  "question": "Comment le scratch colle tout seul ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "scratch",
   "adherence",
   "crochet",
   "boucle",
   "coller"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1555",
  "question": "Pourquoi le manteau garde la chaleur ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "chaleur",
   "isolant",
   "temperature",
   "air",
   "garder",
   "manteau"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1556",
  "question": "Pourquoi les chaussures ont des semelles dures ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "chaussure",
   "protection",
   "semelle",
   "pied",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1557",
  "question": "Pourquoi les lacets se défont-ils ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "frottement",
   "noeud",
   "mouvement",
   "physique",
   "lacet"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1558",
  "question": "Comment l'aiguille accroche les tissus entre eux ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "couture",
   "aiguille",
   "fil",
   "assemblage",
   "accrocher"
  ],
  "isSensitive": true
 },
 {
  "id": "objets_vetements_1559",
  "question": "Comment on fabrique les t-shirts ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "coton",
   "fibre",
   "tissage",
   "couture",
   "fabriquer",
   "t-shirt"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1560",
  "question": "Pourquoi les poches sont à l'intérieur ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "poche",
   "vetement",
   "rangement",
   "couture",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1561",
  "question": "Comment les couleurs tiennent au lavage ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "teinture",
   "fibre",
   "chimie",
   "lavage",
   "tenir",
   "couleur"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1562",
  "question": "Pourquoi le pyjama est doux ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "tissu",
   "fibre",
   "coton",
   "textile",
   "etre",
   "pyjama"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1563",
  "question": "Pourquoi les gants ont des doigts ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "main",
   "chaleur",
   "mouvement",
   "protection",
   "avoir",
   "gant"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1564",
  "question": "Pourquoi l'écharpe est très longue ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "vetement",
   "chaleur",
   "tissu",
   "isolation",
   "etre",
   "echarpe"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1596",
  "question": "Pourquoi le scratch de ma chaussure ne colle plus ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "scratch",
   "adherence",
   "micro-crochet",
   "fibre",
   "coller"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1597",
  "question": "Pourquoi la fermeture éclair se coince toujours ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "fermeture",
   "tissu",
   "curseur",
   "mecanique"
  ],
  "isSensitive": false
 },
 {
  "id": "objets_vetements_1598",
  "question": "Pourquoi mon pull fait des étincelles en l'enlevant ?",
  "category": "objets_quotidien",
  "subTheme": "objets_vetements",
  "keywords": [
   "electricite",
   "frottement",
   "matiere",
   "charge",
   "faire",
   "pull"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1599",
  "question": "Pourquoi les arbres sont-ils si hauts ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "soleil",
   "feuille",
   "photosynthese",
   "croissance",
   "arbre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1600",
  "question": "Est-ce que les arbres dorment la nuit ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "arbre",
   "nuit",
   "soleil",
   "repos",
   "photosynthese",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1601",
  "question": "Pourquoi l'écorce des arbres est ridée ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "arbre",
   "ecorce",
   "croissance",
   "tronc",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1602",
  "question": "Comment l'eau monte tout en haut des feuilles ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "eau",
   "feuille",
   "racine",
   "xyleme",
   "seve",
   "evaporation",
   "monter"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1603",
  "question": "Est-ce que les arbres ont mal quand on coupe une branche ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "arbre",
   "douleur",
   "biologie",
   "systeme nerveux",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1604",
  "question": "Pourquoi certains arbres restent verts en hiver ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "conifere",
   "aiguille",
   "cire",
   "hiver",
   "rester"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1605",
  "question": "Comment on connaît l'âge d'un arbre ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "arbre",
   "age",
   "cerne",
   "tronc",
   "croissance",
   "connaitre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1606",
  "question": "Est-ce que les arbres se parlent entre eux ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "arbre",
   "racine",
   "champignon",
   "symbiose",
   "reseau",
   "parler"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1607",
  "question": "Pourquoi le vent ne fait pas tomber l'arbre ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "racine",
   "sol",
   "stabilite",
   "vent",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1608",
  "question": "Est-ce qu'un arbre peut vivre pour toujours ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "arbre",
   "vie",
   "biologie",
   "nature",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1609",
  "question": "Pourquoi les feuilles tombent quand il y a du vent ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "vent",
   "feuille",
   "branche",
   "petiole",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1610",
  "question": "Où vont les arbres quand ils meurent ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "decomposition",
   "matiere organique",
   "nutriment",
   "foret",
   "aller",
   "arbre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1611",
  "question": "Pourquoi le tronc est dur et les feuilles molles ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "bois",
   "feuille",
   "tronc",
   "lignine",
   "photosynthese",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1612",
  "question": "Est-ce que les arbres respirent comme nous ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "arbre",
   "air",
   "photosynthese",
   "oxygene",
   "feuille",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1613",
  "question": "Pourquoi certains arbres ont des aiguilles ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "conifere",
   "aiguille",
   "feuille",
   "evaporation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1614",
  "question": "Comment un arbre peut pousser dans un rocher ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "racine",
   "fissure",
   "minerai",
   "roche",
   "pouvoir",
   "arbre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1615",
  "question": "Est-ce que les arbres transpirent ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "arbre",
   "feuille",
   "eau",
   "evapotranspiration"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1616",
  "question": "Pourquoi les branches ne cassent pas sous la neige ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "arbre",
   "neige",
   "flexibilite",
   "poids",
   "casser",
   "branche"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1617",
  "question": "Comment la sève sort de l'arbre ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "seve",
   "arbre",
   "ecorce",
   "vaisseau",
   "sortir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_arbres_1618",
  "question": "Est-ce que les arbres ont besoin de lumière pour grandir ?",
  "category": "plantes",
  "subTheme": "plantes_arbres",
  "keywords": [
   "soleil",
   "feuille",
   "photosynthese",
   "croissance",
   "avoir",
   "arbre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1619",
  "question": "Pourquoi les roses ont des épines ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "rose",
   "epine",
   "defense",
   "plante",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1620",
  "question": "Pourquoi les orties piquent quand on les touche ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "ortie",
   "poil",
   "irritation",
   "defense",
   "piquer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1621",
  "question": "Est-ce que les plantes peuvent empoisonner les insectes ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "defense",
   "toxine",
   "feuille",
   "insecte",
   "pouvoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1622",
  "question": "Pourquoi certaines feuilles sentent mauvais quand on les frotte ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "defense",
   "huile",
   "odeur",
   "repulsif",
   "plante",
   "sentir",
   "frotte"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1623",
  "question": "Comment les plantes se protègent du soleil ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "soleil",
   "feuille",
   "protection",
   "evaporation",
   "proteger",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1624",
  "question": "Pourquoi le cactus a des piquants à la place des feuilles ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "cactus",
   "epine",
   "adaptation",
   "eau",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1625",
  "question": "Est-ce que les plantes peuvent faire mal aux animaux ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "defense",
   "epine",
   "irritation",
   "botanique",
   "pouvoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1626",
  "question": "Pourquoi certains fruits ne sont pas mangeables ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "toxine",
   "defense",
   "plante",
   "danger",
   "survie",
   "etre",
   "fruit"
  ],
  "isSensitive": true
 },
 {
  "id": "plantes_defense_1627",
  "question": "Comment les plantes se défendent sans pouvoir fuir ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "epine",
   "defense",
   "toxine",
   "botanique",
   "pouvoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1628",
  "question": "Est-ce que les plantes ont une carapace ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "epine",
   "defense",
   "protection",
   "botanique",
   "avoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1629",
  "question": "Pourquoi la peau des châtaignes pique ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "chataigne",
   "bogue",
   "protection",
   "defense",
   "piquer",
   "peau"
  ],
  "isSensitive": true
 },
 {
  "id": "plantes_defense_1630",
  "question": "Est-ce que les plantes crient quand on les arrache ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "plante",
   "bruit",
   "biologie",
   "son",
   "crier"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1631",
  "question": "Pourquoi certaines plantes se referment quand on les touche ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "sensibilite",
   "feuille",
   "pression",
   "reaction",
   "toucher",
   "touche"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1632",
  "question": "Comment les fleurs protègent leur nectar ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "petale",
   "nectar",
   "insecte",
   "fleur",
   "proteger"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1633",
  "question": "Pourquoi certaines sèves collent aux doigts ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "seve",
   "resine",
   "cicatrisation",
   "protection",
   "coller"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1634",
  "question": "Est-ce que les plantes peuvent se cacher ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "defense",
   "sensitive",
   "mouvement",
   "survie",
   "pouvoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1635",
  "question": "Pourquoi le piment brûle la bouche ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "capsaicine",
   "piment",
   "recepteur",
   "chaleur",
   "bruler",
   "bouche"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1636",
  "question": "Pourquoi certaines plantes ont un très mauvais goût ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "defense",
   "gout",
   "plante",
   "survie",
   "avoir",
   "tre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1637",
  "question": "Est-ce que des insectes protègent les plantes ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "insecte",
   "plante",
   "predateur",
   "auxiliaire",
   "proteger"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_defense_1638",
  "question": "Pourquoi certaines feuilles sont couvertes de poils ?",
  "category": "plantes",
  "subTheme": "plantes_defense",
  "keywords": [
   "feuille",
   "poil",
   "protection",
   "evaporation",
   "plante",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1639",
  "question": "Pourquoi les fleurs ont des couleurs différentes ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "couleur",
   "insecte",
   "pollinisation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1640",
  "question": "Pourquoi les fleurs sentent bon ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "odeur",
   "insecte",
   "pollinisation",
   "nectar",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1641",
  "question": "Pourquoi les fleurs se ferment le soir ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "lumiere",
   "nuit",
   "protection",
   "fermer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1642",
  "question": "Comment les abeilles trouvent le sucre dans les fleurs ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "abeille",
   "fleur",
   "nectar",
   "sucre",
   "trouver"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1643",
  "question": "Pourquoi les fleurs perdent leurs pétales ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "petale",
   "cycle",
   "graine",
   "perdre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1644",
  "question": "Est-ce que les fleurs voient le soleil ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "soleil",
   "lumiere",
   "plante",
   "heliotropisme",
   "voir",
   "fleur"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1645",
  "question": "Pourquoi les fleurs fanent si on les coupe ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "racine",
   "seve",
   "tige",
   "couper"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1646",
  "question": "Comment une fleur devient un fruit ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "fruit",
   "pollen",
   "graine",
   "fecondation",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1647",
  "question": "À quoi servent les pétales des fleurs ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "petale",
   "pollinisation",
   "fleur",
   "insecte",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1648",
  "question": "Est-ce que les fleurs boivent par leurs pétales ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "racine",
   "tige",
   "eau",
   "absorption",
   "boire",
   "fleur"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1649",
  "question": "Pourquoi le milieu des fleurs est jaune ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "pollen",
   "fleur",
   "insecte",
   "reproduction",
   "etre",
   "milieu"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1650",
  "question": "Comment les fleurs fabriquent leur parfum ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "odeur",
   "insecte",
   "petale",
   "pollinisation",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1651",
  "question": "Pourquoi il y a de la poussière jaune sur les fleurs ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "pollen",
   "fleur",
   "reproduction",
   "insecte",
   "avoir",
   "poussiere"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1652",
  "question": "Est-ce que toutes les plantes font des fleurs ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "graine",
   "reproduction",
   "angiosperme",
   "spore",
   "faire",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1653",
  "question": "Pourquoi les fleurs se tournent vers le soleil ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "soleil",
   "lumiere",
   "croissance",
   "heliotropisme",
   "tourner",
   "fleur"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1654",
  "question": "Combien de temps dure la vie d'une fleur ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "cycle",
   "vie",
   "graine",
   "durer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1655",
  "question": "Pourquoi les boutons de fleurs sont fermés ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "bouton",
   "protection",
   "eclosion",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1656",
  "question": "Comment une fleur sort de la terre ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "graine",
   "germination",
   "tige",
   "racine",
   "pousser",
   "sortir",
   "fleur"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1657",
  "question": "Pourquoi certaines fleurs ont des formes bizarres ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "pollinisation",
   "insecte",
   "fleur",
   "reproduction",
   "avoir",
   "forme"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fleurs_1658",
  "question": "Est-ce que les fleurs dorment ?",
  "category": "plantes",
  "subTheme": "plantes_fleurs",
  "keywords": [
   "fleur",
   "soleil",
   "lumiere",
   "petale",
   "rythme",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1659",
  "question": "Pourquoi les tomates sont rouges ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "tomate",
   "couleur",
   "lycopene",
   "maturite",
   "pigment",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1660",
  "question": "Comment la fraise a ses graines dehors ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "fraise",
   "graine",
   "akene",
   "botanique",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1661",
  "question": "Pourquoi les pommes ont des pépins ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "pomme",
   "pepin",
   "graine",
   "reproduction",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "plantes_fruits_legumes_1662",
  "question": "Pourquoi l'oignon fait pleurer ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "oignon",
   "gaz",
   "larme",
   "acide",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "plantes_fruits_legumes_1663",
  "question": "Comment les pastèques deviennent si grosses ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "racine",
   "eau",
   "photosynthese",
   "croissance",
   "devenir",
   "pasteque"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1664",
  "question": "Pourquoi la banane est courbée ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "banane",
   "croissance",
   "gravite",
   "soleil",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1665",
  "question": "Est-ce que la citrouille est un fruit ou un légume ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "botanique",
   "fruit",
   "graine",
   "fleur",
   "etre",
   "citrouille"
  ],
  "isSensitive": true
 },
 {
  "id": "plantes_fruits_legumes_1666",
  "question": "Pourquoi les pommes de terre poussent sous la terre ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "tubercule",
   "racine",
   "amidon",
   "plante",
   "pousser",
   "pomme"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1667",
  "question": "Comment le jus arrive à l'intérieur de l'orange ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "racine",
   "eau",
   "fructification",
   "cellule",
   "arriver",
   "jus"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1668",
  "question": "Pourquoi les cerises poussent par deux ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "cerise",
   "fleur",
   "botanique",
   "fructification",
   "pousser"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1669",
  "question": "Pourquoi le melon a des graines au milieu ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "graine",
   "melon",
   "reproduction",
   "plante",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1670",
  "question": "Comment les petits pois s'alignent dans la cosse ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "pois",
   "cosse",
   "croissance",
   "graine"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1671",
  "question": "Pourquoi les carottes sont orange ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "carotte",
   "pigment",
   "beta-carotene",
   "racine",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1672",
  "question": "Est-ce que les plantes mangent leurs propres fruits ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "plante",
   "fruit",
   "graine",
   "reproduction",
   "manger"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1673",
  "question": "Pourquoi les pêches ont des poils ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "peche",
   "duvet",
   "protection",
   "plante",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1674",
  "question": "Comment les ananas poussent sur la plante ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "ananas",
   "plante",
   "fruit",
   "inflorescence",
   "pousser"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1675",
  "question": "Pourquoi les citrons sont acides ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "citron",
   "acide",
   "saveur",
   "ph",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1676",
  "question": "Est-ce que les légumes respirent dans le frigo ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "respiration",
   "plante",
   "cellule",
   "metabolisme",
   "respirer",
   "legume"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1677",
  "question": "Pourquoi le raisin pousse en grappes ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "vigne",
   "grappe",
   "baie",
   "botanique",
   "pousser",
   "raisin"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_fruits_legumes_1678",
  "question": "Comment les noix deviennent dures ?",
  "category": "plantes",
  "subTheme": "plantes_fruits_legumes",
  "keywords": [
   "noix",
   "coque",
   "lignine",
   "protection",
   "croissance",
   "devenir",
   "noi"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1679",
  "question": "Pourquoi les graines sont si petites ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "dissemination",
   "vent",
   "croissance",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1680",
  "question": "Comment une plante rentre dans une graine ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "embryon",
   "nutriment",
   "germination",
   "planter",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1681",
  "question": "Pourquoi les graines ont besoin d'eau pour sortir ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "eau",
   "germination",
   "croissance",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1682",
  "question": "Comment les graines voyagent sans jambes ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "vent",
   "animal",
   "dissemination",
   "voyager"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1683",
  "question": "Pourquoi le pissenlit s'envole quand on souffle ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "pissenlit",
   "graine",
   "vent",
   "dissemination",
   "souffler"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1684",
  "question": "Est-ce que les graines peuvent mourir ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "germe",
   "vie",
   "temperature",
   "cellule",
   "pouvoir",
   "graine"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1685",
  "question": "Pourquoi certaines graines collent aux vêtements ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "crochet",
   "deplacement",
   "nature",
   "coller"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1686",
  "question": "Comment les graines savent qu'il faut pousser ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "germe",
   "eau",
   "croissance",
   "embryon",
   "savoir",
   "graine"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1687",
  "question": "Est-ce qu'on peut faire pousser une graine dans son ventre ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "digestion",
   "graine",
   "germination",
   "biologie",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1688",
  "question": "Pourquoi les graines n'ont pas la même forme ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "dispersion",
   "adaptation",
   "nature",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1689",
  "question": "Combien de graines il y a dans un arbre ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "arbre",
   "graine",
   "reproduction",
   "nature",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1690",
  "question": "Pourquoi les graines flottent parfois sur l'eau ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "flottaison",
   "densite",
   "poussee",
   "flotter"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1691",
  "question": "Est-ce que toutes les graines se mangent ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "comestible",
   "toxicite",
   "securite",
   "manger"
  ],
  "isSensitive": true
 },
 {
  "id": "plantes_graines_1692",
  "question": "Combien de temps une graine peut rester endormie ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "germination",
   "dormance",
   "embryon",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1693",
  "question": "Pourquoi on plante les graines au printemps ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "printemps",
   "graine",
   "germination",
   "soleil",
   "planter"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1694",
  "question": "Comment la racine sort de la graine en premier ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "racine",
   "eau",
   "germination",
   "sortir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1695",
  "question": "Pourquoi les graines ont besoin de terre ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "germe",
   "nutriment",
   "racine",
   "terreau",
   "avoir",
   "graine"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1696",
  "question": "Est-ce que les graines respirent sous la terre ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "oxygene",
   "germination",
   "terre",
   "respiration",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_graines_1697",
  "question": "Pourquoi le maïs éclate avec la chaleur ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "mais",
   "chaleur",
   "vapeur",
   "pression"
  ],
  "isSensitive": true
 },
 {
  "id": "plantes_graines_1698",
  "question": "Comment les graines traversent le corps des animaux ?",
  "category": "plantes",
  "subTheme": "plantes_graines",
  "keywords": [
   "graine",
   "digestion",
   "excretion",
   "dissemination",
   "traverser"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1699",
  "question": "Pourquoi faut-il arroser les plantes ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "eau",
   "racine",
   "nutriment",
   "photosynthese",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1700",
  "question": "Pourquoi l'herbe est verte ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "chlorophylle",
   "soleil",
   "plante",
   "couleur",
   "etre",
   "herbe"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1701",
  "question": "Est-ce que les plantes aiment la musique ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "plante",
   "vibration",
   "biologie",
   "son",
   "aimer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1702",
  "question": "Pourquoi les mauvaises herbes poussent plus vite ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "croissance",
   "racine",
   "nutriment",
   "adaptation",
   "pousser",
   "herbe"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1703",
  "question": "Comment les plantes grimpent sur les murs ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "vrille",
   "crampon",
   "support",
   "thigmotropisme",
   "grimper",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1704",
  "question": "Pourquoi faut-il enlever les feuilles mortes ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "jardinage",
   "feuille",
   "croissance",
   "sante",
   "enlever"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1705",
  "question": "Pourquoi on met de l'engrais aux plantes ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "engrais",
   "nutriment",
   "croissance",
   "terre",
   "minerai",
   "mettre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1706",
  "question": "Pourquoi le gazon ne devient pas un arbre ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "herbe",
   "arbre",
   "bois",
   "botanique",
   "devenir",
   "gazon"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1707",
  "question": "Comment les vers de terre aident les plantes ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "vers de terre",
   "sol",
   "nutriment",
   "racine",
   "aider",
   "terre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1708",
  "question": "Pourquoi y a-t-il des insectes dans la terre ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "insecte",
   "terre",
   "nutriment",
   "sol",
   "decomposeur"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1709",
  "question": "Est-ce que les plantes ont soif en été ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "eau",
   "racine",
   "chaleur",
   "evaporation",
   "avoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1710",
  "question": "Pourquoi on met du terreau dans les pots ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "terreau",
   "racine",
   "nutriment",
   "croissance",
   "mettre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1711",
  "question": "Comment les plantes font pour ne pas s'emmêler ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "croissance",
   "lumiere",
   "tige",
   "racine",
   "faire",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1712",
  "question": "Pourquoi doit-on changer les plantes de pot ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "racine",
   "croissance",
   "rempotage",
   "nutriment",
   "changer",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1713",
  "question": "Pourquoi les feuilles mouillées brillent ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "lumiere",
   "reflexion",
   "eau",
   "feuille",
   "mouiller"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1714",
  "question": "Comment les plantes poussent à travers le goudron ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "plante",
   "goudron",
   "croissance",
   "fissure",
   "pousser"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1715",
  "question": "Pourquoi on doit couper l'herbe souvent ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "pelouse",
   "croissance",
   "tonte",
   "vegetal",
   "devoir",
   "herbe"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1716",
  "question": "Est-ce que les plantes peuvent changer de place ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "racine",
   "sol",
   "plante",
   "fixation",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1717",
  "question": "Pourquoi les plantes ont besoin d'espace ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "racine",
   "nutriment",
   "lumiere",
   "croissance",
   "avoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_jardin_1718",
  "question": "Comment savoir si une plante a faim ?",
  "category": "plantes",
  "subTheme": "plantes_jardin",
  "keywords": [
   "feuille",
   "eau",
   "racine",
   "terre",
   "savoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1719",
  "question": "Est-ce qu'il y a des plantes sous la mer ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "algue",
   "ocean",
   "photosynthese",
   "lumiere",
   "avoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1720",
  "question": "Comment les plantes poussent dans le désert ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "desert",
   "eau",
   "racine",
   "xerophyte",
   "survie",
   "pousser",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1721",
  "question": "Pourquoi les plantes de la jungle sont géantes ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "jungle",
   "lumiere",
   "croissance",
   "photosynthese",
   "etre",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1722",
  "question": "Est-ce que les plantes mangent des mouches ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "plantes carnivore",
   "nutriment",
   "insecte",
   "photosynthese",
   "manger",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1723",
  "question": "Comment les plantes survivent là où il neige ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "dormance",
   "froid",
   "neige",
   "protection",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1724",
  "question": "Est-ce qu'il y a des plantes sur d'autres planètes ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "espace",
   "vie",
   "plante",
   "astronomie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1725",
  "question": "Pourquoi certaines plantes vivent sur d'autres arbres ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "epiphyte",
   "lumiere",
   "support",
   "photosynthese",
   "vivre",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1726",
  "question": "Comment les algues tiennent sous l'eau ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "algue",
   "crampon",
   "rocher",
   "fixation",
   "tenir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1727",
  "question": "Pourquoi les plantes de montagne sont toutes petites ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "altitude",
   "climat",
   "adaptation",
   "vent",
   "etre",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1728",
  "question": "Est-ce que les arbres existent partout sur Terre ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "climat",
   "vegetation",
   "besoin",
   "environnement",
   "exister",
   "arbre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1729",
  "question": "Comment les plantes respirent dans l'eau ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "oxygene",
   "eau",
   "plante",
   "respiration",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1730",
  "question": "À quoi servent les grandes forêts ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "foret",
   "oxygene",
   "biodiversite",
   "photosynthese",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1731",
  "question": "Est-ce que les plantes peuvent vivre dans le noir ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "lumiere",
   "photosynthese",
   "energie",
   "plante",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1732",
  "question": "Est-ce que les plantes poussent dans la glace ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "glace",
   "racine",
   "froid",
   "sol",
   "pousser",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1733",
  "question": "Pourquoi certaines plantes flottent sur les étangs ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "flottaison",
   "feuille",
   "tissu vegetal",
   "air",
   "flotter",
   "etang"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1734",
  "question": "Quelle est la plus grande plante du monde ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "sequoia",
   "arbre",
   "vegetal",
   "hauteur",
   "etre",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1735",
  "question": "Pourquoi certaines plantes poussent dans les cailloux ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "racine",
   "roche",
   "minerai",
   "adaptation",
   "pousser",
   "caillou"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1736",
  "question": "Pourquoi les arbres tropicaux restent verts ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "chlorophylle",
   "climat",
   "feuillage",
   "photosynthese",
   "rester",
   "arbre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1737",
  "question": "Est-ce que les forêts se parlent entre elles ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "arbre",
   "racine",
   "champignon",
   "echange",
   "foret",
   "parler"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_monde_1738",
  "question": "Comment les plantes sont arrivées sur les îles ?",
  "category": "plantes",
  "subTheme": "plantes_monde",
  "keywords": [
   "graine",
   "vent",
   "ocean",
   "dispersion",
   "etre",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1739",
  "question": "Pourquoi les plantes mangent de la lumière ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "lumiere",
   "plante",
   "energie",
   "photosynthese",
   "manger"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1740",
  "question": "Comment les feuilles fabriquent de l'air ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "plante",
   "lumiere",
   "oxygene",
   "photosynthese",
   "fabriquer",
   "feuille"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1741",
  "question": "Où est la bouche des plantes ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "plante",
   "feuille",
   "stomate",
   "photosynthese",
   "etre",
   "bouche"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1742",
  "question": "Comment les plantes nettoient l'air ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "plante",
   "air",
   "oxygene",
   "dioxyde de carbone",
   "photosynthese"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1743",
  "question": "Comment le soleil aide les plantes à grandir ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "lumiere",
   "energie",
   "photosynthese",
   "croissance",
   "glucose",
   "aider",
   "soleil"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1744",
  "question": "Pourquoi les feuilles sont plates pour le soleil ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "feuille",
   "lumiere",
   "soleil",
   "energie",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1745",
  "question": "Est-ce que les plantes mangent de la terre ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "plante",
   "racine",
   "photosynthese",
   "minerai",
   "manger"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1746",
  "question": "Pourquoi les plantes meurent sans lumière ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "lumiere",
   "photosynthese",
   "energie",
   "plante",
   "mourir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1747",
  "question": "Comment les plantes transforment l'air en sucre ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "photosynthese",
   "lumiere",
   "sucre",
   "plante",
   "transformer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1748",
  "question": "Est-ce que les plantes fabriquent leur propre nourriture ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "photosynthese",
   "lumiere",
   "sucre",
   "energie",
   "fabriquer",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1749",
  "question": "C'est le soleil qui rend les feuilles vertes ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "chlorophylle",
   "feuille",
   "lumiere",
   "photosynthese",
   "etre",
   "soleil"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1750",
  "question": "Comment les feuilles captent les rayons du soleil ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "chlorophylle",
   "lumiere",
   "energie",
   "plante",
   "feuille"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1751",
  "question": "Pourquoi les plantes ne mangent pas de sandwichs ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "photosynthese",
   "soleil",
   "autotrophe",
   "energie",
   "manger",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1752",
  "question": "Est-ce que la lune aide les plantes à pousser ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "soleil",
   "lune",
   "photosynthese",
   "lumiere",
   "aider"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1753",
  "question": "Est-ce que l'ombre empêche les plantes de pousser ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "lumiere",
   "croissance",
   "plante",
   "energie",
   "pousser",
   "ombre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1754",
  "question": "Comment l'eau et le soleil se mélangent dans la feuille ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "plante",
   "feuille",
   "soleil",
   "energie",
   "photosynthese",
   "melanger",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1755",
  "question": "C'est quoi l'air que les plantes respirent ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "dioxyde de carbone",
   "oxygene",
   "photosynthese",
   "plante",
   "etre",
   "air"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1756",
  "question": "Est-ce que les plantes s'arrêtent de manger la nuit ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "plante",
   "photosynthese",
   "soleil",
   "energie",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1757",
  "question": "Comment le soleil donne des forces aux plantes ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "lumiere",
   "energie",
   "photosynthese",
   "croissance",
   "donner",
   "soleil"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_photosynthese_1758",
  "question": "Pourquoi les animaux ne mangent pas de lumière ?",
  "category": "plantes",
  "subTheme": "plantes_photosynthese",
  "keywords": [
   "energie",
   "photosynthese",
   "nutriment",
   "biologie",
   "manger",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1759",
  "question": "Pourquoi les racines sont cachées sous la terre ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "terre",
   "eau",
   "ancrage",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1760",
  "question": "Comment les racines boivent l'eau du sol ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "eau",
   "sol",
   "absorption",
   "boire"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1761",
  "question": "Pourquoi les racines sont si longues ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "sol",
   "eau",
   "nutriment",
   "ancrage",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1762",
  "question": "Est-ce que les racines peuvent casser les tuyaux ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "pression",
   "canalisation",
   "croissance",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1763",
  "question": "Comment les racines tiennent l'arbre pour ne pas tomber ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "sol",
   "ancrage",
   "stabilite",
   "tenir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1764",
  "question": "Pourquoi les racines ne montent pas vers le ciel ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "gravite",
   "sol",
   "croissance",
   "monter"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1765",
  "question": "Est-ce que les plantes ont des racines dans l'eau ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "eau",
   "nutriment",
   "absorption",
   "avoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1766",
  "question": "Comment les racines trouvent l'eau dans le noir ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "humidite",
   "hydrotropisme",
   "sol",
   "trouver"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1767",
  "question": "Pourquoi certaines racines se mangent comme les carottes ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "reserve",
   "sucre",
   "plante",
   "manger",
   "carotte"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1768",
  "question": "Est-ce que les racines continuent de pousser sous le béton ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "beton",
   "croissance",
   "pression",
   "pousser"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1769",
  "question": "Pourquoi les racines sont toutes emmêlées ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "terre",
   "eau",
   "absorption",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1770",
  "question": "Comment les racines percent la terre dure ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "croissance",
   "sol",
   "pression",
   "durer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1771",
  "question": "Est-ce que les racines s'arrêtent de pousser un jour ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "croissance",
   "sol",
   "eau",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1772",
  "question": "Pourquoi les racines sont souvent blanches ou brunes ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "terre",
   "chlorophylle",
   "lumiere",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1773",
  "question": "Est-qu'une plante meurt si on coupe ses racines ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "eau",
   "nutriment",
   "survie",
   "planter"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1774",
  "question": "Pourquoi les racines ont des petits poils ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "absorption",
   "eau",
   "nutriment",
   "sol",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1775",
  "question": "Est-ce que les racines dorment en hiver ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "hiver",
   "croissance",
   "temperature",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1776",
  "question": "Pourquoi les arbres ont des racines plus grosses que l'herbe ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "ancrage",
   "arbre",
   "stabilite",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1777",
  "question": "Comment les racines rejettent ce qu'elles n'aiment pas ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "filtration",
   "nutriment",
   "cellule",
   "aimer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_racines_1778",
  "question": "Est-ce que les racines peuvent sentir la pluie arriver ?",
  "category": "plantes",
  "subTheme": "plantes_racines",
  "keywords": [
   "racine",
   "humidite",
   "eau",
   "sol",
   "croissance",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1779",
  "question": "Pourquoi les feuilles changent de couleur en automne ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "automne",
   "feuille",
   "chlorophylle",
   "saison",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1780",
  "question": "Où vont les fleurs pendant l'hiver ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "saison",
   "racine",
   "dormance",
   "froid",
   "aller",
   "fleur"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1781",
  "question": "Pourquoi les bourgeons sortent au printemps ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "bourgeon",
   "printemps",
   "temperature",
   "croissance",
   "sortir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1782",
  "question": "Est-ce que les plantes ont froid quand il neige ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "dormance",
   "temperature",
   "isolation",
   "racine",
   "avoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1783",
  "question": "Pourquoi les arbres perdent leurs feuilles en automne ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "arbre",
   "feuille",
   "automne",
   "saison",
   "photosynthese",
   "perdre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1784",
  "question": "Comment les plantes savent que c'est le printemps ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "soleil",
   "temperature",
   "croissance",
   "photoperiode",
   "savoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1785",
  "question": "Pourquoi les herbes deviennent jaunes en été ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "herbe",
   "soleil",
   "eau",
   "chlorophylle",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1786",
  "question": "Pourquoi la sève redescend en hiver ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "seve",
   "hiver",
   "racine",
   "repos",
   "nutriment"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1787",
  "question": "Pourquoi les fruits mûrissent seulement en été ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "soleil",
   "chaleur",
   "maturation",
   "sucre",
   "saison",
   "fruit"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1788",
  "question": "Comment les graines survivent sous la neige ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "graine",
   "neige",
   "dormance",
   "froid",
   "saison"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1789",
  "question": "Pourquoi les plantes poussent moins vite en hiver ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "soleil",
   "froid",
   "lumiere",
   "croissance",
   "photosynthese",
   "pousser",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1790",
  "question": "Est-ce que la pluie d'automne aide les arbres ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "pluie",
   "racine",
   "eau",
   "hiver",
   "saison",
   "aider"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1791",
  "question": "Pourquoi les fleurs de cerisier tombent si vite ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "fleur",
   "cerisier",
   "fruit",
   "botanique",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1792",
  "question": "Comment les plantes se préparent pour le froid ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "dormance",
   "racine",
   "saison",
   "froid",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1793",
  "question": "Pourquoi les sapins ne perdent pas leurs épines ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "sapin",
   "epine",
   "cire",
   "conifere",
   "feuillage",
   "perdre"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1794",
  "question": "Pourquoi récolte-t-on beaucoup de légumes en automne ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "recolte",
   "automne",
   "croissance",
   "maturite",
   "legume"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1795",
  "question": "Pourquoi les jardins sont plus verts au printemps ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "printemps",
   "feuille",
   "croissance",
   "soleil",
   "etre",
   "jardin"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1796",
  "question": "Comment les plantes font leurs provisions pour l'hiver ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "racine",
   "amidon",
   "dormance",
   "survie",
   "faire",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1797",
  "question": "Est-ce que le gel peut casser une plante ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "gel",
   "eau",
   "glace",
   "cellule",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "plantes_saisons_1798",
  "question": "Est-ce que les plantes peuvent mourir de chaud ?",
  "category": "plantes",
  "subTheme": "plantes_saisons",
  "keywords": [
   "chaleur",
   "deshydratation",
   "racine",
   "evaporation",
   "pouvoir",
   "plante"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1799",
  "question": "Pourquoi l'aimant colle au frigo ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "metal",
   "fer",
   "magnetisme",
   "coller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1800",
  "question": "Pourquoi l'aimant ne colle pas sur le bois ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "metal",
   "magnetisme",
   "matiere",
   "coller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1801",
  "question": "Comment on fabrique un aimant ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "fer",
   "magnetisme",
   "polarite",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1802",
  "question": "Pourquoi deux aimants se repoussent parfois ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "pole",
   "force",
   "magnetisme",
   "repousser"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1803",
  "question": "Comment un aimant marche sous l'eau ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "force",
   "eau",
   "champ magnetique",
   "fer",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1804",
  "question": "D'où viennent les aimants dans la nature ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "magnetite",
   "minerai",
   "magnetisme",
   "fer",
   "terre",
   "venir",
   "aimant"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1805",
  "question": "Pourquoi un aimant s'arrête de marcher ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "force",
   "distance",
   "champ magnetique",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1806",
  "question": "Comment un aimant peut soulever des choses lourdes ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "force",
   "metal",
   "magnetisme",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1807",
  "question": "Pourquoi l'aimant attire seulement le fer ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "fer",
   "metal",
   "force",
   "attirer"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1808",
  "question": "Comment marche un aimant cassé en deux ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "pole",
   "magnetisme",
   "fragment",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1809",
  "question": "Comment marche la boussole avec son aimant ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "nord",
   "boussole",
   "champ magnetique",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1810",
  "question": "À quoi servent les aimants dans la télé ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "ecran",
   "electron",
   "champ magnetique",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1811",
  "question": "Comment l'aimant fait pour tirer sans toucher ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "force",
   "champ magnetique",
   "fer",
   "attraction",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1812",
  "question": "Pourquoi certains aimants sont plus forts que d'autres ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "force",
   "metal",
   "magnetisme",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1813",
  "question": "Pourquoi dit-on que la Terre est un aimant ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "terre",
   "aimant",
   "noyau",
   "magnetisme",
   "fer",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1814",
  "question": "Comment on fait pour décoller un aimant très fort ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "force",
   "glissement",
   "champ magnetique",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1815",
  "question": "Pourquoi la porte du placard se ferme toute seule avec l'aimant ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "force",
   "metal",
   "attraction",
   "fermer",
   "porte"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1979",
  "question": "Pourquoi les pièces ne collent pas aux aimants ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "metal",
   "fer",
   "magnetisme",
   "coller",
   "piece"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1980",
  "question": "Pourquoi l'aimant ramasse du sable noir par terre ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "magnetisme",
   "fer",
   "magnetite"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_aimants_1981",
  "question": "Pourquoi empiler plusieurs aimants les rend plus forts ?",
  "category": "sciences",
  "subTheme": "sciences_aimants",
  "keywords": [
   "aimant",
   "force",
   "champ magnetique",
   "attraction",
   "rendre",
   "rend"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1816",
  "question": "Pourquoi on ne voit pas l'air ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "air",
   "molecule",
   "gaz",
   "lumiere",
   "transparence",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1817",
  "question": "D'où vient le vent ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "air",
   "mouvement",
   "temperature",
   "pression",
   "venir",
   "vent"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1818",
  "question": "Comment l'air rentre dans nos poumons ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "poumon",
   "respiration",
   "diaphragme",
   "oxygene",
   "rentrer",
   "air"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1819",
  "question": "Comment sait-on que l'air pèse quelque chose ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "air",
   "poids",
   "masse",
   "gaz",
   "matiere"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1820",
  "question": "Pourquoi le vent fait du bruit dans les arbres ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "vent",
   "vibration",
   "air",
   "feuillage",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1821",
  "question": "Où va le vent quand il s'arrête de souffler ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "air",
   "vent",
   "pression",
   "mouvement",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1822",
  "question": "Comment les avions font pour s'appuyer sur l'air ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "avion",
   "air",
   "aile",
   "portance",
   "pression",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1823",
  "question": "Pourquoi l'air chaud monte vers le plafond ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "air",
   "chaleur",
   "densite",
   "physique",
   "monter"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1824",
  "question": "Pourquoi il n'y a pas d'air dans l'espace ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "espace",
   "air",
   "gravite",
   "vide",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1825",
  "question": "Comment on fait du vent avec un éventail ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "air",
   "vent",
   "mouvement",
   "pression",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1826",
  "question": "Pourquoi les ballons s'envolent quand on les lâche ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "helium",
   "air",
   "poussee",
   "gaz",
   "densite",
   "ballon"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1827",
  "question": "D'où vient l'air qu'on respire ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "air",
   "atmosphere",
   "dioxygene",
   "respiration",
   "venir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1828",
  "question": "Pourquoi ça fait du vent quand on court très vite ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "air",
   "vitesse",
   "mouvement",
   "molecule",
   "faire",
   "vent"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1829",
  "question": "Comment les poissons respirent sous l'eau ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "poisson",
   "branchie",
   "oxygene",
   "eau",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1830",
  "question": "Pourquoi le vent pousse les nuages ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "vent",
   "nuage",
   "air",
   "deplacement",
   "pousser"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1831",
  "question": "Comment se fabriquent les tornades ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "tornade",
   "air",
   "vent",
   "vortex",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1832",
  "question": "Pourquoi on ne peut pas attraper le vent ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "vent",
   "air",
   "molecule",
   "mouvement",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1833",
  "question": "Comment marchent les éoliennes avec le vent ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "vent",
   "eolienne",
   "energie",
   "electricite",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1982",
  "question": "Pourquoi l'air passe sous la porte fermée l'hiver ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "air",
   "pression",
   "temperature",
   "densite",
   "passer"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_air_vent_1983",
  "question": "D'où sort le vent derrière l'aspirateur allumé ?",
  "category": "sciences",
  "subTheme": "sciences_air_vent",
  "keywords": [
   "air",
   "moteur",
   "aspiration",
   "turbine",
   "sortir",
   "vent"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_chaleur_froid_1834",
  "question": "Pourquoi le feu brûle ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "combustion",
   "chaleur",
   "energie",
   "reaction",
   "bruler",
   "feu"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_chaleur_froid_1835",
  "question": "D'où vient la chaleur du soleil ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "soleil",
   "energie",
   "chaleur",
   "atome",
   "venir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1836",
  "question": "Comment le frigo fait pour faire du froid ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "froid",
   "chaleur",
   "fluide",
   "temperature",
   "faire",
   "frigo"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1837",
  "question": "Pourquoi dit-on que le froid n'existe pas ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "chaleur",
   "energie",
   "molecule",
   "temperature",
   "exister",
   "froid"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1838",
  "question": "Pourquoi la neige fond dans la main ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "temperature",
   "fusion",
   "chaleur",
   "etat",
   "neige"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1839",
  "question": "Comment le radiateur chauffe la chambre ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "chaleur",
   "radiateur",
   "convection",
   "energie",
   "chauffer"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1840",
  "question": "Pourquoi on grelotte quand on a froid ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "muscle",
   "chaleur",
   "froid",
   "cerveau",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1841",
  "question": "Pourquoi on ne peut pas geler la chaleur ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "chaleur",
   "energie",
   "molecule",
   "froid",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1842",
  "question": "Pourquoi les couleurs foncées gardent plus la chaleur ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "absorption",
   "lumiere",
   "chaleur",
   "energie",
   "garder",
   "couleur"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1843",
  "question": "Comment on faisait du feu avant les allumettes ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "friction",
   "chaleur",
   "energie",
   "combustion",
   "faire",
   "feu"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_chaleur_froid_1844",
  "question": "Pourquoi l'eau bout quand on la chauffe ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "chaleur",
   "molecule",
   "vapeur",
   "ebullition",
   "chauffer",
   "eau"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_chaleur_froid_1845",
  "question": "Où va la chaleur quand on éteint le four ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "chaleur",
   "energie",
   "temperature",
   "air",
   "aller"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_chaleur_froid_1846",
  "question": "Comment le soleil pourrait s'éteindre un jour ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "soleil",
   "energie",
   "hydrogene",
   "etoile",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1847",
  "question": "Pourquoi on souffle sur la soupe pour la refroidir ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "temperature",
   "evaporation",
   "chaleur",
   "transfert",
   "souffler",
   "soupe"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1848",
  "question": "Comment la glace fait pour refroidir l'eau ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "glace",
   "chaleur",
   "temperature",
   "transfert",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1849",
  "question": "Pourquoi le métal est toujours froid quand on le touche ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "metal",
   "chaleur",
   "conductivite",
   "temperature",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1850",
  "question": "Pourquoi le soleil est plus chaud que la lave ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "soleil",
   "lave",
   "chaleur",
   "fusion",
   "energie",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1851",
  "question": "Comment les manteaux nous tiennent chaud ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "chaleur",
   "isolation",
   "temperature",
   "corps",
   "tenir",
   "manteau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1984",
  "question": "Pourquoi la ceinture de voiture brûle au soleil ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "soleil",
   "chaleur",
   "temperature",
   "materiau",
   "bruler",
   "ceinture"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_chaleur_froid_1985",
  "question": "D'où vient la glace au fond du congélateur ?",
  "category": "sciences",
  "subTheme": "sciences_chaleur_froid",
  "keywords": [
   "vapeur",
   "glace",
   "froid",
   "condensation",
   "venir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1852",
  "question": "Pourquoi la glace flotte sur l'eau ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "glace",
   "eau",
   "densite",
   "etat",
   "flotter"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1853",
  "question": "D'où vient la pluie ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "nuage",
   "evaporation",
   "condensation",
   "precipitation",
   "cycle",
   "venir",
   "pluie"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1854",
  "question": "Comment l'eau devient de la neige ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "glace",
   "froid",
   "cristal",
   "neige",
   "devenir",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1855",
  "question": "Pourquoi l'eau s'évapore au soleil ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "evaporation",
   "chaleur",
   "etat gazeux",
   "soleil",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1856",
  "question": "Comment l'eau se transforme en nuage ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "evaporation",
   "condensation",
   "vapeur",
   "cycle",
   "transformer",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1857",
  "question": "Pourquoi l'eau chaude gèle parfois plus vite que l'eau froide ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "evaporation",
   "gele",
   "temperature",
   "convection",
   "geler",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1858",
  "question": "Pourquoi l'eau prend la forme du verre ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "liquide",
   "molecule",
   "forme",
   "gravite",
   "prendre",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1859",
  "question": "Comment on pourrait respirer sous l'eau ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "oxygene",
   "poumon",
   "branchie",
   "eau",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_eau_etats_1860",
  "question": "Comment l'eau de la mer devient salée ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "sel",
   "ocean",
   "erosion",
   "minerai",
   "devenir",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1861",
  "question": "Pourquoi la buée se met sur les vitres ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "vapeur",
   "condensation",
   "temperature",
   "etat liquide",
   "mettre",
   "buee"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1862",
  "question": "D'où vient l'eau du robinet ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "pompage",
   "riviere",
   "filtration",
   "potabilite",
   "venir",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1863",
  "question": "Pourquoi l'huile ne se mélange pas avec l'eau ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "molecule",
   "liquide",
   "densite",
   "melange",
   "melanger",
   "huile"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1864",
  "question": "Comment l'eau monte dans les plantes ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "racine",
   "capillarite",
   "seve",
   "evapotranspiration",
   "monter",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1865",
  "question": "Pourquoi ça fait des bulles quand l'eau bout ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "ebullition",
   "vapeur",
   "gaz",
   "temperature",
   "faire",
   "bulle"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_eau_etats_1866",
  "question": "Comment on cherche de l'eau sur d'autres planètes ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "planete",
   "robot",
   "spectroscopie",
   "glace",
   "chercher",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1867",
  "question": "Comment on nettoie l'eau sale ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "filtration",
   "eau",
   "proprete",
   "particule"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1868",
  "question": "Pourquoi la glace glisse quand on marche dessus ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "glace",
   "glisse",
   "friction",
   "pression",
   "fusion",
   "glisser"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1986",
  "question": "Où va la flaque d'eau après la pluie ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "evaporation",
   "soleil",
   "vapeur",
   "liquide",
   "aller",
   "flaque"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_eau_etats_1987",
  "question": "Pourquoi l'eau des pâtes déborde quand elle bout ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "ebullition",
   "amidon",
   "vapeur",
   "mousse",
   "deborder",
   "eau"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_eau_etats_1988",
  "question": "Pourquoi le glaçon craque en tombant dans l'eau ?",
  "category": "sciences",
  "subTheme": "sciences_eau_etats",
  "keywords": [
   "glace",
   "temperature",
   "choc thermique",
   "dilatation",
   "glacon"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1869",
  "question": "D'où vient l'électricité dans les prises ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "centrale",
   "cable",
   "energie",
   "courant",
   "venir",
   "electricite"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_electricite_simple_1870",
  "question": "Comment la lumière s'allume quand on appuie sur le bouton ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "circuit",
   "interrupteur",
   "courant",
   "allumer",
   "lumiere"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1871",
  "question": "Pourquoi les piles s'usent ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "pile",
   "energie",
   "chimie",
   "courant"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1872",
  "question": "Comment se forme l'électricité des éclairs ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "nuage",
   "electricite",
   "foudre",
   "frottement"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1873",
  "question": "Comment l'électricité voyage dans les fils ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "electron",
   "conducteur",
   "circuit",
   "voyager"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_electricite_simple_1874",
  "question": "Pourquoi on ne doit pas mettre d'eau sur les prises ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "eau",
   "danger",
   "conducteur",
   "devoir"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_electricite_simple_1875",
  "question": "À quoi sert l'électricité dans notre corps ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "neurone",
   "nerf",
   "cerveau",
   "electricite",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1876",
  "question": "Pourquoi la télé s'éteint sans électricité ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "energie",
   "circuit",
   "courant",
   "tele"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1877",
  "question": "Comment l'électricité fait tourner les moteurs ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "moteur",
   "aimant",
   "mouvement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1878",
  "question": "Pourquoi certains fils sont en cuivre ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "cuivre",
   "electricite",
   "conducteur",
   "courant",
   "etre"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_electricite_simple_1879",
  "question": "Comment marche une ampoule à l'intérieur ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "filament",
   "lumiere",
   "energie",
   "marcher",
   "ampoule"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_electricite_simple_1880",
  "question": "Pourquoi les oiseaux ne s'électrocutent pas sur les fils ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "circuit",
   "potentiel",
   "courant",
   "oiseau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1881",
  "question": "Comment le plastique protège des fils électriques ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "isolant",
   "electricite",
   "courant",
   "circuit",
   "proteger",
   "plastique"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1882",
  "question": "Où va l'électricité quand on éteint la lumière ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "circuit",
   "interrupteur",
   "electron",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1883",
  "question": "Pourquoi ça fait des étincelles parfois ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "etincelle",
   "electron",
   "energie",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_electricite_simple_1884",
  "question": "Comment le soleil peut faire de l'électricité ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "soleil",
   "electricite",
   "panneau",
   "energie",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1885",
  "question": "Pourquoi on ne voit pas l'électricité dans les fils ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "electron",
   "conducteur",
   "isolant",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1989",
  "question": "Pourquoi mon pull crépite quand je l'enlève ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "frottement",
   "charge",
   "statique",
   "enlever",
   "pull"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1990",
  "question": "Pourquoi la tablette chauffe quand je joue longtemps ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "chaleur",
   "composant",
   "energie",
   "chauffer",
   "tablette"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_electricite_simple_1991",
  "question": "Pourquoi je m'électrise sur le toboggan en plastique ?",
  "category": "sciences",
  "subTheme": "sciences_electricite_simple",
  "keywords": [
   "electricite",
   "statique",
   "frottement",
   "electron",
   "toboggan"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1886",
  "question": "Pourquoi les objets tombent toujours par terre ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "gravite",
   "attraction",
   "terre",
   "poids",
   "tomber",
   "objet"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1887",
  "question": "Comment on arrive à rouler en vélo sans tomber ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "velo",
   "equilibre",
   "rotation",
   "force",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1888",
  "question": "Pourquoi c'est dur de pousser une voiture ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "masse",
   "inertie",
   "force",
   "mouvement",
   "etre",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1889",
  "question": "Pourquoi les objets lourds ne tombent pas plus vite ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "gravite",
   "chute",
   "vitesse",
   "poids",
   "acceleration",
   "tomber",
   "objet"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1890",
  "question": "Comment le moteur fait avancer la voiture ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "moteur",
   "energie",
   "roue",
   "mouvement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1891",
  "question": "Pourquoi ça glisse quand il y a de la boue ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "frottement",
   "adherence",
   "liquide",
   "sol",
   "glisser",
   "boue"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1892",
  "question": "Comment les fusées font pour décoller très vite ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "fusee",
   "poussee",
   "combustion",
   "reaction",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1893",
  "question": "Où va la force quand on arrête de pousser ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "force",
   "mouvement",
   "frottement",
   "energie",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1894",
  "question": "Pourquoi on saute plus haut sur la Lune ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "lune",
   "gravite",
   "poids",
   "attraction",
   "sauter"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1895",
  "question": "Comment marchent les freins du vélo ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "frottement",
   "freinage",
   "energie",
   "roue",
   "marcher",
   "frein"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1896",
  "question": "Pourquoi la toupie reste debout quand elle tourne ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "toupie",
   "rotation",
   "equilibre",
   "force",
   "rester"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1897",
  "question": "Comment les avions font pour tourner dans le ciel ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "aviation",
   "aerodynamique",
   "direction",
   "aile",
   "faire",
   "avion"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1898",
  "question": "Pourquoi ça fait mal quand on cogne un mur ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "force",
   "choc",
   "action",
   "reaction",
   "physique",
   "faire",
   "mur"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1899",
  "question": "Comment le vent arrive à pousser des objets lourds ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "air",
   "vent",
   "pression",
   "mouvement",
   "force",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1900",
  "question": "Comment les bateaux avancent sans moteur ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "vent",
   "voile",
   "force",
   "mouvement",
   "avancer",
   "bateau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1901",
  "question": "Pourquoi une balle rebondit quand on la lance par terre ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "elasticite",
   "energie",
   "rebond",
   "matiere",
   "balle"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1902",
  "question": "Comment on flotte dans l'eau au lieu de couler ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "flottaison",
   "poussee",
   "poids",
   "eau",
   "flotter"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_force_mouvement_1903",
  "question": "Pourquoi c'est difficile d'arrêter de courir d'un coup ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "inertie",
   "mouvement",
   "vitesse",
   "force",
   "etre",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1904",
  "question": "Pourquoi la Terre tourne sans jamais s'arrêter ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "terre",
   "rotation",
   "inertie",
   "espace",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_force_mouvement_1992",
  "question": "Pourquoi taper sous la bouteille fait sortir le ketchup ?",
  "category": "sciences",
  "subTheme": "sciences_force_mouvement",
  "keywords": [
   "inertie",
   "force",
   "acceleration",
   "liquide",
   "taper",
   "bouteille"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1905",
  "question": "D'où vient l'arc-en-ciel ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "soleil",
   "pluie",
   "couleur",
   "prisme",
   "venir",
   "arc-en-ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1906",
  "question": "Pourquoi le ciel est bleu ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "atmosphere",
   "diffusion",
   "spectre",
   "etre",
   "ciel"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1907",
  "question": "Comment la lumière du soleil arrive jusqu'ici ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "soleil",
   "espace",
   "propagation",
   "rayon",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1908",
  "question": "Pourquoi on a une ombre sur le sol ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "ombre",
   "opaque",
   "rayonnement",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1909",
  "question": "Pourquoi dit-on que le noir n'est pas une couleur ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "absorption",
   "spectre",
   "vision",
   "etre",
   "noir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1910",
  "question": "Comment les miroirs font pour nous montrer notre visage ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "reflet",
   "miroir",
   "reflexion",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1911",
  "question": "Pourquoi la lumière s'allume tout de suite ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "electricite",
   "circuit",
   "interrupteur",
   "vitesse",
   "allumer",
   "lumiere"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1912",
  "question": "Pourquoi la lumière ne traverse pas les murs ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "mur",
   "opaque",
   "reflexion",
   "traverser"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1913",
  "question": "Comment on fabrique les couleurs de la peinture ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "pigment",
   "couleur",
   "melange",
   "matiere",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1914",
  "question": "Pourquoi les feuilles des arbres sont vertes ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "chlorophylle",
   "feuille",
   "lumiere",
   "plante",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1915",
  "question": "D'où vient la lumière des étoiles ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "etoile",
   "lumiere",
   "energie",
   "fusion",
   "venir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1916",
  "question": "Pourquoi la lune brille la nuit ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lune",
   "soleil",
   "reflexion",
   "lumiere",
   "briller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1917",
  "question": "Comment l'eau fait disparaître certaines couleurs sous la mer ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "absorption",
   "couleur",
   "profondeur",
   "faire",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1918",
  "question": "Comment les animaux voient les couleurs ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "vision",
   "yeux",
   "oeil",
   "couleur",
   "retine",
   "voir",
   "animal"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1919",
  "question": "Comment les lunettes aident à mieux voir ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "yeux",
   "oeil",
   "verre",
   "vision",
   "retine",
   "aider",
   "lunette"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1920",
  "question": "Pourquoi les couleurs disparaissent quand il fait nuit ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "couleur",
   "reflexion",
   "vision",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1921",
  "question": "Pourquoi on ne peut pas attraper la lumière ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "photon",
   "matiere",
   "vitesse",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1922",
  "question": "Comment on mélange le jaune et le bleu pour faire du vert ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "couleur",
   "pigment",
   "melange",
   "peinture",
   "melanger",
   "jaune"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1923",
  "question": "Pourquoi la lumière blanche a toutes les couleurs dedans ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "couleur",
   "spectre",
   "prisme",
   "onde",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_lumiere_couleurs_1993",
  "question": "Pourquoi la poussière brille dans le rayon de soleil ?",
  "category": "sciences",
  "subTheme": "sciences_lumiere_couleurs",
  "keywords": [
   "lumiere",
   "poussiere",
   "reflexion",
   "particule",
   "briller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1924",
  "question": "Pourquoi le sucre disparaît dans le lait chaud ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "lait",
   "disparaitre",
   "sucre",
   "melange",
   "solute"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1925",
  "question": "Comment le gâteau gonfle dans le four ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "levure",
   "chaleur",
   "gaz",
   "cuisson",
   "gonfler",
   "gateau"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_matiere_melanges_1926",
  "question": "Pourquoi on ne peut pas séparer le lait et le chocolat ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "lait",
   "melange",
   "dissolution",
   "liquide",
   "particule",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1927",
  "question": "Comment on fabrique le plastique ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "petrole",
   "transformation",
   "polymere",
   "matiere",
   "fabriquer",
   "plastique"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1928",
  "question": "Comment le sable se transforme en verre ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "sable",
   "verre",
   "chaleur",
   "fusion",
   "silice",
   "transformer"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_matiere_melanges_1929",
  "question": "Pourquoi le sel fait fondre la neige ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "sel",
   "neige",
   "fusion",
   "congelation",
   "molecule",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1930",
  "question": "Où va l'eau quand le ciment sèche ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "ciment",
   "eau",
   "evaporation",
   "hydratation",
   "solide",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1931",
  "question": "Pourquoi on ne peut pas transformer l'eau en or ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "atome",
   "matiere",
   "element",
   "molecule",
   "pouvoir",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1932",
  "question": "Comment le pain devient dur s'il reste sur la table ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "evaporation",
   "amidon",
   "humidite",
   "matiere",
   "devenir",
   "pain"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1933",
  "question": "Pourquoi la pâte à modeler change de forme ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "matiere",
   "malleable",
   "deformation",
   "pression",
   "avoir",
   "pate"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1934",
  "question": "Comment on sépare le sel et l'eau de la mer ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "evaporation",
   "sel",
   "eau",
   "chaleur",
   "matiere",
   "separer"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1935",
  "question": "Pourquoi le savon mousse avec l'eau ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "savon",
   "mousse",
   "bulle",
   "air",
   "molecule"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1936",
  "question": "Pourquoi certaines choses ne fondent pas quand on les chauffe ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "fusion",
   "matiere",
   "temperature",
   "molecule",
   "fondre",
   "chose"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1937",
  "question": "Comment le fer rouille dehors sous la pluie ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "fer",
   "rouille",
   "oxydation",
   "reaction",
   "eau",
   "rouiller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1938",
  "question": "Pourquoi le vinaigre fait des bulles avec le bicarbonate ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "reaction",
   "gaz",
   "melange",
   "chimie",
   "faire",
   "vinaigre"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1939",
  "question": "D'où vient le papier de mon cahier ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "papier",
   "bois",
   "cellulose",
   "fibre",
   "venir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1940",
  "question": "Comment sait-on que l'air remplit un verre vide ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "air",
   "matiere",
   "gaz",
   "volume",
   "pression",
   "remplir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1941",
  "question": "Comment l'œuf devient dur quand on le cuit ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "chaleur",
   "proteine",
   "solidification",
   "transformation",
   "devenir",
   "oeuf"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_matiere_melanges_1942",
  "question": "Comment fabriquer de la colle avec de la farine ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "amidon",
   "melange",
   "adherence",
   "farine",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_matiere_melanges_1994",
  "question": "Pourquoi les céréales deviennent toutes molles dans le lait ?",
  "category": "sciences",
  "subTheme": "sciences_matiere_melanges",
  "keywords": [
   "absorption",
   "porosite",
   "capillarite",
   "matiere",
   "devenir",
   "cereale"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1943",
  "question": "Pourquoi la loupe grossit les insectes ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "loupe",
   "lumiere",
   "lentille",
   "grossissement"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1944",
  "question": "Comment fabriquer un volcan dans sa chambre ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "reaction",
   "vinaigre",
   "bicarbonate",
   "gaz",
   "fabriquer",
   "volcan"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_petit_labo_1945",
  "question": "Pourquoi on met des lunettes pour faire des expériences ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "securite",
   "protection",
   "experience",
   "yeux",
   "mettre",
   "lunette"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_petit_labo_1946",
  "question": "Comment on fabrique de la fumée sans feu ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "condensation",
   "vapeur",
   "gouttelette",
   "physique",
   "fabriquer",
   "fumee"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1947",
  "question": "Où vivent les microbes qu'on ne voit pas ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "microbe",
   "bacterie",
   "microscope",
   "surface",
   "vivre"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1948",
  "question": "Comment faire pour peser l'air avec une balance ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "air",
   "masse",
   "pesee",
   "matiere",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1949",
  "question": "Comment marchent les thermomètres pour mesurer la fièvre ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "temperature",
   "thermometre",
   "chaleur",
   "capteur",
   "marcher"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_petit_labo_1950",
  "question": "Pourquoi certaines plantes poussent vers la lumière ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "plante",
   "lumiere",
   "croissance",
   "phototropisme",
   "pousser"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1951",
  "question": "Comment on sait l'âge d'un arbre coupé ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "arbre",
   "cerne",
   "tronc",
   "croissance",
   "savoir",
   "age"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1952",
  "question": "Comment fabriquer des cristaux à la maison ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "cristal",
   "sel",
   "evaporation",
   "saturation",
   "fabriquer"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_petit_labo_1953",
  "question": "Comment extraire le parfum des fleurs du jardin ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "fleur",
   "parfum",
   "extraction",
   "molecule"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1954",
  "question": "Pourquoi la peau des doigts se plisse dans le bain ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "peau",
   "eau",
   "doigt",
   "cellule"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1955",
  "question": "Comment on peut voir le son avec de l'eau ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "son",
   "vibration",
   "onde",
   "eau",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1956",
  "question": "Comment écrire un message secret avec du citron ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "oxydation",
   "jus de citron",
   "reaction chimique",
   "chaleur",
   "message"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_petit_labo_1957",
  "question": "Pourquoi les gouttes d'eau sont rondes ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "eau",
   "tension",
   "molecule",
   "sphere",
   "etre",
   "goutte"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1958",
  "question": "Comment séparer les couleurs d'un feutre noir avec de l'eau ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "chromatographie",
   "pigment",
   "melange",
   "encre",
   "separer",
   "couleur"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1959",
  "question": "Pourquoi l'œuf flotte quand il y a beaucoup de sel ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "densite",
   "sel",
   "poussee",
   "masse",
   "flotter",
   "oeuf"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_petit_labo_1960",
  "question": "Comment allumer une ampoule avec un citron ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "citron",
   "electricite",
   "circuit",
   "electrolyte",
   "allumer",
   "ampoule"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_petit_labo_1995",
  "question": "Pourquoi le bonbon fait exploser la bouteille de soda ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "gaz",
   "pression",
   "nucleation",
   "dioxyde de carbone",
   "faire",
   "bonbon"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_petit_labo_1996",
  "question": "Pourquoi la paille semble cassée dans le verre d'eau ?",
  "category": "sciences",
  "subTheme": "sciences_petit_labo",
  "keywords": [
   "lumiere",
   "refraction",
   "optique",
   "eau",
   "casser",
   "paille"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1961",
  "question": "Comment on entend les bruits avec nos oreilles ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "vibration",
   "tympan",
   "oreille",
   "cerveau",
   "bruit"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1962",
  "question": "Pourquoi on a un écho dans les montagnes ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "onde",
   "reflexion",
   "montagne",
   "avoir",
   "echo"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1963",
  "question": "Comment le son traverse les murs ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "vibration",
   "onde",
   "matiere",
   "energie",
   "traverser",
   "traverse"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1964",
  "question": "Comment marchent les cordes de la guitare ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "vibration",
   "son",
   "corde",
   "onde",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1965",
  "question": "Où va le son quand on s'arrête de parler ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "vibration",
   "energie",
   "onde",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1966",
  "question": "Pourquoi il n'y a pas de bruit dans l'espace ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "vibration",
   "vide",
   "air",
   "avoir",
   "bruit"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1967",
  "question": "Comment le téléphone envoie ma voix très loin ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "vibration",
   "micro",
   "onde",
   "electricite",
   "telephoner",
   "telephone"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1968",
  "question": "Pourquoi les voix des enfants sont plus aiguës ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "cordes vocale",
   "vibration",
   "frequence",
   "etre",
   "voix"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1969",
  "question": "Comment les chauves-souris voient avec le son ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "echo",
   "chauve-souris",
   "ultrason",
   "voir"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1970",
  "question": "Pourquoi le son va moins vite que la lumière ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "vitesse",
   "lumiere",
   "son",
   "onde",
   "matiere",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1971",
  "question": "Comment on fait les sons graves avec un piano ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "vibration",
   "corde",
   "frequence",
   "piano",
   "son",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_sons_1972",
  "question": "Pourquoi ça fait du bruit quand on claque des mains ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "vibration",
   "air",
   "onde",
   "son",
   "faire",
   "bruit"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1973",
  "question": "Comment le téléphone garde la musique ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "numerique",
   "memoire",
   "donnee",
   "telephoner",
   "telephone"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1974",
  "question": "Comment les serpents font pour entendre nos pas ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "vibration",
   "serpent",
   "sol",
   "machoire",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1975",
  "question": "Pourquoi le bruit du train change quand il passe ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "train",
   "onde",
   "frequence",
   "effet doppler",
   "changer",
   "bruit"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1976",
  "question": "Comment on casse un verre avec la voix ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "vibration",
   "frequence",
   "resonance",
   "son",
   "casser",
   "verre"
  ],
  "isSensitive": true
 },
 {
  "id": "sciences_sons_1977",
  "question": "Pourquoi on entend le bruit de la mer dans un coquillage ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "resonance",
   "vibration",
   "acoustique",
   "bruit"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1978",
  "question": "Pourquoi on ne peut pas garder le son dans une boîte ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "vibration",
   "onde",
   "air",
   "pouvoir",
   "boite"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1997",
  "question": "Pourquoi ma voix est différente sur un message enregistré ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "son",
   "vibration",
   "enregistrement",
   "onde",
   "etre",
   "voix"
  ],
  "isSensitive": false
 },
 {
  "id": "sciences_sons_1998",
  "question": "Pourquoi mes baskets grincent sur le sol du gymnase ?",
  "category": "sciences",
  "subTheme": "sciences_sons",
  "keywords": [
   "friction",
   "vibration",
   "caoutchouc",
   "adherence",
   "basket"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_1999",
  "question": "Comment le téléphone range les photos qu'on prend ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "fichier",
   "donnee",
   "capteur",
   "telephoner",
   "telephone"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2000",
  "question": "Comment le téléphone garde ma voix quand j'enregistre ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "microphone",
   "numerique",
   "enregistrement",
   "donnee",
   "telephoner",
   "telephone"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2001",
  "question": "Pourquoi il n'y a plus de place sur la tablette ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "stockage",
   "donnee",
   "fichier",
   "avoir",
   "place"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_donnees_2002",
  "question": "Comment le jeu se souvient de mon score ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "donnee",
   "stockage",
   "ordinateur",
   "score",
   "se souvenir",
   "jeu"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2003",
  "question": "Comment l'ordinateur fait pour cacher toute la musique ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "donnee",
   "memoire",
   "binaire",
   "numerique",
   "faire",
   "ordinateur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2004",
  "question": "Pourquoi les vidéos prennent autant de place ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "donnee",
   "pixel",
   "stockage",
   "fichier",
   "prendre",
   "video"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2005",
  "question": "Comment la montre sait combien de pas j'ai fait ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "capteur",
   "accelerometre",
   "mouvement",
   "donnee",
   "savoir",
   "montre"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2006",
  "question": "Comment l'ordinateur garde mon dessin pour demain ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "donnee",
   "enregistrement",
   "binaire",
   "garder",
   "ordinateur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2007",
  "question": "Pourquoi l'ordinateur devient lent quand il a beaucoup de jeux ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "ordinateur",
   "memoire",
   "donnee",
   "vitesse",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2008",
  "question": "Comment l'ordinateur fait pour effacer les choses ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "donnee",
   "suppression",
   "stockage",
   "faire",
   "ordinateur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2009",
  "question": "Comment l'ordinateur retrouve le film qu'on a vu hier ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "donnee",
   "historique",
   "serveur",
   "retrouver",
   "ordinateur"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_donnees_2010",
  "question": "Pourquoi on doit faire des mises à jour ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "logiciel",
   "code",
   "securite",
   "performance",
   "devoir",
   "mise"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2011",
  "question": "Comment le message fait pour disparaître quand on l'efface ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "donnee",
   "suppression",
   "numerique",
   "faire",
   "message"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2012",
  "question": "Comment la clé USB garde mes films ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "donnee",
   "electronique",
   "binaire",
   "garder",
   "cle"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2013",
  "question": "Comment marche la mémoire de l'ordinateur ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "donnee",
   "binaire",
   "ordinateur",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2014",
  "question": "Comment l'application sait quel est mon nom ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "donnee",
   "serveur",
   "clavier",
   "savoir",
   "application"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2149",
  "question": "Comment la carte mémoire sait qu'elle est pleine ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "memoire",
   "donnee",
   "stockage",
   "electronique",
   "savoir",
   "carte"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2150",
  "question": "Où va la photo jetée à la corbeille ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "ordinateur",
   "donnee",
   "fichier",
   "stockage",
   "aller",
   "photo"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2151",
  "question": "Pourquoi la clé USB chauffe quand je la retire ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "electricite",
   "chaleur",
   "composant",
   "energie",
   "chauffer",
   "cle"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_donnees_2152",
  "question": "Comment l'appareil photo met la date tout seul ?",
  "category": "technologies",
  "subTheme": "technologies_donnees",
  "keywords": [
   "horloge",
   "donnee",
   "puce",
   "numerique",
   "mettre",
   "appareil"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2015",
  "question": "Comment les couleurs entrent dans la télévision ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "pixel",
   "lumiere",
   "rvb",
   "image",
   "entrer",
   "couleur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2016",
  "question": "Pourquoi l'écran de la tablette est noir quand elle est éteinte ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "electricite",
   "ecran",
   "pixel",
   "energie",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2017",
  "question": "Comment l'écran du téléphone sait quand je le touche ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "ecran",
   "electricite",
   "capteur",
   "contact",
   "telephoner"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2018",
  "question": "Pourquoi ça fait mal aux yeux de regarder l'écran longtemps ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "lumiere bleue",
   "fatigue visuelle",
   "clignement",
   "yeux",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2019",
  "question": "Comment les personnages bougent dans la télévision ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "image",
   "mouvement",
   "ecran",
   "cerveau",
   "bouger",
   "personnage"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2020",
  "question": "Comment l'écran fait pour faire de la lumière ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "ecran",
   "electricite",
   "lumiere",
   "pixel",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2021",
  "question": "Pourquoi l'écran du téléphone se casse quand il tombe ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "verre",
   "choc",
   "impact",
   "fragilite",
   "telephoner",
   "ecran"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2022",
  "question": "Comment on fait les écrans pliables ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "ecran",
   "plastique",
   "flexible",
   "technologies",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2023",
  "question": "Pourquoi on ne peut pas toucher les gens dans l'écran ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "ecran",
   "lumiere",
   "image",
   "pixel",
   "pouvoir",
   "gen"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2024",
  "question": "Comment le cinéma fait un écran géant ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "projecteur",
   "lumiere",
   "image",
   "lentille",
   "faire",
   "cinema"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2025",
  "question": "Comment l'eau abîme l'écran de la tablette ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "electricite",
   "circuit",
   "liquide",
   "panne",
   "abimer",
   "eau"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_ecrans_2026",
  "question": "Pourquoi il y a des reflets sur la télé ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "reflet",
   "lumiere",
   "ecran",
   "miroir",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2027",
  "question": "Pourquoi la télévision est toute chaude derrière ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "electricite",
   "chaleur",
   "energie",
   "composant",
   "etre",
   "television"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2028",
  "question": "Pourquoi l'image change quand j'appuie sur la télécommande ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "telecommande",
   "infrarouge",
   "signal",
   "capteur",
   "changer",
   "image"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2029",
  "question": "Comment on nettoie l'intérieur de l'écran ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "ecran",
   "electronique",
   "securite",
   "materiel",
   "interieur"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_ecrans_2030",
  "question": "Comment on fabrique des écrans de toutes les tailles ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "ecran",
   "pixel",
   "usine",
   "composant",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2031",
  "question": "Comment les lettres s'affichent quand je tape au clavier ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "clavier",
   "signal",
   "ordinateur",
   "donnee",
   "taper",
   "lettre"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2153",
  "question": "Pourquoi l'écran d'ordinateur attire toute la poussière ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "electricite statique",
   "ecran",
   "poussiere",
   "particule",
   "attirer"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2154",
  "question": "Pourquoi la télécommande marche sans viser la télévision ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "infrarouge",
   "signal",
   "reflexion",
   "onde",
   "marcher",
   "telecommande"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_ecrans_2155",
  "question": "Pourquoi l'écran fait des vagues quand j'appuie fort sur l'écran ?",
  "category": "technologies",
  "subTheme": "technologies_ecrans",
  "keywords": [
   "ecran",
   "pression",
   "cristaux liquide",
   "affichage",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_electricite_2032",
  "question": "Comment l'électricité arrive dans la prise du mur ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "cable",
   "energie",
   "reseau",
   "arriver"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2033",
  "question": "Pourquoi l'ampoule s'allume quand j'appuie sur le bouton ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "circuit",
   "interrupteur",
   "courant",
   "allumer",
   "ampoule"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_electricite_2034",
  "question": "Comment on fabrique l'électricité qui est dans les fils ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "generateur",
   "turbine",
   "energie",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_electricite_2035",
  "question": "Pourquoi il ne faut pas mettre d'eau sur l'électricité ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "conducteur",
   "courant",
   "danger",
   "circuit",
   "falloir",
   "eau"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2036",
  "question": "Comment l'électricité fait tourner la machine à laver ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "moteur",
   "mouvement",
   "tambour",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_electricite_2037",
  "question": "Comment l'électricité voyage si vite dans les fils ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "electron",
   "conducteur",
   "courant",
   "voyager"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_electricite_2038",
  "question": "Comment la foudre fait de l'électricité dans le ciel ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "foudre",
   "electricite",
   "nuage",
   "charge",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_electricite_2039",
  "question": "Pourquoi on ne voit pas l'électricité dans le fil ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "electron",
   "conducteur",
   "courant",
   "voir"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2040",
  "question": "Comment l'électricité s'arrête quand on éteint la lumière ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "interrupteur",
   "circuit",
   "courant",
   "electron",
   "arreter",
   "electricite"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_electricite_2041",
  "question": "Pourquoi on met du plastique autour des fils électriques ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "isolant",
   "plastique",
   "protection",
   "mettre"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2042",
  "question": "Comment les éoliennes fabriquent de l'électricité ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "eolienne",
   "vent",
   "electricite",
   "energie",
   "generateur",
   "fabriquer"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_electricite_2043",
  "question": "Pourquoi l'électricité fait du bruit parfois ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "vibration",
   "son",
   "composant",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_electricite_2044",
  "question": "Comment l'électricité arrive à chauffer le four ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "chaleur",
   "resistance",
   "energie",
   "arriver"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2045",
  "question": "Pourquoi ça fait une étincelle quand on branche la prise ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "courant",
   "prise",
   "etincelle",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2046",
  "question": "Comment on sait combien d'électricité on a utilisé ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "compteur",
   "electricite",
   "consommation",
   "energie",
   "savoir"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2047",
  "question": "Pourquoi l'électricité ne coule pas hors de la prise ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "circuit",
   "electricite",
   "isolant",
   "electron",
   "couler"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2156",
  "question": "Pourquoi les fils du pylône électrique sont si hauts ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "pylone",
   "danger",
   "haute tension",
   "courant",
   "etre",
   "fil"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2157",
  "question": "Pourquoi la prise murale a deux petits trous ronds ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "prise",
   "courant",
   "circuit",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2158",
  "question": "Comment le compteur électrique sait que le frigo tourne ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "electricite",
   "compteur",
   "courant",
   "energie",
   "savoir"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_electricite_2159",
  "question": "Pourquoi l'ampoule cassée fait du bruit quand on secoue ?",
  "category": "technologies",
  "subTheme": "technologies_electricite",
  "keywords": [
   "ampoule",
   "verre",
   "filament",
   "bruit",
   "matiere",
   "casser"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_energie_2048",
  "question": "Comment un panneau solaire arrive-t-il à fabriquer de l'électricité juste en regardant la lumière du soleil ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "soleil",
   "électricité",
   "panneau",
   "énergie",
   "silicium",
   "produire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2049",
  "question": "Pourquoi la batterie du téléphone se vide ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "batterie",
   "energie",
   "electricite",
   "composant",
   "telephoner"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2050",
  "question": "Comment les panneaux solaires attrapent la lumière du soleil ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "soleil",
   "panneau",
   "electricite",
   "silicium",
   "photon",
   "attraper"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2051",
  "question": "Comment l'électricité rentre dans la batterie quand on la charge ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "electricite",
   "batterie",
   "energie",
   "electron",
   "rentrer"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2052",
  "question": "Comment la voiture électrique garde son électricité ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "batterie",
   "electricite",
   "energie",
   "lithium",
   "garder",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2053",
  "question": "Pourquoi les piles arrêtent de marcher après un moment ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "pile",
   "energie",
   "chimie",
   "electricite",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2054",
  "question": "Comment on fait pour recharger une pile vide ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "electricite",
   "pile",
   "recharge",
   "energie",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_energie_2055",
  "question": "Comment l'écran sait combien il reste de batterie ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "batterie",
   "energie",
   "capteur",
   "circuit",
   "savoir",
   "ecran"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2056",
  "question": "Pourquoi le chargeur devient chaud quand il charge le téléphone ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "electricite",
   "chaleur",
   "energie",
   "courant",
   "devenir",
   "chargeur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2057",
  "question": "Comment le vent fait avancer le grand bateau ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "vent",
   "voile",
   "force",
   "energie",
   "mouvement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2058",
  "question": "Comment le grand train trouve la force de rouler ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "electricite",
   "moteur",
   "energie",
   "train",
   "trouver"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2059",
  "question": "Pourquoi il y a des grandes et des petites piles ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "pile",
   "energie",
   "electricite",
   "chimie",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_energie_2060",
  "question": "Comment le soleil chauffe l'eau de la maison ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "soleil",
   "chaleur",
   "panneau",
   "energie",
   "chauffer"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2061",
  "question": "Comment l'avion trouve la force de voler en l'air ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "avion",
   "portance",
   "moteur",
   "air",
   "trouver"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2062",
  "question": "Comment on utilise la chaleur qui est dans la Terre ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "geothermie",
   "chaleur",
   "energie",
   "sous-sol",
   "utiliser"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2160",
  "question": "Pourquoi la vieille pile coule dans le jouet ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "pile",
   "energie",
   "oxydation",
   "chimie",
   "couler"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_energie_2161",
  "question": "Comment la multiprise alimente plusieurs appareils en même temps ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "electricite",
   "prise",
   "circuit",
   "courant",
   "alimenter",
   "multiprise"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_energie_2162",
  "question": "Pourquoi le téléphone s'éteint dans le froid dehors ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "batterie",
   "froid",
   "electricite",
   "energie",
   "telephoner",
   "telephone"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2163",
  "question": "Comment la brosse à dents charge sans trou métallique ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "induction",
   "energie",
   "electricite",
   "champ magnetique",
   "avoir",
   "brosse"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_energie_2164",
  "question": "Pourquoi le câble du chargeur s'abîme toujours au bout ?",
  "category": "technologies",
  "subTheme": "technologies_energie",
  "keywords": [
   "cable",
   "electricite",
   "usure",
   "materiau",
   "abimer"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2063",
  "question": "Comment le téléphone sait où on est sur la route ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "satellite",
   "signal",
   "position",
   "telephoner",
   "telephone"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2064",
  "question": "Pourquoi la carte du GPS bouge quand la voiture avance ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "satellite",
   "position",
   "signal",
   "bouger",
   "carte"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2065",
  "question": "Comment le GPS sait qu'il y a des bouchons ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "trafic",
   "donnee",
   "vitesse",
   "geolocalisation",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2066",
  "question": "Comment le satellite fait pour nous voir d'en haut ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "satellite",
   "gps",
   "signal",
   "position",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2067",
  "question": "Comment la voix du GPS connaît le bon chemin ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "satellite",
   "signal",
   "position",
   "connaitre",
   "voix"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2068",
  "question": "Pourquoi le GPS se trompe de route des fois ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "satellite",
   "signal",
   "position"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2069",
  "question": "Pourquoi le GPS ne marche plus quand on rentre dans un tunnel ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "tunnel",
   "onde",
   "satellite",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2070",
  "question": "Comment la grande carte arrive à rentrer dans le téléphone ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "satellite",
   "donnee",
   "numerique",
   "arriver",
   "carte"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2071",
  "question": "Comment le satellite fait pour parler au GPS ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "satellite",
   "onde",
   "signal",
   "position",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2072",
  "question": "Comment on faisait avant le GPS pour trouver son chemin ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "cartographie",
   "orientation",
   "boussole",
   "geographie",
   "faire",
   "gps"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2073",
  "question": "Pourquoi le point bleu tourne quand je tourne sur moi-même ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "boussole",
   "capteur",
   "orientation",
   "magnetisme",
   "tourner",
   "point"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2074",
  "question": "Comment les avions trouvent leur chemin dans le ciel ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "satellite",
   "navigation",
   "onde",
   "trajectoire",
   "trouver",
   "avion"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2075",
  "question": "Comment le GPS calcule dans combien de minutes on arrive ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "distance",
   "vitesse",
   "trajet",
   "calcul",
   "calculer"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2076",
  "question": "Comment les bateaux utilisent le GPS sur la mer ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "satellite",
   "position",
   "navigation",
   "utiliser",
   "bateau"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2165",
  "question": "Comment le GPS sait que je roule à contresens ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "satellite",
   "cartographie",
   "coordonnee",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2166",
  "question": "Pourquoi le GPS dit recalcul quand on tourne mal ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "trajet",
   "satellite",
   "position",
   "dire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2167",
  "question": "Comment le téléphone trouve le nord sans boussole aimantée ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "magnetometre",
   "champ magnetique",
   "capteur",
   "orientation",
   "telephoner",
   "telephone"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2168",
  "question": "Pourquoi la flèche du GPS s'arrête au feu rouge ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "satellite",
   "vitesse",
   "position",
   "arreter",
   "fleche"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2169",
  "question": "Comment le GPS reconnaît les routes barrées pour travaux ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "donnee",
   "cartographie",
   "trafic"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_gps_2170",
  "question": "Pourquoi le GPS marche au milieu du désert vide ?",
  "category": "technologies",
  "subTheme": "technologies_gps",
  "keywords": [
   "gps",
   "satellite",
   "signal",
   "position",
   "orbite",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2077",
  "question": "Comment on fait pour trouver internet dans le monde ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "internet",
   "reseau",
   "cable",
   "donnee",
   "infrastructure",
   "faire",
   "monde"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2078",
  "question": "Pourquoi internet s'arrête quand on est trop loin de la box ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "wifi",
   "onde",
   "signal",
   "distance",
   "arreter",
   "internet"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2079",
  "question": "Comment les ordinateurs arrivent à se parler de très loin ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "cable",
   "donnee",
   "reseau",
   "internet",
   "arriver",
   "ordinateur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2080",
  "question": "Pourquoi on cache des câbles internet sous l'océan ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "cable",
   "ocean",
   "internet",
   "donnee",
   "fibre optique",
   "cacher"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2081",
  "question": "Comment mon dessin part par mail jusqu'à l'ordinateur de papa ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "internet",
   "donnee",
   "reseau",
   "numerique",
   "partir",
   "dessin"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2082",
  "question": "Pourquoi des fois internet est lent et la vidéo s'arrête ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "internet",
   "donnee",
   "debit",
   "connexion",
   "etre",
   "fois"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2083",
  "question": "Comment internet voyage dans l'air pour faire le wifi ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "internet",
   "wifi",
   "onde",
   "donnee",
   "signal",
   "voyager",
   "air"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2084",
  "question": "Comment l'ordinateur trouve toutes les images de chats ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "ordinateur",
   "internet",
   "algorithme",
   "image",
   "trouver"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2085",
  "question": "Pourquoi la box clignote avec des petites lumières ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "internet",
   "box",
   "donnee",
   "signal",
   "lumiere",
   "clignoter"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2086",
  "question": "Pourquoi internet tombe en panne de temps en temps ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "cable",
   "donnee",
   "signal",
   "reseau",
   "tomber",
   "temps"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2087",
  "question": "Comment on joue ensemble si mon copain est chez lui ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "internet",
   "reseau",
   "donnee",
   "connexion",
   "jouer",
   "copain"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_internet_2088",
  "question": "Pourquoi internet n'appartient à personne de spécial ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "reseau",
   "cable",
   "ordinateur",
   "interconnexion",
   "avoir",
   "special"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2089",
  "question": "Comment le téléphone fait pour attraper le signal du wifi ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "wifi",
   "onde",
   "antenne",
   "connexion",
   "signal",
   "telephoner",
   "telephone"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2090",
  "question": "Pourquoi on a besoin d'un écran pour voir internet ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "ecran",
   "donnee",
   "affichage",
   "numerique",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2171",
  "question": "Comment le wifi traverse le gros mur du salon ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "wifi",
   "onde",
   "signal",
   "frequence",
   "traverser"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2172",
  "question": "Pourquoi la vidéo devient floue d'un coup parfois ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "internet",
   "debit",
   "donnee",
   "video",
   "devenir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2173",
  "question": "Où se cache l'antenne internet dans le téléphone ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "antenne",
   "signal",
   "onde",
   "telephone",
   "cacher"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2174",
  "question": "Pourquoi la page web s'affiche en morceaux séparés ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "donnee",
   "ordinateur",
   "internet",
   "fichier",
   "afficher",
   "page"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2175",
  "question": "Comment l'ordinateur sait que je n'ai plus internet ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "reseau",
   "signal",
   "donnee",
   "connexion",
   "savoir",
   "ordinateur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_internet_2176",
  "question": "Pourquoi le jeu en ligne coupe quand maman téléphone ?",
  "category": "technologies",
  "subTheme": "technologies_internet",
  "keywords": [
   "reseau",
   "connexion",
   "donnee",
   "signal",
   "couper",
   "jeu"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2091",
  "question": "Comment on a fabriqué la toute première voiture ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "moteur",
   "roue",
   "invention",
   "vehicule",
   "combustion",
   "avoir",
   "premiere"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2092",
  "question": "Pourquoi on a inventé l'avion alors qu'on n'a pas d'ailes ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "avion",
   "vol",
   "portance",
   "ingenierie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2093",
  "question": "Comment quelqu'un a eu l'idée de fabriquer un téléphone ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "invention",
   "communication",
   "telephone",
   "electricite",
   "avoir",
   "idee"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2094",
  "question": "Pourquoi on a inventé les ordinateurs ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "ordinateur",
   "calcul",
   "donnee",
   "technologies",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2095",
  "question": "Comment on gardait la nourriture froide avant les frigos ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "glace",
   "conservation",
   "froid",
   "isolation",
   "garder",
   "nourriture"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2096",
  "question": "Pourquoi on a fabriqué les roues avec une forme ronde ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "roue",
   "cercle",
   "mouvement",
   "friction",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2097",
  "question": "Comment on fait pour inventer une nouvelle machine ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "invention",
   "ingenierie",
   "prototype",
   "mecanisme",
   "faire",
   "machine"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2098",
  "question": "Comment les enfants peuvent devenir des inventeurs ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "invention",
   "prototype",
   "observation",
   "conception",
   "pouvoir",
   "enfant"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2099",
  "question": "Comment on voyait la nuit avant l'invention des ampoules ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "bougie",
   "combustion",
   "lumiere",
   "obscurite",
   "voir",
   "nuit"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_inventions_2100",
  "question": "Pourquoi on fabrique sans cesse de nouveaux téléphones ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "technologies",
   "innovation",
   "composant",
   "performance",
   "fabriquer",
   "telephone"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2101",
  "question": "Comment on a inventé les jouets à moteur ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "moteur",
   "energie",
   "mouvement",
   "ingenierie",
   "avoir",
   "jouet"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2102",
  "question": "Pourquoi on a créé la fermeture éclair pour fermer les manteaux ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "fermeture",
   "mecanisme",
   "invention",
   "tissu",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2103",
  "question": "Pourquoi les inventions ratent très souvent au début ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "invention",
   "test",
   "ajustement",
   "prototype"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2104",
  "question": "Pourquoi on crée des machines pour nettoyer la maison à notre place ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "automatisation",
   "robot",
   "temps",
   "efficacite",
   "creer",
   "machine"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2105",
  "question": "Comment on fait pour dessiner les plans d'une invention ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "dessin",
   "plan",
   "invention",
   "construction",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2106",
  "question": "Pourquoi on continue tout le temps d'inventer des choses ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "innovation",
   "outil",
   "progre",
   "technologies",
   "inventer",
   "temps"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2177",
  "question": "Comment a-t-on inventé le ruban adhésif transparent ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "invention",
   "adhesif",
   "colle",
   "plastique",
   "inventer",
   "ruban"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2178",
  "question": "Pourquoi les lettres du clavier sont toutes mélangées ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "clavier",
   "mecanique",
   "invention",
   "qwerty",
   "etre",
   "lettre"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2179",
  "question": "Qui a décidé la taille d'une carte bancaire ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "standard",
   "taille",
   "carte",
   "norme",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_inventions_2180",
  "question": "Comment marchait le premier réveil sans aucune électricité ?",
  "category": "technologies",
  "subTheme": "technologies_inventions",
  "keywords": [
   "ressort",
   "energie",
   "mecanisme",
   "engrenage",
   "reveil"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2107",
  "question": "Comment le jeu vidéo sait qu'il doit me donner des points ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "programmation",
   "algorithme",
   "code",
   "score",
   "savoir",
   "jeu"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2108",
  "question": "Pourquoi le bouton rouge fait fermer la fenêtre sur l'écran ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "ordinateur",
   "logiciel",
   "instruction",
   "interface",
   "faire",
   "bouton"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2109",
  "question": "Comment on apprend à la machine à laver son temps de lavage ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "programme",
   "bouton",
   "circuit",
   "microcontroleur",
   "apprendre",
   "machine"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2110",
  "question": "Comment l'ordinateur fait pour réfléchir sans avoir de cerveau ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "ordinateur",
   "processeur",
   "code",
   "electricite",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2111",
  "question": "Comment on écrit toutes les règles du jeu vidéo ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "code",
   "ordinateur",
   "programmeur",
   "algorithme",
   "regle"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2112",
  "question": "Pourquoi le personnage saute quand je touche la croix sur la manette ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "manette",
   "circuit",
   "programme",
   "signal",
   "electronique",
   "sauter",
   "personnage"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2113",
  "question": "Comment la calculatrice trouve le résultat de l'opération si vite ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "calculatrice",
   "electricite",
   "processeur",
   "binaire",
   "trouver"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2114",
  "question": "Comment on parle la langue secrète des ordinateurs ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "code",
   "binaire",
   "logiciel",
   "ordinateur",
   "parler",
   "langue"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2115",
  "question": "Comment le feu rouge de la rue sait quand il doit devenir vert ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "capteur",
   "induction",
   "magnetisme",
   "signal",
   "savoir",
   "feu"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2116",
  "question": "Comment l'alarme sait exactement l'heure qu'il est pour sonner ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "horloge",
   "temps",
   "circuit",
   "quartz",
   "savoir",
   "alarme"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2117",
  "question": "Comment on fait pour ajouter de nouveaux niveaux dans un jeu ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "programme",
   "code",
   "jeu video",
   "developpement",
   "faire",
   "niveau"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2118",
  "question": "Pourquoi les jeux vidéo se bloquent et ont des bugs parfois ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "code",
   "ordinateur",
   "bug",
   "logiciel",
   "instruction",
   "bloquer",
   "jeu"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2181",
  "question": "Pourquoi mon personnage se bloque contre un mur invisible ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "programme",
   "collision",
   "limite",
   "jeu",
   "bloquer",
   "personnage"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2182",
  "question": "Comment le distributeur rend exactement la bonne monnaie ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "calcul",
   "capteur",
   "algorithme",
   "monnaie",
   "rendre",
   "distributeur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2183",
  "question": "Comment le correcteur du téléphone devine mon prochain mot ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "algorithme",
   "statistique",
   "memoire",
   "probabilite",
   "telephoner",
   "correcteur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2184",
  "question": "Pourquoi la calculatrice affiche Erreur si je divise mal ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "calculatrice",
   "division",
   "zero",
   "algorithme",
   "mathematique",
   "afficher"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2185",
  "question": "Comment la porte automatique du magasin me voit arriver ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "capteur",
   "mouvement",
   "infrarouge",
   "detection",
   "voir",
   "porte"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2186",
  "question": "Comment l'ordinateur garde l'heure quand il est débranché ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "ordinateur",
   "pile",
   "horloge",
   "electricite",
   "garder"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_programmes_2187",
  "question": "Pourquoi le monstre répète toujours le même chemin exact ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "algorithme",
   "instruction",
   "boucle",
   "programme",
   "repeter",
   "monstre"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_programmes_2188",
  "question": "Comment la caisse du supermarché reconnaît le code-barres ?",
  "category": "technologies",
  "subTheme": "technologies_programmes",
  "keywords": [
   "scanner",
   "code-barre",
   "capteur",
   "donnee",
   "lumiere",
   "caisse"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2119",
  "question": "Comment l'aspirateur voit les meubles pour ne pas se cogner ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "capteur",
   "infrarouge",
   "technologies",
   "voir",
   "aspirateur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2120",
  "question": "Pourquoi on fabrique des robots qui nous ressemblent ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robotique",
   "anthropomorphisme",
   "ingenierie",
   "interaction",
   "fabriquer",
   "robot"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2121",
  "question": "Comment le bras de l'usine arrive à porter des choses très lourdes ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "moteur",
   "acier",
   "electricite",
   "force",
   "arriver",
   "bras"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2122",
  "question": "Comment un robot fait pour réfléchir tout seul ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "ordinateur",
   "programme",
   "capteur",
   "algorithme",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2123",
  "question": "Comment le robot arrive à marcher sur ses jambes sans tomber ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "equilibre",
   "capteur",
   "moteur",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2124",
  "question": "Pourquoi on envoie des robots pour explorer l'espace à la place des humains ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "espace",
   "robot",
   "exploration",
   "astronomie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2125",
  "question": "Comment un chien robot arrive à courir si vite ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robotique",
   "moteur",
   "electricite",
   "articulation",
   "arriver",
   "chien"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2126",
  "question": "Pourquoi les robots ne sentent jamais la douleur ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "douleur",
   "capteur",
   "nerf",
   "sentir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2127",
  "question": "Pourquoi le robot utilise des caméras à la place de vrais yeux ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "camera",
   "capteur",
   "robot",
   "vision",
   "utiliser"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2128",
  "question": "Pourquoi les robots n'ont pas besoin de dormir ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "electricite",
   "batterie",
   "machine",
   "electronique",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2129",
  "question": "Comment on fabrique les muscles des robots ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "moteur",
   "electricite",
   "energie",
   "mouvement",
   "fabriquer",
   "muscle"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2130",
  "question": "Comment on apprend à un robot à faire du vélo ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "programmation",
   "equilibre",
   "capteur",
   "apprendre"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2131",
  "question": "Comment les robots arrivent à aider les chirurgiens dans l'hôpital ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "chirurgie",
   "precision",
   "medecine",
   "arriver"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_robots_2132",
  "question": "Pourquoi certains robots se déplacent avec des roues au lieu de jambes ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "roue",
   "energie",
   "stabilite"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2189",
  "question": "Pourquoi l'aspirateur robot tourne en rond dans le coin ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "capteur",
   "obstacle",
   "algorithme",
   "tourner",
   "aspirateur"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2190",
  "question": "Comment le robot de piscine grimpe sur les murs ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "aspiration",
   "pression",
   "piscine",
   "grimper"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2191",
  "question": "Comment le drone arrive à rester immobile en l'air ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "drone",
   "helice",
   "poussee",
   "equilibre",
   "capteur",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2192",
  "question": "Pourquoi le bras mécanique de l'usine fait des secousses ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "mecanique",
   "robot",
   "moteur",
   "reparation",
   "faire",
   "bras"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2193",
  "question": "Comment la tondeuse robot repère où est l'herbe haute ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "capteur",
   "tonte",
   "mecanisme",
   "etre",
   "tondeuse"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_robots_2194",
  "question": "Pourquoi le robot jouet tombe sur les gros tapis ?",
  "category": "technologies",
  "subTheme": "technologies_robots",
  "keywords": [
   "robot",
   "moteur",
   "frottement",
   "equilibre",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_securite_numerique_2133",
  "question": "Pourquoi on doit taper un mot de passe pour allumer la tablette ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "securite",
   "protection",
   "acces",
   "donnee",
   "devoir",
   "mot"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_securite_numerique_2134",
  "question": "Comment le téléphone reconnaît que c'est bien mon doigt qui appuie ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "empreinte",
   "capteur",
   "numerique",
   "biometrie",
   "telephoner",
   "telephone"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_securite_numerique_2135",
  "question": "Comment des voleurs arrivent à rentrer dans l'ordinateur ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "ordinateur",
   "internet",
   "securite",
   "piratage",
   "arriver",
   "voleur"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2136",
  "question": "Pourquoi on ne doit jamais discuter avec les inconnus dans les jeux ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "inconnu",
   "securite",
   "internet",
   "protection",
   "devoir"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2137",
  "question": "Comment un virus arrive à rentrer dans l'ordinateur pour le bloquer ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "virus",
   "ordinateur",
   "logiciel",
   "securite",
   "donnee",
   "arriver"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2138",
  "question": "Comment l'antivirus arrive à soigner un ordinateur malade ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "antivirus",
   "ordinateur",
   "logiciel",
   "securite",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_securite_numerique_2139",
  "question": "Pourquoi il y a un dessin de cadenas en haut de l'écran internet ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "cadenas",
   "internet",
   "securite",
   "chiffrement",
   "avoir",
   "dessin"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_securite_numerique_2140",
  "question": "Comment on fait pour empêcher quelqu'un de nous parler sur la console ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "blocage",
   "parametre",
   "confidentialite",
   "securite",
   "faire",
   "parler"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2141",
  "question": "Pourquoi maman ne donne pas les numéros de sa carte partout ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "argent",
   "securite",
   "donnee",
   "banque",
   "donner",
   "numeros"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2142",
  "question": "Pourquoi on doit cacher le clavier quand on tape son code pour l'argent ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "code",
   "securite",
   "confidentialite",
   "protection",
   "devoir",
   "clavier"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2143",
  "question": "Comment quelqu'un peut fouiller notre téléphone de loin ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "internet",
   "securite",
   "donnee",
   "piratage",
   "pouvoir",
   "telephone"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2144",
  "question": "Comment on sait si un mail reçu dans la boîte est dangereux ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "phishing",
   "securite",
   "internet",
   "alerte",
   "savoir",
   "mail"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2145",
  "question": "Pourquoi on doit demander l'autorisation avant de télécharger un nouveau jeu ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "securite",
   "controle",
   "autorisation",
   "numerique",
   "devoir"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2146",
  "question": "Comment faire quand on a oublié son mot de passe ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "mot de passe",
   "securite",
   "compte",
   "reinitialisation",
   "faire",
   "mot"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2147",
  "question": "Pourquoi il y a des règles d'âge minimum écrites sur les boîtes de jeux ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "regle",
   "securite",
   "contenu",
   "pegi",
   "adaptation",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2148",
  "question": "Pourquoi on ne met pas toutes ses photos sur internet ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "internet",
   "vie privee",
   "donnee",
   "confidentialite",
   "mettre",
   "photo"
  ],
  "isSensitive": true
 },
 {
  "id": "technologies_securite_numerique_2195",
  "question": "Pourquoi l'écran se verrouille tout seul quand je pars ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "verrouillage",
   "securite",
   "economie",
   "capteur",
   "ecran"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_securite_numerique_2196",
  "question": "Comment la tablette reconnaît mon visage dans le noir ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "infrarouge",
   "capteur",
   "lumiere",
   "reconnaissance",
   "tablette"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_securite_numerique_2197",
  "question": "Pourquoi le site demande de cliquer sur des images ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "ordinateur",
   "robot",
   "securite",
   "humain",
   "demander",
   "site"
  ],
  "isSensitive": false
 },
 {
  "id": "technologies_securite_numerique_2198",
  "question": "Comment le téléphone reconnaît qu'un SMS est une arnaque ?",
  "category": "technologies",
  "subTheme": "technologies_securite_numerique",
  "keywords": [
   "algorithme",
   "securite",
   "filtre",
   "donnee",
   "telephoner",
   "telephone"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_avion_2199",
  "question": "Pourquoi les avions ne tombent pas ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "air",
   "aile",
   "portance",
   "vitesse",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2200",
  "question": "Comment l'avion fait pour reculer ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "tracteur",
   "moteur",
   "poussee",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2201",
  "question": "Où dorment les avions la nuit ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "aeroport",
   "tarmac",
   "hangar",
   "maintenance",
   "dormir",
   "avion"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2202",
  "question": "Pourquoi l'avion fait autant de bruit ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "moteur",
   "air",
   "vibration",
   "son",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2203",
  "question": "Est-ce qu'il y a une clé pour démarrer l'avion ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "moteur",
   "pilote",
   "cockpit",
   "avoir",
   "cle"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2204",
  "question": "Comment le pilote sait où aller dans le ciel ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "pilote",
   "navigation",
   "gps",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2205",
  "question": "Pourquoi les hublots sont tout petits ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "hublot",
   "solidite",
   "pression",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2206",
  "question": "Est-ce que les avions ont un klaxon ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "pilote",
   "radio",
   "communication",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2207",
  "question": "Où va la fumée blanche derrière l'avion ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "condensation",
   "vapeur",
   "glace",
   "aller",
   "fumee"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2208",
  "question": "Comment on respire quand l'avion est très haut ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "pression",
   "oxygene",
   "altitude",
   "pressurisation",
   "respirer"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2209",
  "question": "Pourquoi les avions ont des lumières qui clignotent ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "securite",
   "lumiere",
   "navigation",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2210",
  "question": "Est-ce que les oiseaux peuvent casser un avion ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "aviation",
   "collision",
   "vitesse",
   "impact",
   "pouvoir",
   "oiseau"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2211",
  "question": "Comment les avions freinent dans le ciel ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "freinage",
   "aerodynamique",
   "trainee",
   "freiner"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2212",
  "question": "Pourquoi il y a des bouts qui bougent sur les ailes ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "aile",
   "gouverne",
   "pilotage",
   "avoir",
   "bout"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2213",
  "question": "Où vont les valises dans l'avion ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "valise",
   "soute",
   "bagage",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2214",
  "question": "Comment l'avion fait pour voler dans les nuages ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "aile",
   "portance",
   "vitesse",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2215",
  "question": "Est-ce qu'un avion peut s'arrêter en l'air ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "vitesse",
   "portance",
   "aerodynamisme",
   "pouvoir",
   "air"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2216",
  "question": "Pourquoi les roues rentrent après le décollage ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "aerodynamisme",
   "trainee",
   "vol",
   "rentrer",
   "roue"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2217",
  "question": "Comment on met de l'essence dans un avion ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "kerosene",
   "reservoir",
   "avitaillement",
   "mettre",
   "essence"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_avion_2218",
  "question": "Pourquoi on a mal aux oreilles dans l'avion ?",
  "category": "transports",
  "subTheme": "transports_avion",
  "keywords": [
   "avion",
   "oreille",
   "pression",
   "tympan",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2219",
  "question": "Pourquoi les bateaux en fer ne coulent pas ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "flottaison",
   "poids",
   "archimede",
   "bateau",
   "couler"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2220",
  "question": "Comment le bateau avance sans moteur ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "voile",
   "vent",
   "poussee",
   "energie",
   "avancer",
   "bateau"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2221",
  "question": "Où va l'eau quand le bateau passe ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "bateau",
   "eau",
   "vague",
   "deplacement",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2222",
  "question": "Pourquoi les bateaux font des vagues ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "bateau",
   "eau",
   "vague",
   "deplacement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2223",
  "question": "Est-ce que les bateaux ont des freins ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "bateau",
   "frein",
   "inertie",
   "hydrodynamique",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2224",
  "question": "Comment le capitaine voit la nuit ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "radar",
   "bateau",
   "lumiere",
   "navigation",
   "voir",
   "capitaine"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2225",
  "question": "Pourquoi il y a de la mousse derrière le bateau ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "helice",
   "bateau",
   "bulle",
   "pression",
   "avoir",
   "mousse"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2226",
  "question": "Comment le bateau s'arrête sans glisser sur l'eau ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "bateau",
   "ancre",
   "sediment",
   "immobilite",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2227",
  "question": "Est-ce que l'ancre touche toujours le fond ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "bateau",
   "ancre",
   "fond marin",
   "stabilite",
   "toucher"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2228",
  "question": "Pourquoi les voiles sont toujours blanches ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "voile",
   "bateau",
   "tissu",
   "soleil",
   "couleur",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2229",
  "question": "Comment on met le bateau dans l'eau ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "bateau",
   "flottaison",
   "rampe",
   "grue",
   "mettre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2230",
  "question": "Est-ce qu'un bateau peut couler à cause de la pluie ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "bateau",
   "coque",
   "etancheite",
   "evacuation",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2231",
  "question": "Pourquoi les sous-marins peuvent aller sous l'eau ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "sous-marin",
   "ballast",
   "masse",
   "immersion",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2232",
  "question": "Où dorment les marins sur un bateau ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "bateau",
   "marin",
   "couchette",
   "cabine",
   "navigation",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2233",
  "question": "Comment le bateau fait pour tourner ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "gouvernail",
   "eau",
   "direction",
   "poussee",
   "faire",
   "bateau"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2234",
  "question": "Pourquoi le bateau penche quand il y a du vent ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "vent",
   "voile",
   "pression",
   "equilibre",
   "avoir",
   "bateau"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2235",
  "question": "Est-ce que les poissons ont peur des bateaux ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "poisson",
   "bateau",
   "vibration",
   "bruit",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2236",
  "question": "Comment on sait où est le port sur l'eau ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "gps",
   "bouee",
   "navigation",
   "port",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2237",
  "question": "Pourquoi on met des pneus sur le côté des bateaux ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "pneu",
   "bateau",
   "defense",
   "amortisseur",
   "mettre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_bateau_2238",
  "question": "Est-ce qu'un bateau peut traverser tout l'océan sans s'arrêter ?",
  "category": "transports",
  "subTheme": "transports_bateau",
  "keywords": [
   "bateau",
   "ocean",
   "carburant",
   "autonomie",
   "moteur",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2239",
  "question": "Pourquoi la voiture fume par derrière ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "moteur",
   "combustion",
   "echappement",
   "gaz",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2240",
  "question": "Est-ce que la fumée des voitures salit les nuages ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "pollution",
   "nuage",
   "particule",
   "atmosphere",
   "fumee"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2241",
  "question": "Comment on fait pour moins polluer en voiture ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "pollution",
   "carburant",
   "transport",
   "ecologie",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2242",
  "question": "Pourquoi les avions salissent le ciel ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "avion",
   "moteur",
   "gaz",
   "combustion"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2243",
  "question": "Est-ce que les bateaux polluent l'eau des poissons ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "pollution",
   "bateau",
   "eau",
   "poisson",
   "polluer"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2244",
  "question": "Pourquoi on ne prend pas tous le vélo ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "velo",
   "distance",
   "energie",
   "deplacement",
   "prendre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2245",
  "question": "Pourquoi la voiture électrique pollue moins ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "electricite",
   "echappement",
   "carburant",
   "combustion",
   "polluer",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2246",
  "question": "Est-ce que le train pollue moins que la voiture ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "transport",
   "pollution",
   "energie",
   "electricite",
   "polluer",
   "train"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2247",
  "question": "Pourquoi on coupe des arbres pour faire des routes ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "infrastructure",
   "amenagement",
   "route",
   "vehicule",
   "couper",
   "arbre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2248",
  "question": "Où vont les vieilles voitures cassées ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "recyclage",
   "metal",
   "demontage",
   "dechet",
   "aller",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2249",
  "question": "Que fait-on des vieux pneus de voiture ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "pneu",
   "recyclage",
   "caoutchouc",
   "transformation"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2250",
  "question": "Pourquoi l'essence sent mauvais ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "petrole",
   "odeur",
   "molecule",
   "hydrocarbure",
   "sentir",
   "essence"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_ecologie_2251",
  "question": "Est-ce que les bus électriques font du bruit ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "bus",
   "electricite",
   "bruit",
   "silence",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2252",
  "question": "Pourquoi on ne met pas de voiles sur tous les bateaux ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "vent",
   "moteur",
   "energie",
   "navigation",
   "mettre",
   "voile"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2253",
  "question": "Est-ce qu'une trottinette pollue l'air ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "trottinette",
   "pollution",
   "air",
   "moteur",
   "polluer"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2254",
  "question": "Où trouve-t-on l'électricité pour les voitures ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "electricite",
   "batterie",
   "recharge",
   "energie"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_ecologie_2255",
  "question": "Pourquoi on doit rouler moins vite pour polluer moins ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "vitesse",
   "moteur",
   "carburant",
   "pollution",
   "energie",
   "devoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2256",
  "question": "Est-ce que la fumée des voitures fait fondre la glace ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "co2",
   "effet de serre",
   "rechauffement",
   "glace",
   "faire",
   "fumee"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2257",
  "question": "Est-ce que faire trop de bruit, ça pollue aussi ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "pollution",
   "bruit",
   "sante",
   "acoustique",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_ecologie_2258",
  "question": "Comment le vent peut faire avancer sans polluer ?",
  "category": "transports",
  "subTheme": "transports_ecologie",
  "keywords": [
   "vent",
   "energie",
   "voile",
   "propulsion",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2259",
  "question": "Est-ce que les voitures voleront un jour ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "voiture",
   "vol",
   "aerodynamisme",
   "transport"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2260",
  "question": "Comment on ira sur Mars plus tard ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "fusee",
   "mar",
   "espace",
   "transport",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2261",
  "question": "Pourquoi on n'a pas encore de téléportation ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "teleportation",
   "matiere",
   "physique",
   "technologies",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2262",
  "question": "Est-ce que les robots vont conduire nos voitures ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "robot",
   "voiture",
   "automatique",
   "capteur",
   "technologies",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2263",
  "question": "Comment les trains pourront aller encore plus vite ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "train",
   "vitesse",
   "aimant",
   "levitation",
   "technologies",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2264",
  "question": "Pourquoi on ne voyage pas dans des tubes ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "infrastructure",
   "ingenierie",
   "securite",
   "cout",
   "voyager",
   "tube"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2265",
  "question": "Est-ce que les vélos pourront rouler tout seuls ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "velo",
   "equilibre",
   "automatisation",
   "transport",
   "rouler"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2266",
  "question": "Comment on voyagera quand il n'y aura plus d'essence ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "electricite",
   "batterie",
   "energie",
   "moteur",
   "avoir",
   "essence"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2267",
  "question": "Est-ce qu'on pourra voyager sous la terre partout ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "tunnel",
   "geologie",
   "technologies",
   "terre",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2268",
  "question": "Pourquoi on ne fait pas des avions transparents ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "aviation",
   "materiau",
   "solidite",
   "pression",
   "faire",
   "avion"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2269",
  "question": "Comment les avions voleront dans l'espace ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "fusee",
   "oxygene",
   "vide",
   "propulsion",
   "avion"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2270",
  "question": "Est-ce qu'on aura des voitures qui nagent ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "vehicule",
   "eau",
   "technologies",
   "transport",
   "avoir",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2271",
  "question": "Pourquoi on n'a pas tous des fusées pour aller à l'école ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "fusee",
   "energie",
   "atmosphere",
   "propulsion",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2272",
  "question": "Comment les avions voleront sans pilote ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "aviation",
   "informatique",
   "automatisation",
   "navigation",
   "avion"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2273",
  "question": "Est-ce qu'un train pourra rouler sur l'eau ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "train",
   "eau",
   "flottaison",
   "poids",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2274",
  "question": "Où on garera les voitures volantes ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "aerien",
   "parking",
   "vertiport",
   "altitude",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2275",
  "question": "Comment on empêchera les voitures volantes de se cogner ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "capteur",
   "collision",
   "trajectoire",
   "informatique",
   "cogner",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2276",
  "question": "Pourra-t-on avoir des chaussures à moteur ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "moteur",
   "batterie",
   "electrique",
   "energie",
   "avoir",
   "chaussure"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2277",
  "question": "Pourquoi les bateaux du futur voleront sur l'eau ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "hydrodynamisme",
   "vitesse",
   "portance",
   "foil",
   "bateau"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_futur_2278",
  "question": "Est-ce qu'une voiture pourra fonctionner avec de l'eau ?",
  "category": "transports",
  "subTheme": "transports_futur",
  "keywords": [
   "energie",
   "moteur",
   "molecule",
   "carburant",
   "pouvoir",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2279",
  "question": "Comment le moteur fait tourner les roues ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "energie",
   "transmission",
   "mouvement",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2280",
  "question": "Pourquoi le moteur chauffe quand on roule ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "chaleur",
   "energie",
   "combustion",
   "chauffer"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2281",
  "question": "Où va l'essence dans la voiture ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "essence",
   "reservoir",
   "moteur",
   "energie",
   "combustion",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2282",
  "question": "Comment l'essence fait pour faire avancer la voiture ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "energie",
   "combustion",
   "mouvement",
   "faire",
   "essence"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_moteurs_2283",
  "question": "Pourquoi le moteur fait du bruit ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "combustion",
   "energie",
   "vibration",
   "faire"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_moteurs_2284",
  "question": "Est-ce qu'il y a du feu dans le moteur ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "combustion",
   "energie",
   "carburant",
   "avoir",
   "feu"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2285",
  "question": "Comment le moteur électrique marche sans essence ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "electricite",
   "batterie",
   "moteur",
   "energie",
   "mouvement",
   "marcher"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2286",
  "question": "Pourquoi il faut mettre de l'huile dans le moteur ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "huile",
   "friction",
   "mecanique",
   "falloir"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_moteurs_2287",
  "question": "Comment le moteur s'arrête quand on coupe le contact ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "electricite",
   "combustion",
   "circuit",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2288",
  "question": "Est-ce que le moteur respire de l'air ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "air",
   "combustion",
   "energie",
   "oxygene",
   "respirer"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_moteurs_2289",
  "question": "Pourquoi le moteur tousse parfois au démarrage ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "demarrage",
   "combustion",
   "carburant"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2290",
  "question": "Comment un petit moteur fait bouger une voiture ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "energie",
   "mouvement",
   "roue",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2291",
  "question": "Où est caché le moteur dans le train ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "locomotive",
   "moteur",
   "mouvement",
   "energie",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2292",
  "question": "Pourquoi le moteur a besoin d'eau pour ne pas brûler ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "chaleur",
   "refroidissement",
   "radiateur",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2293",
  "question": "Est-ce que les moteurs se fatiguent ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "usure",
   "frottement",
   "mecanique"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2294",
  "question": "Comment le moteur de la fusée la pousse vers le haut ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "fusee",
   "moteur",
   "gaz",
   "action-reaction",
   "pousser"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2295",
  "question": "Pourquoi ça sent le chaud près du capot ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "chaleur",
   "combustion",
   "energie",
   "sentir",
   "chaud"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_moteurs_2296",
  "question": "Est-ce qu'un moteur peut tourner à l'envers ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "rotation",
   "energie",
   "sens",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_moteurs_2297",
  "question": "Comment on fabrique un moteur ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "metal",
   "usine",
   "assemblage",
   "fabriquer"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_moteurs_2298",
  "question": "Pourquoi les camions ont des plus gros moteurs ?",
  "category": "transports",
  "subTheme": "transports_moteurs",
  "keywords": [
   "moteur",
   "camion",
   "force",
   "poids",
   "puissance",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2299",
  "question": "Comment on fabrique la route ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "goudron",
   "traval",
   "materiau",
   "construction",
   "fabriquer",
   "route"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2300",
  "question": "Pourquoi la route est grise ou noire ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "bitume",
   "goudron",
   "route",
   "materiau",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2301",
  "question": "Où va l'eau de pluie sur la route ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "pluie",
   "route",
   "drainage",
   "egout",
   "aller",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2302",
  "question": "Comment on fait les lignes blanches sur la route ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "route",
   "peinture",
   "machine",
   "signalisation",
   "faire",
   "ligne"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2303",
  "question": "Pourquoi il y a des trous sur la route ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "route",
   "bitume",
   "erosion",
   "meteo",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2304",
  "question": "Est-ce que la route fond quand il fait trop chaud ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "bitume",
   "temperature",
   "chaleur",
   "route",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2305",
  "question": "Comment on fait passer une route sous la montagne ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "tunnel",
   "roche",
   "foreuse",
   "construction",
   "faire",
   "route"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2306",
  "question": "Pourquoi les routes ont des virages ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "route",
   "virage",
   "terrain",
   "topographie",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2307",
  "question": "Où s'arrêtent les autoroutes ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "autoroute",
   "route",
   "echangeur",
   "terminu",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2308",
  "question": "Comment on sait où construire une route ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "route",
   "ingenieur",
   "terrain",
   "trajet",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2309",
  "question": "Pourquoi il y a des cailloux sous le goudron ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "route",
   "goudron",
   "fondation",
   "drainage",
   "avoir",
   "caillou"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2310",
  "question": "Est-ce que les routes bougent sous la terre ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "sol",
   "route",
   "stabilite",
   "fissure",
   "bouger"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2311",
  "question": "Comment on fait un pont au-dessus de l'eau ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "pont",
   "pilier",
   "fondation",
   "ingenierie",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2312",
  "question": "Pourquoi on met du sel sur la route en hiver ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "sel",
   "glace",
   "temperature",
   "route",
   "congelation",
   "mettre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2313",
  "question": "Est-ce qu'une route peut se casser en deux ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "route",
   "fissure",
   "sol",
   "goudron",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2314",
  "question": "Comment la route peut grimper une montagne très raide ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "route",
   "montagne",
   "pente",
   "lacet",
   "vehicule",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2315",
  "question": "Pourquoi les ronds-points sont ronds ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "rond-point",
   "securite",
   "vitesse",
   "trajectoire",
   "etre",
   "ronds-point"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2316",
  "question": "Comment les routes se croisent sans se toucher ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "route",
   "pont",
   "echangeur",
   "circulation",
   "toucher"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2317",
  "question": "Comment on efface les anciennes lignes sur la route ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "route",
   "peinture",
   "machine",
   "abrasion",
   "ancienne"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_routes_2318",
  "question": "Pourquoi l'autoroute fait plus de bruit que la rue ?",
  "category": "transports",
  "subTheme": "transports_routes",
  "keywords": [
   "vitesse",
   "bruit",
   "pneu",
   "moteur",
   "faire",
   "autoroute"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_securite_2319",
  "question": "Pourquoi il faut toujours attacher sa ceinture ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "securite",
   "voiture",
   "mouvement",
   "ceinture",
   "falloir"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2320",
  "question": "Comment l'airbag sait quand il doit se gonfler ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "airbag",
   "capteur",
   "deceleration",
   "securite",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_securite_2321",
  "question": "Où va la ceinture quand on la détache ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "ceinture",
   "ressort",
   "mecanisme",
   "enrouleur",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_securite_2322",
  "question": "Pourquoi les voitures ont des freins sur chaque roue ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "freinage",
   "stabilite",
   "friction",
   "securite",
   "avoir",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_securite_2323",
  "question": "Est-ce que le casque de vélo protège vraiment la tête ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "casque",
   "securite",
   "velo",
   "protection",
   "choc",
   "proteger"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_securite_2324",
  "question": "Comment le radar sait qu'on roule trop vite ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "radar",
   "vitesse",
   "onde",
   "mesure",
   "savoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_securite_2325",
  "question": "Pourquoi il y a des feux rouges ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "feu",
   "securite",
   "circulation",
   "stop",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2326",
  "question": "Est-ce que la voiture peut s'arrêter toute seule ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "freinage",
   "conducteur",
   "securite",
   "vehicule",
   "pouvoir",
   "voiture"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2327",
  "question": "Comment le siège auto protège les bébés ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "securite",
   "voiture",
   "siege",
   "protection",
   "proteger"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2328",
  "question": "Pourquoi on ne peut pas rouler au milieu de la route ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "securite",
   "route",
   "vehicule",
   "collision",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2329",
  "question": "Est-ce qu'on peut ouvrir la porte quand on roule ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "securite",
   "voiture",
   "porte",
   "vitesse",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2330",
  "question": "Comment on fait s'il n'y a plus de freins ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "freinage",
   "securite",
   "ralentissement",
   "conduite",
   "faire",
   "frein"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2331",
  "question": "Pourquoi il faut regarder à gauche puis à droite ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "securite",
   "vehicule",
   "observation",
   "traversee",
   "falloir"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2332",
  "question": "Est-ce que les vitres de la voiture peuvent se casser ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "verre",
   "voiture",
   "securite",
   "choc",
   "pouvoir",
   "vitre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_securite_2333",
  "question": "Comment les pompiers sauvent les gens bloqués en voiture ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "pompier",
   "securite",
   "vehicule",
   "outil",
   "bloquer"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2334",
  "question": "Pourquoi on doit mettre un gilet jaune quand on est en panne ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "securite",
   "visibilite",
   "gilet",
   "route",
   "devoir"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2335",
  "question": "Est-ce que le klaxon sert à éviter les accidents ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "klaxon",
   "securite",
   "avertissement",
   "collision",
   "servir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_securite_2336",
  "question": "Comment le passage piéton protège les gens ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "pieton",
   "securite",
   "route",
   "priorite",
   "proteger",
   "passage"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2337",
  "question": "Pourquoi les voitures ont des phares la journée ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "visibilite",
   "securite",
   "route",
   "voiture",
   "avoir"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_securite_2338",
  "question": "À quoi sert le triangle rouge dans le coffre ?",
  "category": "transports",
  "subTheme": "transports_securite",
  "keywords": [
   "securite",
   "voiture",
   "signalisation",
   "prevention",
   "avoir",
   "triangle"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_train_2339",
  "question": "Comment le train reste sur les rails ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "rail",
   "roue",
   "mecanique",
   "rester"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2340",
  "question": "Pourquoi le train ne peut pas tourner tout seul ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "rail",
   "roue",
   "trajectoire",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2341",
  "question": "Où va le train quand il arrive au bout des rails ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "rail",
   "gare",
   "aiguillage",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2342",
  "question": "Comment le train avance avec l'électricité ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "electricite",
   "moteur",
   "cable",
   "energie",
   "avancer",
   "train"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2343",
  "question": "Pourquoi il y a des cailloux sous les rails du train ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "rail",
   "ballast",
   "train",
   "stabilite",
   "avoir",
   "caillou"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2344",
  "question": "Est-ce que les trains ont un volant ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "rail",
   "roue",
   "direction",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2345",
  "question": "Comment on fait changer le train de rail ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "aiguillage",
   "rail",
   "mecanique",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2346",
  "question": "Pourquoi les trains s'attachent ensemble ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "wagon",
   "traction",
   "attelage"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2347",
  "question": "Est-ce que le train peut dérailler ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "rail",
   "roue",
   "mecanique",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2348",
  "question": "Comment le train freine s'il est très lourd ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "frein",
   "friction",
   "roue",
   "energie",
   "air comprime",
   "freiner",
   "train"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2349",
  "question": "Pourquoi le train klaxonne avant les gares ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "securite",
   "signal sonore",
   "gare"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2350",
  "question": "Où dort le conducteur du train la nuit ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "conducteur",
   "train",
   "repos",
   "domicile",
   "service",
   "dormir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2351",
  "question": "Comment les portes du train s'ouvrent toutes seules ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "porte",
   "moteur",
   "conducteur",
   "electricite",
   "porter"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2352",
  "question": "Est-ce qu'un train peut reculer ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "moteur",
   "conduite",
   "sens",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2353",
  "question": "Pourquoi les rails chauffent en été ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "metal",
   "chaleur",
   "dilatation",
   "soleil",
   "chauffer",
   "rail"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2354",
  "question": "Comment le courant passe du fil au train ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "electricite",
   "train",
   "pantographe",
   "catenaire",
   "passer",
   "courant"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2355",
  "question": "Est-ce que les trains peuvent rouler dans la neige ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "neige",
   "rail",
   "adherence",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2356",
  "question": "Pourquoi les trains de marchandises sont si longs ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "marchandise",
   "wagon",
   "traction",
   "etre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2357",
  "question": "Pourquoi les wagons ne se détachent pas ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "wagon",
   "attelage",
   "acier"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_train_2358",
  "question": "Où vont les toilettes dans le train ?",
  "category": "transports",
  "subTheme": "transports_train",
  "keywords": [
   "train",
   "toilette",
   "reservoir",
   "entretien",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2359",
  "question": "Comment le vélo tient debout quand on roule ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "equilibre",
   "rotation",
   "vitesse",
   "tenir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2360",
  "question": "Pourquoi la chaîne fait avancer la roue ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "chaine",
   "mouvement",
   "energie",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2361",
  "question": "Où va l'air quand on gonfle le pneu ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "air",
   "pneu",
   "pression",
   "molecule",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2362",
  "question": "Comment on change de vitesse sur un vélo ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "vitesse",
   "chaine",
   "derailleur",
   "changer"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2363",
  "question": "Pourquoi il y a des crans sur les pneus de vélo ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "pneu",
   "adherence",
   "friction",
   "traction",
   "avoir",
   "cran"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2364",
  "question": "Est-ce que la chaîne du vélo peut se casser ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "chaine",
   "metal",
   "usure",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2365",
  "question": "Comment les freins arrêtent les roues du vélo ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "frein",
   "friction",
   "velo",
   "mouvement",
   "arreter"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2366",
  "question": "Pourquoi la roue avant tourne quand on tourne le guidon ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "guidon",
   "roue",
   "mecanique",
   "direction",
   "tourner"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2367",
  "question": "Est-ce qu'on peut rouler sans les mains en sécurité ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "securite",
   "guidon",
   "equilibre",
   "pouvoir",
   "main"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_velo_2368",
  "question": "Comment la dynamo allume la lumière du vélo ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "dynamo",
   "electricite",
   "mouvement",
   "energie",
   "allumer"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2369",
  "question": "Pourquoi la selle du vélo est toute fine ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "pedalage",
   "mecanique",
   "mouvement",
   "etre",
   "selle"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2370",
  "question": "Pourquoi on tombe quand on s'arrête en vélo ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "equilibre",
   "gravite",
   "mouvement",
   "stabilite",
   "tomber"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2371",
  "question": "Comment on répare un trou dans un pneu de vélo ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "chambre a air",
   "rustine",
   "pression",
   "reparer",
   "trou"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_velo_2372",
  "question": "Est-ce que le vélo avance mieux dans les descentes ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "vitesse",
   "gravite",
   "pente",
   "avancer"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2373",
  "question": "Pourquoi c'est dur de pédaler quand on monte une côte ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "gravite",
   "pente",
   "effort",
   "etre",
   "cote"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2374",
  "question": "Pourquoi les pédales tournent en rond ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "pedalier",
   "mouvement",
   "transmission",
   "tourner",
   "pedale"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2375",
  "question": "Est-ce qu'un vélo peut rouler sur la glace ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "glace",
   "adherence",
   "friction",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2376",
  "question": "Pourquoi il y a des rayons dans la roue du vélo ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "roue",
   "rayon",
   "tension",
   "structure",
   "equilibre",
   "avoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2377",
  "question": "Comment on fait du vélo à deux places ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "tandem",
   "pedalage",
   "transmission",
   "synchronisation",
   "faire",
   "velo"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_velo_2378",
  "question": "Est-ce que le vélo électrique roule tout seul ?",
  "category": "transports",
  "subTheme": "transports_velo",
  "keywords": [
   "velo",
   "moteur",
   "assistance",
   "energie",
   "rouler"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2379",
  "question": "Pourquoi la voiture avance quand on appuie sur la pédale ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "moteur",
   "energie",
   "roue",
   "acceleration",
   "avancer",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2380",
  "question": "Comment le volant fait tourner les roues devant ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "volant",
   "roue",
   "direction",
   "mecanisme",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2381",
  "question": "Où s'en va la pluie sur le pare-brise ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "pluie",
   "pare-brise",
   "vent",
   "mouvement",
   "aller"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2382",
  "question": "Pourquoi les voitures ont besoin d'une batterie ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "batterie",
   "energie",
   "electricite",
   "moteur",
   "avoir",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2383",
  "question": "Est-ce qu'il y a un trou entre le coffre et les roues ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "chassi",
   "voiture",
   "structure",
   "mecanique",
   "avoir",
   "trou"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2384",
  "question": "Comment la voiture sait qu'elle n'a plus d'essence ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "reservoir",
   "flotteur",
   "capteur",
   "carburant",
   "jauge",
   "savoir",
   "voiture"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2385",
  "question": "Pourquoi les roues sont toujours rondes ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "cercle",
   "mouvement",
   "rotation",
   "friction",
   "etre",
   "roue"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2386",
  "question": "Est-ce qu'une voiture peut rouler sans portes ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "voiture",
   "moteur",
   "securite",
   "mecanique",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2387",
  "question": "Comment on met le chauffage dans la voiture ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "moteur",
   "chaleur",
   "ventilation",
   "radiateur",
   "mettre",
   "chauffage"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2388",
  "question": "Pourquoi la clé fait démarrer la voiture ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "cle",
   "moteur",
   "electricite",
   "circuit",
   "faire"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2389",
  "question": "Est-ce que la voiture peut reculer sans s'arrêter avant ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "voiture",
   "moteur",
   "vitesse",
   "mecanique",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2390",
  "question": "Comment la radio arrive dans la voiture ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "antenne",
   "onde",
   "radio",
   "signal",
   "arriver"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2391",
  "question": "Pourquoi l'aiguille monte quand on roule vite ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "vitesse",
   "compteur",
   "capteur",
   "roue",
   "monter",
   "aiguille"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2392",
  "question": "Où sont les amortisseurs qui font rebondir la voiture ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "roue",
   "suspension",
   "choc",
   "voiture",
   "etre",
   "amortisseur"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2393",
  "question": "Comment l'eau des essuie-glaces sort toute seule ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "pompe",
   "pression",
   "moteur",
   "lave-glace",
   "sortir",
   "eau"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2394",
  "question": "Est-ce qu'on peut bloquer le volant de la voiture ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "volant",
   "securite",
   "mecanisme",
   "antivol",
   "pouvoir"
  ],
  "isSensitive": true
 },
 {
  "id": "transports_voiture_2395",
  "question": "Pourquoi les fenêtres descendent quand on appuie sur un bouton ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "electricite",
   "moteur",
   "bouton",
   "circuit",
   "appuyer",
   "fenetre"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2396",
  "question": "Comment on allume les phares pour voir la nuit ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "electricite",
   "batterie",
   "interrupteur",
   "eclairage",
   "allumer",
   "phare"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2397",
  "question": "Est-ce que les voitures peuvent rouler sur trois roues ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "roue",
   "equilibre",
   "voiture",
   "stabilite",
   "pouvoir"
  ],
  "isSensitive": false
 },
 {
  "id": "transports_voiture_2398",
  "question": "Pourquoi la voiture fait des clics quand on met le clignotant ?",
  "category": "transports",
  "subTheme": "transports_voiture",
  "keywords": [
   "electricite",
   "relai",
   "interrupteur",
   "circuit",
   "faire",
   "voiture"
  ],
  "isSensitive": false
 }
] as any;
