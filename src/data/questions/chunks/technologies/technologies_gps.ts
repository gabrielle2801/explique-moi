import { QuestionItem } from "../../types";

const questions: QuestionItem[] = [
  {
    "question": "Comment le téléphone sait où on est sur la route ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Ton téléphone reçoit des signaux envoyés par des satellites qui tournent dans le ciel.",
      "age_6": "Des satellites envoient des ondes vers ton téléphone pour calculer ta position précise sur une carte.",
      "age_7": "Le récepteur capte le temps de trajet des ondes depuis plusieurs satellites pour définir tes coordonnées géographiques.",
      "age_8": "La triangulation des signaux satellites permet au processeur de calculer une position exacte grâce à la vitesse de la lumière."
    },
    "keywords": [
      "gps",
      "satellite",
      "signal",
      "position",
      "telephoner",
      "telephone"
    ],
    "activity": {
      "title": "Observation de carte",
      "description": "Ouvre une application de cartographie et observe le point bleu qui indique ta position actuelle sur la carte."
    },
    "isSensitive": false,
    "id": "technologies_gps_2063"
  },
  {
    "question": "Pourquoi la carte du GPS bouge quand la voiture avance ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le GPS utilise des satellites pour savoir exactement où se trouve la voiture sur la route.",
      "age_6": "La voiture bouge, donc le GPS met à jour sa position pour montrer le bon chemin.",
      "age_7": "Des signaux radio calculent votre position précise, permettant à la carte de suivre votre déplacement réel.",
      "age_8": "Le récepteur GPS calcule sa géolocalisation par triangulation satellite, mettant à jour les coordonnées en temps réel."
    },
    "keywords": [
      "gps",
      "satellite",
      "position",
      "signal",
      "bouger",
      "carte"
    ],
    "activity": {
      "title": "Observation du trajet",
      "description": "Regarde l'écran du GPS pendant un trajet en voiture pour voir la flèche avancer sur la ligne bleue."
    },
    "isSensitive": false,
    "id": "technologies_gps_2064"
  },
  {
    "question": "Comment le GPS sait qu'il y a des bouchons ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le GPS reçoit les positions des téléphones qui bougent très lentement sur la route.",
      "age_6": "Si beaucoup de téléphones restent immobiles au même endroit, le GPS calcule qu'il y a un bouchon.",
      "age_7": "Le GPS analyse la vitesse moyenne de nombreux utilisateurs pour identifier un ralentissement du trafic routier.",
      "age_8": "Le système traite les données de géolocalisation en temps réel pour détecter les embouteillages par analyse statistique."
    },
    "keywords": [
      "gps",
      "trafic",
      "donnee",
      "vitesse",
      "geolocalisation",
      "savoir"
    ],
    "activity": {
      "title": "Observation du trafic",
      "description": "Regarde une route depuis une fenêtre sécurisée et compte le nombre de voitures qui s'arrêtent au feu rouge."
    },
    "isSensitive": false,
    "id": "technologies_gps_2065"
  },
  {
    "question": "Comment le satellite fait pour nous voir d'en haut ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le satellite envoie des signaux invisibles vers la Terre pour savoir où nous sommes.",
      "age_6": "Il envoie des ondes vers nos téléphones, qui calculent leur position grâce à ces signaux.",
      "age_7": "Le satellite émet des signaux radio captés par le récepteur GPS pour déterminer notre position précise.",
      "age_8": "Le système GPS mesure le temps de trajet des signaux électromagnétiques pour trianguler notre position géographique exacte."
    },
    "keywords": [
      "satellite",
      "gps",
      "signal",
      "position",
      "faire"
    ],
    "activity": {
      "title": "Localisation visuelle",
      "description": "Ouvrez une application de carte sur une tablette pour observer votre position actuelle sur l'écran."
    },
    "isSensitive": false,
    "id": "technologies_gps_2066"
  },
  {
    "question": "Comment la voix du GPS connaît le bon chemin ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le GPS utilise des satellites dans le ciel pour savoir exactement où se trouve la voiture.",
      "age_6": "Des satellites envoient des signaux à la voiture, qui calcule ensuite la direction vers la destination choisie.",
      "age_7": "Le système triangule sa position grâce aux signaux radio reçus de plusieurs satellites en orbite autour de la Terre.",
      "age_8": "Le récepteur GPS mesure le temps de trajet des ondes électromagnétiques venant des satellites pour calculer ses coordonnées géographiques précises."
    },
    "keywords": [
      "gps",
      "satellite",
      "signal",
      "position",
      "connaitre",
      "voix"
    ],
    "activity": {
      "title": "Localisation réelle",
      "description": "Ouvrez une application de carte sur une tablette et observez le point bleu qui indique votre position exacte sur la carte."
    },
    "isSensitive": false,
    "id": "technologies_gps_2067"
  },
  {
    "question": "Pourquoi le GPS se trompe de route des fois ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le GPS perd parfois le signal avec les satellites à cause des bâtiments ou des tunnels.",
      "age_6": "Des obstacles comme des montagnes ou de grands immeubles bloquent les ondes et faussent la position.",
      "age_7": "Les signaux radio émis par les satellites sont affaiblis par les obstacles physiques entre eux et l'antenne.",
      "age_8": "Des interférences ou une mauvaise réception des signaux satellites empêchent le récepteur GPS de calculer précisément sa position."
    },
    "keywords": [
      "gps",
      "satellite",
      "signal",
      "position"
    ],
    "activity": {
      "title": "Test de réception",
      "description": "Regarde le point bleu sur une carte numérique à l'intérieur, puis sors à l'extérieur pour observer si le point devient plus précis."
    },
    "isSensitive": false,
    "id": "technologies_gps_2068"
  },
  {
    "question": "Pourquoi le GPS ne marche plus quand on rentre dans un tunnel ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le GPS utilise des ondes venues du ciel. Le tunnel bloque le passage de ces ondes.",
      "age_6": "Les ondes ne traversent pas la roche du tunnel. Le GPS perd le signal et ne peut plus calculer la position.",
      "age_7": "Les satellites envoient des signaux radio. La structure épaisse du tunnel empêche ces signaux d'atteindre le capteur de l'appareil.",
      "age_8": "Le GPS nécessite une ligne de vue directe avec les satellites. La montagne bloque la réception des ondes électromagnétiques nécessaires au calcul de géolocalisation."
    },
    "keywords": [
      "gps",
      "tunnel",
      "onde",
      "satellite",
      "marcher"
    ],
    "activity": {
      "title": "Test de signal",
      "description": "Regardez votre tablette ou téléphone dans une pièce fermée, puis près d'une fenêtre ouverte pour comparer l'intensité du signal affiché."
    },
    "isSensitive": false,
    "id": "technologies_gps_2069"
  },
  {
    "question": "Comment la grande carte arrive à rentrer dans le téléphone ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le téléphone ne contient pas de carte papier. Il affiche des images numériques stockées sur des ordinateurs distants.",
      "age_6": "Internet envoie des informations de cartographie au téléphone, qui les affiche sur l'écran pour montrer le chemin.",
      "age_7": "Des satellites envoient des signaux au téléphone pour calculer sa position exacte sur une base de données mondiale.",
      "age_8": "Le téléphone utilise un récepteur GPS pour traiter les données satellitaires et les superposer à une cartographie numérique précise."
    },
    "keywords": [
      "gps",
      "satellite",
      "donnee",
      "numerique",
      "arriver",
      "carte"
    ],
    "activity": {
      "title": "Observation de position",
      "description": "Ouvrez une application de cartographie et observez le point bleu qui indique votre position actuelle sur l'écran."
    },
    "isSensitive": false,
    "id": "technologies_gps_2070"
  },
  {
    "question": "Comment le satellite fait pour parler au GPS ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le satellite envoie un signal invisible, comme une onde, que le GPS reçoit.",
      "age_6": "Le satellite envoie une onde radio, et le GPS la capte pour savoir où il est.",
      "age_7": "Les satellites émettent des ondes électromagnétiques captées par l'antenne du GPS pour calculer une position.",
      "age_8": "Le GPS mesure le temps de trajet des signaux radio émis par plusieurs satellites pour trianguler sa position précise."
    },
    "keywords": [
      "satellite",
      "onde",
      "signal",
      "position",
      "faire"
    ],
    "activity": {
      "title": "Observation du signal",
      "description": "Regarde l'icône de localisation sur une tablette et observe comment elle s'ajuste quand tu te déplaces."
    },
    "isSensitive": false,
    "id": "technologies_gps_2071"
  },
  {
    "question": "Comment on faisait avant le GPS pour trouver son chemin ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Les gens utilisaient des cartes en papier pour regarder les routes et les villes.",
      "age_6": "On suivait des cartes papier et des panneaux indicateurs pour savoir quelle direction prendre.",
      "age_7": "Les voyageurs utilisaient une boussole pour se diriger grâce au pôle Nord magnétique terrestre.",
      "age_8": "On utilisait la cartographie imprimée et l'observation des points de repère géographiques pour se situer."
    },
    "keywords": [
      "cartographie",
      "orientation",
      "boussole",
      "geographie",
      "faire",
      "gps"
    ],
    "activity": {
      "title": "Dessine ton trajet",
      "description": "Dessine sur une feuille le chemin entre ta chambre et la cuisine en marquant les points de repère."
    },
    "isSensitive": false,
    "id": "technologies_gps_2072"
  },
  {
    "question": "Pourquoi le point bleu tourne quand je tourne sur moi-même ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le téléphone utilise une boussole interne pour savoir dans quelle direction tu regardes.",
      "age_6": "Ton téléphone détecte tes mouvements de rotation et fait tourner le point bleu pour t'orienter correctement.",
      "age_7": "Le capteur appelé magnétomètre mesure le champ magnétique terrestre pour indiquer ta direction exacte sur la carte.",
      "age_8": "Le magnétomètre intégré mesure l'orientation de l'appareil par rapport au Nord magnétique pour mettre à jour la position sur l'écran."
    },
    "keywords": [
      "boussole",
      "capteur",
      "orientation",
      "magnetisme",
      "tourner",
      "point"
    ],
    "activity": {
      "title": "Test de la boussole",
      "description": "Ouvre une application de carte, tourne sur toi-même et observe comment la flèche suit tes mouvements."
    },
    "isSensitive": false,
    "id": "technologies_gps_2073"
  },
  {
    "question": "Comment les avions trouvent leur chemin dans le ciel ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Les avions utilisent des ordinateurs reliés à des satellites dans l'espace pour connaître leur position précise.",
      "age_6": "Les satellites envoient des signaux aux avions pour leur indiquer exactement où ils se trouvent et quelle route suivre.",
      "age_7": "Le système GPS mesure le temps de trajet des ondes radio entre les satellites et l'avion pour calculer sa localisation.",
      "age_8": "Grâce à la triangulation par signaux satellites, l'ordinateur de bord calcule les coordonnées géographiques et maintient la trajectoire de vol."
    },
    "keywords": [
      "gps",
      "satellite",
      "navigation",
      "onde",
      "trajectoire",
      "trouver",
      "avion"
    ],
    "activity": {
      "title": "Observation de vol",
      "description": "Utilise une application de suivi en temps réel sur tablette pour visualiser le trajet d'un avion dans le ciel."
    },
    "isSensitive": false,
    "id": "technologies_gps_2074"
  },
  {
    "question": "Comment le GPS calcule dans combien de minutes on arrive ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le GPS mesure la distance restante et prévoit le temps nécessaire pour parcourir ce chemin.",
      "age_6": "Il connaît la distance et la vitesse autorisée sur la route pour estimer le temps de trajet.",
      "age_7": "Le GPS divise la distance totale par la vitesse moyenne des véhicules sur cet itinéraire précis.",
      "age_8": "Il calcule le temps en utilisant la distance restante et la vitesse moyenne basée sur le trafic en temps réel."
    },
    "keywords": [
      "gps",
      "distance",
      "vitesse",
      "trajet",
      "calcul",
      "calculer"
    ],
    "activity": {
      "title": "Chronométrer un déplacement",
      "description": "Mesurez le temps nécessaire pour marcher d'un bout à l'autre d'une pièce à vitesse constante."
    },
    "isSensitive": false,
    "id": "technologies_gps_2075"
  },
  {
    "question": "Comment les bateaux utilisent le GPS sur la mer ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le GPS est un outil sur le bateau qui montre le chemin sur un écran.",
      "age_6": "Le bateau reçoit des signaux de satellites pour calculer sa position exacte sur l'eau.",
      "age_7": "Des satellites en orbite envoient des ondes radio reçues par le bateau pour définir ses coordonnées géographiques.",
      "age_8": "Le récepteur GPS calcule sa position par trilatération en mesurant le temps de trajet des signaux émis par les satellites."
    },
    "keywords": [
      "gps",
      "satellite",
      "position",
      "navigation",
      "utiliser",
      "bateau"
    ],
    "activity": {
      "title": "Localisation sur carte",
      "description": "Utilisez une carte routière ou un globe terrestre pour pointer votre ville actuelle avec votre doigt."
    },
    "isSensitive": false,
    "id": "technologies_gps_2076"
  },
  {
    "question": "Comment le GPS sait que je roule à contresens ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le GPS utilise des satellites pour voir ta position exacte sur la carte de la route.",
      "age_6": "Ta position bouge sur la route, et le GPS compare cela au sens autorisé de la circulation.",
      "age_7": "Les satellites calculent tes coordonnées géographiques et les comparent aux données numériques du sens de la route.",
      "age_8": "Le récepteur GPS détecte tes coordonnées et ta direction, qu'il confronte instantanément au sens de circulation enregistré dans sa base de données."
    },
    "keywords": [
      "gps",
      "satellite",
      "cartographie",
      "coordonnee",
      "savoir"
    ],
    "activity": {
      "title": "Observation de carte",
      "description": "Regarde une application de carte sur une tablette et observe la flèche qui indique ta direction actuelle."
    },
    "isSensitive": false,
    "id": "technologies_gps_2165"
  },
  {
    "question": "Pourquoi le GPS dit recalcul quand on tourne mal ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le GPS ne voit plus ta voiture sur la ligne tracée, il cherche donc un nouveau chemin.",
      "age_6": "Comme tu as quitté le trajet prévu, le GPS calcule une autre route pour revenir sur le bon chemin.",
      "age_7": "Le GPS compare ta position réelle aux coordonnées de la destination et trace une nouvelle ligne d'itinéraire.",
      "age_8": "Le GPS utilise des satellites pour localiser ta position et génère un nouvel algorithme de trajet après ton erreur."
    },
    "keywords": [
      "gps",
      "trajet",
      "satellite",
      "position",
      "dire"
    ],
    "activity": {
      "title": "Observer la carte",
      "description": "Ouvre une application de carte et regarde le point bleu qui bouge quand tu te déplaces dans la maison."
    },
    "isSensitive": false,
    "id": "technologies_gps_2166"
  },
  {
    "question": "Comment le téléphone trouve le nord sans boussole aimantée ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le téléphone utilise un capteur interne qui détecte le champ magnétique invisible de la Terre.",
      "age_6": "Des composants électroniques mesurent les forces magnétiques autour du téléphone pour identifier la direction du nord.",
      "age_7": "Le magnétomètre mesure l'intensité du champ magnétique terrestre pour calculer l'orientation précise de l'appareil.",
      "age_8": "Le magnétomètre détecte les lignes de force du champ magnétique terrestre grâce à l'effet magnétorésistif des composants."
    },
    "keywords": [
      "magnetometre",
      "champ magnetique",
      "capteur",
      "orientation",
      "telephoner",
      "telephone"
    ],
    "activity": {
      "title": "Observation de direction",
      "description": "Ouvrez une application de boussole sur le téléphone et tournez sur vous-même pour voir comment l'aiguille suit votre mouvement."
    },
    "isSensitive": false,
    "id": "technologies_gps_2167"
  },
  {
    "question": "Pourquoi la flèche du GPS s'arrête au feu rouge ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "La flèche suit le mouvement de la voiture. Si la voiture ne bouge pas, la flèche s'arrête.",
      "age_6": "Le GPS détecte la vitesse de ton véhicule. À l'arrêt, il affiche une vitesse nulle donc la flèche reste immobile.",
      "age_7": "Le capteur de mouvement du téléphone ou de la voiture indique zéro kilomètre par heure, bloquant ainsi la position sur l'écran.",
      "age_8": "Le récepteur GPS calcule ta position par satellites. À l'arrêt, le système reçoit des coordonnées fixes et maintient ton icône immobile."
    },
    "keywords": [
      "gps",
      "satellite",
      "vitesse",
      "position",
      "arreter",
      "fleche"
    ],
    "activity": {
      "title": "Observation de position",
      "description": "Regarde une application de carte sur téléphone en marchant, puis arrête-toi pour observer la réaction immédiate de ton icône."
    },
    "isSensitive": false,
    "id": "technologies_gps_2168"
  },
  {
    "question": "Comment le GPS reconnaît les routes barrées pour travaux ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Des personnes informent le système informatique que la route est fermée.",
      "age_6": "Quand les voitures ne passent plus, l'ordinateur détecte le blocage et change le trajet.",
      "age_7": "Les centres de gestion routière envoient des signaux numériques pour signaler les zones de travaux fermées.",
      "age_8": "Le GPS utilise des données en temps réel transmises par des bases de données cartographiques et des capteurs de trafic."
    },
    "keywords": [
      "gps",
      "donnee",
      "cartographie",
      "trafic"
    ],
    "activity": {
      "title": "Observer les panneaux",
      "description": "Repérez un panneau de signalisation de travaux lors d'un trajet et identifiez comment il indique un détour."
    },
    "isSensitive": false,
    "id": "technologies_gps_2169"
  },
  {
    "question": "Pourquoi le GPS marche au milieu du désert vide ?",
    "category": "technologies",
    "subTheme": "technologies_gps",
    "answers": {
      "age_5": "Le GPS utilise des signaux invisibles envoyés par des machines qui tournent autour de la Terre.",
      "age_6": "Des satellites envoient des ondes radio vers la Terre, captées par ton appareil pour calculer ta position.",
      "age_7": "Les satellites en orbite émettent des signaux temporels précis que le récepteur GPS utilise pour calculer une distance.",
      "age_8": "Le récepteur GPS calcule sa position par trilatération en mesurant le temps de trajet des signaux émis par les satellites."
    },
    "keywords": [
      "gps",
      "satellite",
      "signal",
      "position",
      "orbite",
      "marcher"
    ],
    "activity": {
      "title": "Observation du ciel",
      "description": "Regarde le ciel pour imaginer les satellites invisibles qui gravitent autour de la planète pour transmettre des signaux."
    },
    "isSensitive": false,
    "id": "technologies_gps_2170"
  }
];

export default questions;
