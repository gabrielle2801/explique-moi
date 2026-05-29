import { generateAndWrite } from './generate_v9_3';

const outils = [
    {
        question: "Pourquoi utilise-t-on un marteau pour enfoncer un clou ?",
        keywords: ["marteau", "clou", "frapper", "taper", "bois"],
        answers: {
            "5": "Le bois est très dur ! Le marteau tape fort avec sa tête en métal lourd.",
            "6": "Une main n'est pas assez dure. Le marteau donne un coup très puissant pour enfoncer le clou.",
            "7": "Son manche sert à balancer la tête en fer plus vite, ce qui multiplie la force de la frappe.",
            "8": "Le marteau utilise l'élan pour concentrer la force au même endroit. Cela permet au métal de pénétrer la surface."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nMime le geste pour frapper sur un clou avec un marteau imaginaire. Fais le bruit de l'impact : Bam !",
        isSensitive: false
    },
    {
        question: "À quoi ça sert de tourner une vis avec un tournevis ?",
        keywords: ["tournevis", "vis", "tourner", "attacher", "bricoler"],
        answers: {
            "5": "Le tournevis se bloque dans la tête de la vis pour la faire tourner très vite !",
            "6": "Il sert à enfoncer la vis dans un mur. Ça permet d'accrocher deux planches ensemble solidement.",
            "7": "La vis ne bouge pas si on la pousse. Il faut la tourner avec l'outil pour qu'elle s'enfonce dans le trou.",
            "8": "Le tournevis transforme le mouvement de la main en rotation continue. Son embout agrippe la vis pour la faire avancer."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nDessine la tête de l'outil puis dessine la vis avec ses petits traits en croix !",
        isSensitive: false
    },
    {
        question: "Pourquoi la pince a-t-elle deux mâchoires qui serrent fort ?",
        keywords: ["pince", "mordre", "attraper", "serrer", "objet"],
        answers: {
            "5": "C'est pour attraper un fil très dur sans se faire mal aux doigts !",
            "6": "La pince multiplie la force. Ses bras en métal ne lâchent plus rien une fois serrés.",
            "7": "Elle agit un peu comme un crabe. Les mâchoires en métal agrippent le fil sans glisser.",
            "8": "C'est un outil de préhension. Il offre une forte pression de maintien là où des doigts manqueraient de force."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nConnais-tu des animaux qui ont des pinces naturelles pour attraper les choses ?",
        isSensitive: false
    },
    {
        question: "Pourquoi est-ce utile d'avoir une grande boîte à outils ?",
        keywords: ["boite", "ranger", "outils", "bricolage", "retrouver"],
        answers: {
            "5": "C'est pour ne rien perdre et savoir tout retrouver vite pour réparer !",
            "6": "Une caisse rassemble le marteau, les clous et la pince en sécurité dans un seul endroit.",
            "7": "Chaque matériel a sa place dédiée. C'est beaucoup plus pratique quand il faut assembler des objets.",
            "8": "L'organisation compte beaucoup pour travailler. Le coffre protège aussi les outils de l'humidité."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nAs-tu déjà vu une trousse ou une grosse boîte de rangement pour regrouper plein d'objets au même endroit ?",
        isSensitive: false
    },
    {
        question: "Comment fonctionne une scie pour couper une planche ?",
        keywords: ["scie", "couper", "planche", "dents", "bois"],
        answers: {
            "5": "Elle a plein de petites dents très pointues pour croquer le bois de bout en bout.",
            "6": "Il faut tirer et pousser la scie. Ses dents grattent la planche jusqu'à la traverser.",
            "7": "La lame possède des dents aiguisées qui arrachent de petits copeaux à chaque passage sur le bois.",
            "8": "L'action répétée du tranchant métallique altère le bois. Les dents creusent profondément grâce à la friction."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : OBSERVER\nRegarde autour de toi dans la pièce, essaie de trouver un meuble en bois avec des bords coupés bien droit.",
        isSensitive: true
    },
    {
        question: "À quoi sert la pointe fine et pointue de la perceuse ?",
        keywords: ["perceuse", "trou", "mur", "moteur", "droite"],
        answers: {
            "5": "C'est une machine avec un moteur qui tourne très vite pour faire des trous !",
            "6": "Il faut tenir la machine bien droite. La mèche pointue pénètre dans le mur grâce à un bouton.",
            "7": "Un moteur puissant entraîne le foret en métal. En tournant à toute allure, la pointe traverse la brique.",
            "8": "Elle convertit l'électricité en rotation mécanique ciblée. L'embout dur creuse le matériau par abrasion rapide."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : OBSERVER\nY a-t-il sur un mur de la pièce un petit cadre ou une affiche accrochée sur un clou ou un trou ?",
        isSensitive: true
    },
    {
        question: "Pourquoi met-on un casque dur pendant les gros travaux ?",
        keywords: ["casque", "jaune", "tete", "proteger", "chantier"],
        answers: {
            "5": "C'est pour protéger la tête s'il y a un petit objet lourd qui tombe d'en haut !",
            "6": "Sur un chantier, le casque solide empêche de se cogner la tête contre des objets durs.",
            "7": "La coque plastique rigide et ronde absorbe facilement n'importe quel choc qui arrive par le dessus.",
            "8": "C'est un équipement de sécurité. Il agit comme un amortisseur structurel, protégeant la tête d'un objet en chute."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : OBSERVER\nDessine un personnage inventé avec une grande tenue de protection et un énorme casque sur la tête !",
        isSensitive: false
    },
    {
        question: "Pourquoi porte-t-on de grandes lunettes en plastique transparent pour bricoler ?",
        keywords: ["lunettes", "yeux", "proteger", "bricoler", "transparent"],
        answers: {
            "5": "Ce sont de gros boucliers pour les yeux ! Elles empêchent la poussière de piquer le visage.",
            "6": "Quand on utilise la scie, des petits bouts volent en l'air. Les gros verres arrêtent les copeaux.",
            "7": "Les éclats de bois ou de pierre font mal. Le plastique dur bloque les projections pendant l'action.",
            "8": "Elles enveloppent le contour des yeux sans cacher la vue. Cela empêche n'importe quelle petite projection de faire mal."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : OBSERVER\nMets tes deux mains devant tes yeux comme de super lunettes de protection. Que vois-tu entre tes doigts ?",
        isSensitive: false
    },
    {
        question: "Pourquoi le mètre enrouleur rentre-t-il tout seul dans sa boîte ?",
        keywords: ["metre", "mesurer", "outil", "taille", "roulot"],
        answers: {
            "5": "C'est un long ruban jaune avec des nombres dessus pour connaître la taille des objets !",
            "6": "Il y a un ressort caché dans la boîte. Quand on arrête de tirer, le ruban veut rerentrer se cacher.",
            "7": "Cela permet d'avoir sur soi un grand ruban de mesure qui se referme dans une petite capsule rapidement.",
            "8": "Il combine une longue bande semi-rigide pour tenir droit et un puissant ressort spiralé pour le rangement automatique."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : OBSERVER\nDessine de profil un mètre jaune enrouleur, avec son grand ruban numéroté qui sort de la boîte !",
        isSensitive: false
    },
    {
        question: "À quoi sert la petite bulle enfermée dans le niveau jaune ?",
        keywords: ["niveau", "eau", "bulle", "outillage", "droit"],
        answers: {
            "5": "La bulle aide à vérifier que l'étagère est bien droite et ne penche pas du tout !",
            "6": "Si la petite bulle d'air s'arrête exactement au centre des traits noirs, ça veut dire que tout est plat.",
            "7": "Cet outil utilise du liquide coloré. La bulle d'air cherche naturellement le point le plus haut de l'outil.",
            "8": "La fiole réagit par attraction vers la surface. C'est le principe du niveau à bulle garantissant un alignement précis."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : OBSERVER\nPourquoi serait-ce compliqué de vivre dans une maison construite complètement de travers ou en pente ?",
        isSensitive: false
    },
    {
        question: "Pourquoi les petits tournevis ont-ils différentes formes au bout, comme plat ou étoile ?",
        keywords: ["bout", "vis", "etoile", "plat", "tournevis"],
        answers: {
            "5": "Parce que les petites vis n'ont pas du tout les mêmes creux dessinés sur leur tête !",
            "6": "Si le creux de la vis fait une ligne droite, il faut l'embout tout plat. C'est comme un puzzle.",
            "7": "Il faut trouver la bonne forme pour bloquer l'outil dans la vis métallique sans riper avec la force.",
            "8": "L'encoche définit comment appliquer une force par rotation. Chaque profil offre une adhérence unique indispensable."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : EXPLIQUER\nAs-tu déjà remarqué que certains objets ou jouets s'emboîtent parfaitement, comme des pièces de puzzle ?",
        isSensitive: false
    },
    {
        question: "Comment fonctionne la clé à molette qui change de taille toute seule ?",
        keywords: ["cle", "mollette", "taille", "tourner", "serrer"],
        answers: {
            "5": "C'est une pince magique ! On choisit sa taille en roulant un petit bout métallique avec le pouce.",
            "6": "En tournant doucement la petite molette rayée, la mâchoire s'écarte en grand ou se referme très fort.",
            "7": "Grâce à elle on remplace plein de clés différentes car sa tête glisse pour s'adapter à chaque écrou.",
            "8": "Une petite crémaillère métallique permet le mouvement latéral de la mâchoire ajustable pour la faire mordre avec puissance."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : EXPLIQUER\nMime avec ton index un mouvement circulaire pour faire tourner une petite roue lentement dans un sens, puis dans l'autre.",
        isSensitive: false
    },
    {
        question: "Pourquoi le scotch d'électricien est-il très différent du scotch de bureau transparent ?",
        keywords: ["scotch", "adhesif", "noir", "fil", "outillage"],
        answers: {
            "5": "C'est un ruban collant noir très spécial ! Il sert de couverture pour protéger et cacher l'électricité.",
            "6": "C'est un vrai plastique isolant. Il entoure les longs câbles comme une petite armure de protection souple.",
            "7": "C'est un ruban d'isolement qui ne laisse pas passer l'électricité. Il empêche de dangereux courts-circuits.",
            "8": "Cet adhésif épais possède de réelles propriétés non conductrices pour sécuriser et isoler les câbles endommagés."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : EXPLIQUER\nSi tu as du scotch transparent près de toi, regarde à quel point il est fin, léger et facilement déchirable.",
        isSensitive: false
    },
    {
        question: "À quoi ça sert de frotter très fort du papier de verre rugueux ?",
        keywords: ["papier", "verre", "frotter", "doux", "bricolage"],
        answers: {
            "5": "Ça sert à retirer les échardes ! Un bout de bois qui pique se transforme en objet tout lisse.",
            "6": "Le papier de verre gratte avec ses immenses petits grains. En frottant fort il retire les petits piquants du bois.",
            "7": "Les minuscules cailloux collés sur la feuille agissent comme de petites dents. Ils abîment la rugosité de la matière.",
            "8": "Son action abrasive s'appelle le ponçage. Ce frottement puissant offre une totale uniformité avant de pouvoir peindre un objet naturel."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : EXPLIQUER\nSi tu compares le parquet lisse de la maison avec le tronc rugueux d'un grand arbre du parc, ressens-tu une différence ?",
        isSensitive: false
    },
    {
        question: "Comment la tenaille arrive-t-elle à retirer un énorme clou planté ?",
        keywords: ["tenaille", "clou", "retirer", "levier", "croc"],
        answers: {
            "5": "Elle a un grand bec arrondi en métal ! Elle attrape fort le bord du clou et le tire en basculant en arrière.",
            "6": "La pince agrippe fortement le clou et sa grosse tête ronde roule sur la planche pour aider à tirer.",
            "7": "En poussant le manche long vers le bas après avoir bien serré les mâchoires, on arrache le clou plus facilement.",
            "8": "La grande tête arrondie sert de point de pivot parfait pour faire levier et démultiplier la force brute de la main."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : EXPLIQUER\nPose ton coude sur la table pour faire le point d'appui du levier. Fais basculer ton bras pour arracher un gros bâton avec force.",
        isSensitive: false
    },
    {
        question: "Comment savoir si on tourne assez fort pour arrêter de visser ?",
        keywords: ["vis", "force", "ferme", "bricoler", "ecrou"],
        answers: {
            "5": "Dès qu'on essaie de pousser et que l'outil dérape tout seul du trou à ras il faut vite s'arrêter !",
            "6": "Une fois que la petite vis ne veut plus du tout s'enfoncer plus loin au fond, le serrage est totalement fini.",
            "7": "Dès qu'on ressent une forte résistance dans le poignet et qu'il devient vraiment difficile de tourner l'outil.",
            "8": "Lorsque le vissage mécanique atteint son point de fermeté maximal, continuer d'appliquer une force abîmerait les pièces."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : EXPLIQUER\nDessine deux personnages très souriants, fiers et contents d'avoir terminé d'assembler une grande structure en planches de bois.",
        isSensitive: false
    },
    {
        question: "Pourquoi est-ce une mauvaise idée de frapper sur un meuble avec un grand objet très lourd ?",
        keywords: ["frapper", "planche", "choc", "lourd", "interdit"],
        answers: {
            "5": "On doit utiliser le vrai outil en fer de la caisse ! Les objets de la maison peuvent casser s'ils tapent.",
            "6": "Taper avec n'importe quoi d'autre est aléatoire et très imprécis. L'objet va s'abîmer en retombant et la planche aussi.",
            "7": "Sans la bonne forme lestée au bout pour servir de poids mort, on risque de déraper pour se faire très mal !",
            "8": "L'utilisation inadaptée de mobilier pour fournir une immense force d'impact entraîne inévitablement divers dégâts irréversibles dangereux."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : RÈGLES\nExplique pourquoi prendre un objet décoratif lourd au hasard de la maison pour s'en servir de marteau est une très mauvaise idée.",
        isSensitive: true
    },
    {
        question: "Pourquoi faut-il être grand et très attentif pour utiliser une lame de scie coupante ?",
        keywords: ["scie", "danger", "outil", "coupe", "vitesse"],
        answers: {
            "5": "Ces outils ont d'énormes pointes acérées qui coupent vraiment ! Ce ne sont pas des jouets pour le temps libre.",
            "6": "Seul beaucoup de force et d'entraînements dans le calme permettent de tenir ces grandes lames sans jamais se blesser !",
            "7": "L'utilisation réelle demande garde d'équilibre afin de ne jamais glisser brutalement sur la large surface totalement inattendue.",
            "8": "L'extrême tranchant dentelé ne laisse aucune marge de sécurité protectrice, même lors d'un infime faux mouvement mécanique incontrôlé."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : RÈGLES\nDessine cet immense et puissant outil bien rangé et fermé en toute sécurité, protégé avec une très grande affiche 'STOP' collée dessus.",
        isSensitive: true
    },
    {
        question: "Pourquoi la grosse boîte à outils doit-elle toujours être refermée et rangée loin après usage ?",
        keywords: ["ranger", "caisse", "endroit", "ferme", "fermoir"],
        answers: {
            "5": "Elle a une place secrète déterminée qu'on ne change pas ! On serre toujours le gros loquet rond devant en partant.",
            "6": "Un outil métallique très lourd et lointainement mal rangé de traverse pourrait tomber de tout son poids sur un malentendu.",
            "7": "L'abri renforcé et bien fermé protège les ustensiles mais c'est aussi indispensable pour conserver de l'ordre sécurisant totalement au garage.",
            "8": "Ranger l'équipement de manière ordonnée et lointaine évite l'accès facile inopiné. Cela empêche logiquement l'apparition de divers désordres imprévisibles et dangereux."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : RÈGLES\nTrouve chez toi un placard ou un espace fermé, parfois en hauteur, avec souvent beaucoup de petits objets ou réserves cachés.",
        isSensitive: true
    },
    {
        question: "Comment utiliser une pince en bois en toute sécurité pendant un jeu d'observation ?",
        keywords: ["pince", "utilisation", "securite", "doigt", "jeu"],
        answers: {
            "5": "Garde toujours tes doigts bien reculés des bords mordeurs et surveille très bien où les extrémités de l'outil se referment !",
            "6": "Une jolie petite pince, même très légère, pourrait te coincer très fortement le doigt par surprise si on relâche brusquement.",
            "7": "Le point de pression serre toujours avec une énorme force une fois l'objet relâché. Il faut donc être précis avant de viser la cible.",
            "8": "La poigne sécurisée s'exerce uniquement au niveau du pivot très bien stabilisé, garantissant aucune torsion et prévenant les violents pincements."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : RÈGLES\nMime qu'une petite créature imaginaire te pince le bras par accident. Ouvre tout grand la bouche en disant : Ouïe !",
        isSensitive: true
    }
];

generateAndWrite('objets_quotidien', 'objets_outils', outils);
