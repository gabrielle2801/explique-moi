import { generateAndWrite } from './generate_v9_3';

const electricite = [
    {
        question: "Pourquoi l'ampoule s'allume quand il fait nuit ?",
        keywords: ["ampoule", "lumiere", "interrupteur", "briller", "filament"],
        answers: {
            "5": "Une petite pièce à l'intérieur chauffe très fort et fabrique de la belle lumière.",
            "6": "L'électricité passe dans l'ampoule, ce qui la fait briller très fort pour éclairer la pièce.",
            "7": "Le courant électrique traverse un composant à l'intérieur. Ce composant chauffe tellement qu'il produit de la lumière !",
            "8": "Dés que tu appuies, l'électricité voyage jusqu'à l'ampoule. Elle passe dans un filament ou un petit globe qui transforme cette énergie en lumière."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nDessine la plus belle lampe de la maison et mets du jaune pour montrer qu'elle brille !",
        isSensitive: false
    },
    {
        question: "À quoi ça sert d'appuyer sur le bouton au mur ?",
        keywords: ["interrupteur", "bouton", "allumer", "mur", "courant"],
        answers: {
            "5": "C'est l'interrupteur ! Il réveille la lumière ou l'éteint pour faire dodo.",
            "6": "L'interrupteur ouvre la porte à l'électricité. Si tu appuies, le jus passe et la lumière s'allume.",
            "7": "C'est comme un pont caché dans le mur. Quand tu appuies, le pont se ferme et le courant peut passer jusqu'à la lampe.",
            "8": "L'interrupteur permet de contrôler le passage du courant électrique. Sans lui, l'électricité resterait bloquée et la lampe ne pourrait jamais briller."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nVa chercher l'interrupteur de la pièce. Mime avec ton doigt comment on l'allume sans le toucher en vrai !",
        isSensitive: false
    },
    {
        question: "Pourquoi on branche les objets dans les petits trous au mur ?",
        keywords: ["prise", "mur", "brancher", "cable", "trous"],
        answers: {
            "5": "C'est la prise de courant ! C'est par là que l'énergie rentre dans la maison.",
            "6": "Les fils électriques de la ville arrivent dans ces prises. Ça sert à donner de la force aux appareils.",
            "7": "La prise est le bout du chemin pour l'électricité. En branchant un appareil, on lui permet de boire le courant dont il a besoin.",
            "8": "Les trous au mur sont reliés aux gros câbles de la ville. C'est grâce à ça que la télé ou le frigo peuvent fonctionner sans s'arrêter."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nCombien de prises vois-tu autour de toi ? Regarde de loin avec un adulte sans jamais les toucher.",
        isSensitive: true
    },
    {
        question: "Pourquoi il y a un long fil accroché à la télévision ?",
        keywords: ["fil", "cable", "television", "brancher", "electricite"],
        answers: {
            "5": "C'est son câble ! C'est comme une paille magique qui lui donne de l'énergie.",
            "6": "Le fil transporte l'électricité depuis la prise du mur jusqu'à la télé pour l'allumer.",
            "7": "L'écran a besoin de beaucoup de courant pour afficher toutes les couleurs. Le grand câble est l'autoroute de l'électricité.",
            "8": "Les images et le son demandent une grande puissance. Le long fil épais permet de faire circuler cette énergie de la maison vers l'appareil en toute sécurité."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nSans y toucher, regarde sous la télé ou l'ordinateur. Est-ce que le fil est gros ou tout fin ?",
        isSensitive: false
    },
    {
        question: "Comment on fait si le fil est trop court pour aller jusqu'au mur ?",
        keywords: ["rallonge", "court", "loin", "brancher", "prise"],
        answers: {
            "5": "On utilise une rallonge ! C'est un appareil avec un très grand fil.",
            "6": "La rallonge étire le chemin. Elle va chercher l'électricité au mur pour l'amener plus loin.",
            "7": "C'est un câble d'extension. Il fait le pont entre la prise lointaine et l'appareil que tu veux allumer au milieu du salon.",
            "8": "Quand une prise n'est pas accessible, la rallonge transporte le courant en sécurité sur plusieurs mètres pour qu'on puisse travailler partout."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : OBSERVER\nEssaie de voir si un de tes appareils à la maison a besoin d'une rallonge pour atteindre sa prise.",
        isSensitive: false
    },
    {
        question: "Pourquoi la tablette ou ton jouet s'arrête de marcher d'un coup ?",
        keywords: ["chargeur", "batterie", "jouet", "fatigué", "branche"],
        answers: {
            "5": "Parce que son ventre est vide ! Il faut utiliser le chargeur pour lui redonner de la force.",
            "6": "La batterie à l'intérieur s'est vidée. Le chargeur va ramener de la nouvelle électricité dedans.",
            "7": "Quand l'énergie stockée est terminée, l'écran s'éteint. On doit le brancher avec son chargeur pour refaire le plein de courant.",
            "8": "La batterie fonctionne comme un réservoir d'énergie limitée. Le chargeur permet de capter l'électricité du mur pour remplir ce réservoir à nouveau."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : OBSERVER\nDessine ton jouet préféré quand il n'a plus de batterie, avec une petite jauge rouge !",
        isSensitive: false
    },
    {
        question: "Où se cache l'énergie dans les petits jouets qui bougent tout seuls ?",
        keywords: ["pile", "cache", "jouets", "boite", "minuscule"],
        answers: {
            "5": "Elle est cachée dans les petites piles rondes dans le bidon du jouet !",
            "6": "Les piles sont comme des mini-boîtes remplies d'énergie qu'on met à l'intérieur.",
            "7": "Elles contiennent des produits amusants qui créent de l'électricité. Quand elles sont vides, on les donne à recycler.",
            "8": "Ce sont de petits réservoirs chimiques portatifs. Ils permettent aux objets qui voyagent partout de fonctionner sans aucun câble relié au mur."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : OBSERVER\nAvec un adulte, ouvre le clapet d'un jouet ou d'une radio pour voir combien de piles il y a à l'intérieur.",
        isSensitive: false
    },
    {
        question: "Comment faire de la lumière sans brancher un fil quand il fait noir ?",
        keywords: ["lampe", "torche", "nuit", "dehors", "batterie"],
        answers: {
            "5": "On utilise une lampe de poche ! Elle marche avec des piles cachées dedans.",
            "6": "La lampe torche fabrique sa propre lumière grâce aux piles. On peut l'emmener partout dehors.",
            "7": "Puisqu'elle fonctionne à piles ou sur batterie, elle n'a pas besoin de prise. L'ampoule reçoit l'énergie directement de la poignée.",
            "8": "Une lampe portative intègre à la fois le réservoir d'électricité (les piles) et son interrupteur. C'est parfait pour explorer la forêt la nuit en toute sécurité."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : OBSERVER\nÀ ton avis, à quel moment une lampe de poche est la chose la plus utile du monde ?",
        isSensitive: false
    },
    {
        question: "Pourquoi on met souvent une veilleuse au lieu de la grande lampe pour dormir ?",
        keywords: ["veilleuse", "dormir", "nuit", "douce", "lumiere"],
        answers: {
            "5": "Parce qu'elle fait une toute petite lumière douce pour ne pas piquer les yeux.",
            "6": "La grande lampe réveillerait ton cerveau. La veilleuse est assez sombre pour te laisser t'endormir.",
            "7": "Une veilleuse utilise moins d'énergie. Sa petite ampoule chasse la peur du noir sans empêcher tes yeux de se reposer.",
            "8": "Notre corps a besoin d'obscurité pour bien dormir. La veilleuse produit une lumière très faible et chaude qui n'agresse pas la vue tout en rassurant."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : OBSERVER\nDessine la veilleuse de tes rêves. Est-ce qu'elle ressemble à un petit animal ou à une étoile ?",
        isSensitive: false
    },
    {
        question: "Comment on fait si on veut brancher l'ordinateur ET la petite lampe au même endroit ?",
        keywords: ["multiprise", "plusieurs", "trous", "television", "brancher"],
        answers: {
            "5": "On utilise une multiprise ! C'est une grosse boîte avec plein de trous magiques.",
            "6": "On la branche au mur, et elle coupe l'électricité en plusieurs chemins pour tout allumer.",
            "7": "La multiprise multiplie les points de connexion depuis une seule prise murale. C'est très pratique derrière un bureau.",
            "8": "C'est un bloc qui répartit le courant vers plusieurs câbles en même temps. Il est conçu pour supporter l'énergie de plusieurs objets sans chauffer."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : OBSERVER\nCherche une multiprise (sans toucher !) dans le salon. Combien d'objets différents y sont attachés ?",
        isSensitive: false
    },
    {
        question: "Pourquoi la télé ne bouge jamais du salon mais que la tablette voyage ?",
        keywords: ["ecran", "television", "salon", "voyage", "batterie"],
        answers: {
            "5": "L'immense télé est attachée par un gros fil, alors que la tablette a des piles cachées !",
            "6": "La télévision a besoin de trop d'énergie : elle doit toujours être branchée au mur pour fonctionner.",
            "7": "Une tablette est légère et possède une batterie pour stocker son courant. La télé est lourde et dépend totalement du réseau de la maison.",
            "8": "La technologie de la télévision nécessite un courant fort et continu par prise. La tablette a des puces miniatures et un écran économe pensé pour la mobilité."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : EXPLIQUER\nQue remarques-tu comme différence quand on regarde un dessin animé sur la télé ou sur une petite tablette ?",
        isSensitive: false
    },
    {
        question: "Comment on arrive à parler à quelqu'un qui est à l'autre bout de la terre avec un téléphone ?",
        keywords: ["telephone", "parler", "terre", "voix", "ondes"],
        answers: {
            "5": "Le téléphone transforme ta voix en signaux invisibles qui voyagent très très vite !",
            "6": "Les antennes captent le signal de ton téléphone et le rebondissent presque instantanément jusqu'à ton papy.",
            "7": "À l'intérieur de l'appareil, de petits composants changent ta respiration et ta voix en ondes électriques qui traversent le ciel et les murs.",
            "8": "Ta voix devient un code numérique. Ce code voyage via le réseau satellitaire et sous la mer jusqu'à l'autre téléphone qui le redécode en véritable son de voix."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : EXPLIQUER\nMime avec tes mains comment les rayons électriques magiques voyagent depuis ton nez jusqu'au ciel !",
        isSensitive: false
    },
    {
        question: "Pourquoi l'ordinateur fait un petit bruit de souffle quand il travaille fort ?",
        keywords: ["ordinateur", "bruit", "ventilo", "travailler", "chaud"],
        answers: {
            "5": "C'est son petit ventilateur à l'intérieur ! Il souffle pour éviter qu'il n'ait trop chaud.",
            "6": "Les petits calculs dans sa tête provoquent de la chaleur. Le souffle le rafraîchit.",
            "7": "Ses puces électroniques tournent tellement vite qu'elles peuvent brûler. Le système de refroidissement évacue la chaleur par de petites grilles !",
            "8": "Un processeur en pleine action a besoin d'air frais pour ne pas s'endommager. C'est l'hélice d'extraction d'air que tu entends murmurer sous le clavier."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : EXPLIQUER\nEssaie d'écouter tout doucement près de l'ordinateur de la maison. Entends-tu son petit souffle lointain ?",
        isSensitive: false
    },
    {
        question: "Comment la musique arrive directement dans tes oreilles sans sortir dans la chambre ?",
        keywords: ["casque", "musique", "oreilles", "fil", "ecouter"],
        answers: {
            "5": "Grâce au casque ! Les petits coussins gardent le son comme par magie juste pour toi.",
            "6": "Le câble ou le Bluetooth guide le son de la machine uniquement jusqu'aux mini-hauts-parleurs de tes côtés.",
            "7": "Chaque coquille renferme un bout de métal qui vibre discrètement. Ces minuscules vibrations créent le son tout près de la porte de ton oreille.",
            "8": "En isolant l'air autour du tympan, l'énergie sonore reste prisonnière de la coque. Personne ne l'entend à l'extérieur car tout est calculé pour être ultra précis."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : EXPLIQUER\nQu'est-ce qui est le plus génial avec un casque quand on écoute une chanson ?",
        isSensitive: false
    },
    {
        question: "Comment la télécomande sait que je veux changer de chaîne alors qu'il n'y a pas de fil ?",
        keywords: ["telecommande", "sans_fil", "changer", "bouton", "lumiere_invisible"],
        answers: {
            "5": "Elle envoie un petit laser invisible que seuls les yeux de la télé peuvent voir !",
            "6": "C'est un rayon infrarouge infrarouge. C'est un message secret qui dit à la télé quoi faire.",
            "7": "Chaque fois que tu appuies, une lampe très spéciale au bout émet un clignotement ultra rapide. La télé décode la poésie de la lumière.",
            "8": "La petite ampoule émet un code lumineux spécifique selon la touche enfoncée. Le capteur de la télévision l'analyse à la vitesse grand V pour zapper."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : EXPLIQUER\nDessine la télécommande et ajoute, avec un crayon de couleur rouge, la flèche magique qui fonce vers la télévision !",
        isSensitive: false
    },
    {
        question: "C'est quoi cette grosse boîte grise avec plein de fusibles cachée dans l'entrée ?",
        keywords: ["panneau", "disjoncteur", "maison", "plombs", "gris"],
        answers: {
            "5": "C'est le chef de l'électricité ! Il contrôle toute l'énergie de la maison.",
            "6": "C'est le compteur principal. Si un bouton se baisse, la lumière s'éteint pour te protéger.",
            "7": "C'est le boîtier électrique. Il divise le grand courant venant de la rue en petits ruisseaux pour ta chambre, la cuisine et le salon.",
            "8": "Il possède des disjoncteurs qui agissent comme des portillons automatiques. En cas d'orage, ils se referment d'eux-mêmes pour sauver la vie des ordinateurs et de la famille."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : EXPLIQUER\nDemande à tes parents de te montrer de loin où se trouve la boîte électrique de votre maison !",
        isSensitive: true
    },
    {
        question: "Pourquoi on ne doit absolument jamais emmener au bain un jeu avec de l'électricité ?",
        keywords: ["eau", "bain", "danger", "electrocution", "jamais"],
        answers: {
            "5": "Parce que l'eau et l'électricité sont des ennemis dangereux. C'est complètement interdit !",
            "6": "L'électricité adore traverser l'eau. Çà pourrait te piquer extrêmement fort. ",
            "7": "Le courant peut voyager dans le liquide et entrer dans ton corps très gravement. On laisse les jouets électriques loin des baignoires.",
            "8": "L'eau du robinet est conductrice : elle attire l'énergie électrique vers l'extérieur. Le risque est l'accident mortel. Garde toujours la salle de bain sans objets branchés."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : RÈGLES\nQue ferais-tu si tu voyais ton petit frère jeter un jouet à piles dans la baignoire avec de l'eau ?",
        isSensitive: true
    },
    {
        question: "Pourquoi on répète tout le temps de ne jamais mettre les doigts dans une prise au mur ?",
        keywords: ["prise", "doigt", "danger", "toucher", "non"],
        answers: {
            "5": "Parce qu'un jus très fort y est caché ! Il ne faut jamais rien y glisser.",
            "6": "L'électricité dans le mur a une immense force. Ton doigt risquerait d'être complètement brûlé.",
            "7": "La paroi est prévue uniquement pour le bout d'un câble solide. Si la peau humaine y a accès, c'est extrêmement risqué.",
            "8": "Le corps de l'homme contient de l'eau. Une décharge à haute tension provenant d'une prise détruit l'environnement de sécurité avec certitude. C'est l'électrisation."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : RÈGLES\nRegarde de loin une prise du mur. Parfois, il y a de petits caches en plastique blancs par dessus pour la protéger. En as-tu vu ?",
        isSensitive: true
    },
    {
        question: "Pourquoi il ne faut pas tirer très fort sur le fil pour débrancher un appareil ?",
        keywords: ["tirer", "fil", "prise", "doucement", "casser"],
        answers: {
            "5": "Parce que ça peut déchirer le câble au milieu ou casser la prise.",
            "6": "On doit tenir le gros embout dur près du mur. En tirant au hasard, l'électricité peut s'échapper avec de vrais risques.",
            "7": "Tirer fort arrache les petits bouts de cuivre dissimulés sous la couche en plastique isolante, ce qui détériore très vite le produit.",
            "8": "La connexion nécessite d'approcher la base solidement fixée, et non avec violence par le bout du fil au risque de faire tout éclater brutalement."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : RÈGLES\nDessine la merveilleuse petite main adulte qui tire doucement par le bout en plastique solide.",
        isSensitive: true
    },
    {
        question: "Que faut-il faire si l'on voit que le fil d'un de ses jouets est fendu et que l'intérieur est tout nu ?",
        keywords: ["fendu", "casse", "jouet", "abime", "adulte"],
        answers: {
            "5": "On ne touche surtout pas, et l'on appelle directement un grand !",
            "6": "Un métal nu qui traîne est très mauvais. On prévient immédiatement papa ou maman.",
            "7": "La peau plastique empêche la magie électrique de te sauter dessus. Si elle craque, l'objet dévient totalement hors d'usage pour un enfant.",
            "8": "Un fil dénudé implique qu'il n'y a plus aucun respect de l'isolation protectrice : il doit de suite être jeter dans la poubelle adaptée ou être confié à un réparateur professionnel."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : RÈGLES\nSi tu voyais un fil fendu traîner par terre, quel parent avertirais-tu le plus vite par habitude ?",
        isSensitive: true
    }
];

generateAndWrite('objets_quotidien', 'objets_electricite', electricite);
