export type ActivityType = "discussion" | "observation" | "dessin" | "mini-defi" | "experience";

export interface PilotItem {
    name: string;
    gender: 'M' | 'F';
    keywords: string[];
    answers: { 5: string; 6: string; 7: string; 8: string };
    activity: { type: ActivityType; prompt: string };
    isSensitive?: boolean;
}

// Helpers
const k = (subTheme: string, ...rest: string[]) => ["objets_quotidien", subTheme, ...rest];

export const PILOT_DATA: Record<string, PilotItem[]> = {
    // --- 1. CUISINE ---
    objets_cuisine: [
        {
            name: "casserole",
            gender: "F",
            keywords: k("objets_cuisine", "cuisson", "metal", "repas"),
            answers: {
                5: "C'est un grand bol en métal avec une queue pour cuire les pâtes.",
                6: "C'est un ustensile creux pour chauffer de l'eau ou des aliments sur le feu.",
                7: "C'est un récipient cylindrique en métal utilisé pour la cuisson des aliments dans l'eau bouillante.",
                8: "C'est un ustensile de cuisine indispensable en métal, muni d'un manche, permettant de porter des liquides à ébullition."
            },
            activity: { type: "observation", prompt: "Trouve une casserole dans la cuisine et touche-la quand elle est froide." }
        },
        {
            name: "poêle",
            gender: "F",
            keywords: k("objets_cuisine", "cuisson", "metal", "friture"),
            answers: {
                5: "C'est plat et rond pour faire cuire les crêpes ou les ufs.",
                6: "C'est un ustensile en métal à fond large pour saisir la viande ou les légumes.",
                7: "C'est un ustensile de cuisson plat utilisé pour frire, saisir ou faire revenir des aliments.",
                8: "C'est un récipient métallique à bord bas et long manche, conçu pour cuire des aliments à feu vif."
            },
            activity: { type: "discussion", prompt: "Demande à un adulte ce qu'on peut cuisiner dans une poêle." }
        },
        {
            name: "fourchette",
            gender: "F",
            keywords: k("objets_cuisine", "manger", "couverts", "metal"),
            answers: {
                5: "C'est pour piquer les morceaux de viande ou les légumes.",
                6: "C'est un couvert avec des dents pour attraper les aliments sans les doigts.",
                7: "C'est un ustensile de table muni de plusieurs pointes pour saisir la nourriture solide.",
                8: "C'est un couvert de table comportant généralement quatre dents, servant à piquer les aliments pour les porter à la bouche."
            },
            activity: { type: "mini-defi", prompt: "compte combien de dents a ta fourchette." }
        },
        {
            name: "cuillère",
            gender: "F",
            keywords: k("objets_cuisine", "manger", "soupe", "couverts"),
            answers: {
                5: "C'est pour manger la soupe ou les céréales sans en mettre partout.",
                6: "C'est un couvert creux et arrondi pour prendre les liquides ou les purées.",
                7: "C'est un ustensile de table formé d'un manche et d'une partie creuse pour les aliments liquides ou pâteux.",
                8: "C'est un instrument indispensable pour consommer des liquides comme le potage ou des desserts crémeux."
            },
            activity: { type: "dessin", prompt: "Dessine une cuillère avec ton repas préféré dedans." }
        },
        {
            name: "couteau à bout rond",
            gender: "M",
            keywords: k("objets_cuisine", "manger", "couper", "couverts"),
            answers: {
                5: "C'est pour couper ta viande ou étaler du beurre.",
                6: "C'est un couvert avec une lame non pointue pour couper les aliments mous.",
                7: "C'est un ustensile de table avec un côté tranchant pour diviser la nourriture dans l'assiette.",
                8: "C'est un instrument tranchant essentiel pour couper les aliments en morceaux avant de les manger."
            },
            activity: { type: "mini-defi", prompt: "Essaie de couper une banane en rondelles avec ton outil à bout rond." }
        },
        {
            name: "assiette",
            gender: "F",
            keywords: k("objets_cuisine", "manger", "vaisselle", "repas"),
            answers: {
                5: "C'est le plat rond où on met ton repas.",
                6: "C'est un objet plat, souvent en céramique, pour servir la nourriture à table.",
                7: "C'est une pièce de vaisselle plate ou creuse destinée à recevoir les aliments pour un convive.",
                8: "C'est un élément central du service de table, supportant les mets présentés aux convives."
            },
            activity: { type: "observation", prompt: "Regarde le dessous de ton assiette, qu'est-ce qui est écrit ?" }
        },
        {
            name: "verre",
            gender: "M",
            keywords: k("objets_cuisine", "boire", "vaisselle", "eau"),
            answers: {
                5: "C'est pour boire de l'eau ou du jus de fruits.",
                6: "C'est un récipient transparent pour contenir des bonissons froides.",
                7: "C'est un contenant cylindrique, souvent en verre, utilisé pour boire à table.",
                8: "C'est un récipient pour les liquides destiné à la boisson, traditionnellement fait de verre ou de cristal."
            },
            activity: { type: "mini-defi", prompt: "Remplis ton verre à moitié d'eau sans renverser une goutte." }
        },
        {
            name: "bol",
            gender: "M",
            keywords: k("objets_cuisine", "boire", "dejeuner", "ceramique"),
            answers: {
                5: "C'est pour boire ton chocolat chaud ou manger tes céréales.",
                6: "C'est un récipient profond et rond sans anse, utilisé surtout au petit-déjeuner.",
                7: "C'est une pièce de vaisselle hémisphérique pour les liquides chauds ou les soupes.",
                8: "C'est un petit récipient large et creux, sans rebord ni manche, pour les aliments liquides ou semi-liquides."
            },
            activity: { type: "dessin", prompt: "Dessine ton bol préféré avec des motifs dessus." }
        },
        {
            name: "passoire",
            gender: "F",
            keywords: k("objets_cuisine", "egoutter", "trous", "pates"),
            answers: {
                5: "C'est plein de petits trous pour enlever l'eau des pâtes.",
                6: "C'est un ustensile percé de trous pour filtrer l'eau de cuisson.",
                7: "C'est un récipient criblé de trous servant à égoutter les aliments solides.",
                8: "C'est un grand filtre métallique ou plastique utilisé pour séparer les aliments de leur liquide de cuisson."
            },
            activity: { type: "observation", prompt: "Regarde à travers les trous de la passoire, que vois-tu ?" }
        },
        {
            name: "fouet",
            gender: "M",
            keywords: k("objets_cuisine", "melanger", "patisserie", "metal"),
            answers: {
                5: "C'est pour mélanger la pâte à gâteau très vite.",
                6: "C'est un ustensile avec des fils en métal pour battre les oeufs.",
                7: "C'est un instrument de cuisine pour battre ou aérer une préparation liquide.",
                8: "C'est un ustensile formé de fils d'acier courbes, servant à émulsionner ou homogénéiser les mélanges."
            },
            activity: { type: "mini-defi", prompt: "Fais semblant de battre des oeufs en neige très vite avec ta main." }
        },
        {
            name: "rouleau à pâtisserie",
            gender: "M",
            keywords: k("objets_cuisine", "patisserie", "bois", "aplatir"),
            answers: {
                5: "C'est pour aplatir la pâte et faire des biscuits.",
                6: "C'est un cylindre lourd en bois qui tourne pour étaler la pâte.",
                7: "C'est un ustensile cylindrique servant à abaisser une pâte culinaire.",
                8: "C'est un outil de pâtisserie indispensable pour étendre uniformément la pâte avant la cuisson."
            },
            activity: { type: "mini-defi", prompt: "Essaie d'aplatir un morceau de pâte à modeler comme une pizza." }
        },
        {
            name: "planche à découper",
            gender: "F",
            keywords: k("objets_cuisine", "couper", "bois", "preparer"),
            answers: {
                5: "C'est pour poser les légumes quand on les coupe.",
                6: "C'est une plaque épaisse en bois ou plastique pour protéger la table.",
                7: "C'est un support plat et solide utilisé lors de la découpe des aliments au couteau.",
                8: "C'est un ustensile plat servant de base de travail pour trancher les aliments sans abîmer le plan de travail."
            },
            activity: { type: "discussion", prompt: "Pourquoi on ne coupe pas directement sur la table ?" }
        },
        {
            name: "économe",
            gender: "M",
            keywords: k("objets_cuisine", "plucher", "legumes", "metal"),
            answers: {
                5: "C'est pour enlever la peau des pommes de terre.",
                6: "C'est un petit couteau spécial pour éplucher les légumes finement.",
                7: "C'est un ustensile de cuisine conçu pour peler les fruits et légumes avec précision.",
                8: "C'est un outil à lame fendue permettant de retirer la peau des végétaux en limitant le gaspillage."
            },
            activity: { type: "observation", prompt: "Demande à un adulte de te montrer comment fonctionne un économe." }
        },
        {
            name: "louche",
            gender: "F",
            keywords: k("objets_cuisine", "servir", "soupe", "liquide"),
            answers: {
                5: "C'est une très grande cuillère pour servir la soupe.",
                6: "C'est un ustensile à long manche pour puiser les liquides dans une marmite.",
                7: "C'est une grande cuillère creuse utilisée pour servir les potages ou les sauces.",
                8: "C'est un instrument de service composé d'un long manche et d'un cuilleron profond."
            },
            activity: { type: "mini-defi", prompt: "Combien de cuillères à soupe faut-il pour remplir un bol ? Fais une estimation." }
        },
        {
            name: "spatule",
            gender: "F",
            keywords: k("objets_cuisine", "melanger", "racler", "patisserie"),
            answers: {
                5: "C'est pour racler tout le chocolat dans le bol.",
                6: "C'est un outil plat et souple pour mélanger ou retourner les aliments.",
                7: "C'est un ustensile à lame large et plate utilisé pour remuer ou lisser une préparation.",
                8: "C'est un instrument de cuisine permettant de racler les récipients ou de retourner les aliments en cuisson."
            },
            activity: { type: "dessin", prompt: "Dessine une spatule et un gâteau." }
        },
        {
            name: "moule à gâteau",
            gender: "M",
            keywords: k("objets_cuisine", "cuisson", "gateau", "forme"),
            answers: {
                5: "C'est pour donner une forme à ton gâteau quand il cuit.",
                6: "C'est un récipient en métal ou silicone qu'on met au four.",
                7: "C'est un contenant de forme spécifique utilisé pour la cuisson des pâtisseries.",
                8: "C'est un ustensile creux déterminant la forme finale d'une préparation culinaire après cuisson ou refroidissement."
            },
            activity: { type: "discussion", prompt: "Quelle forme de moule préfères-tu pour ton anniversaire ?" }
        },
        {
            name: "balance de cuisine",
            gender: "F",
            keywords: k("objets_cuisine", "mesurer", "poids", "precision"),
            answers: {
                5: "C'est pour savoir si on a mis assez de farine.",
                6: "C'est un appareil pour peser les ingrédients de la recette.",
                7: "C'est un instrument de mesure pour connaître la masse exacte des aliments.",
                8: "C'est un outil de précision permettant de doser les ingrédients par pesée."
            },
            activity: { type: "mini-defi", prompt: "Pèse ta pomme avec une balance, combien pèse-t-elle ?" }
        },
        {
            name: "mixeur",
            gender: "M",
            keywords: k("objets_cuisine", "hacher", "electrique", "soupe"),
            answers: {
                5: "C'est la machine qui écrase tout pour faire de la purée.",
                6: "C'est un appareil électrique avec une lame qui tourne très vite.",
                7: "C'est un robot ménager pour broyer, mélanger ou réduire en purée les aliments.",
                8: "C'est un appareil électroménager muni de lames rotatives pour homogénéiser les préparations culinaires."
            },
            activity: { type: "discussion", prompt: "Attention, pourquoi ne faut-il jamais mettre les doigts dans le mixeur ?" }
        },
        {
            name: "grille-pain",
            gender: "M",
            keywords: k("objets_cuisine", "chauffer", "pain", "petit_dejeuner"),
            answers: {
                5: "C'est la machine qui fait sauter les tartines chaudes.",
                6: "C'est un appareil pour rendre le pain croustillant et chaud.",
                7: "C'est un petit électroménager conçu pour griller des tranches de pain.",
                8: "C'est un appareil électrique servant à dorer le pain en l'exposant à une source de chaleur rayonnante."
            },
            activity: { type: "observation", prompt: "Regarde à l'intérieur du grille-pain (éteint !) : vois-tu les fils qui chauffent ?" }
        },
        {
            name: "tablier",
            gender: "M",
            keywords: k("objets_cuisine", "protection", "vetement", "cuisiner"),
            answers: {
                5: "C'est pour ne pas salir tes vêtements quand tu cuisines.",
                6: "C'est un vêtement qu'on met par-dessus les autres pour se protéger des taches.",
                7: "C'est une protection vestimentaire portée sur le devant du corps en cuisine.",
                8: "C'est un vêtement de protection utilisé pour préserver ses habits des salissures lors de la préparation des repas."
            },
            activity: { type: "mini-defi", prompt: "Mets un tablier tout seul et demande à quelqu'un de l'attacher si besoin." }
        }
    ],

    // --- 2. SALLE DE BAIN ---
    objets_salle_de_bain: [
        {
            name: "brosse à dents",
            gender: "F",
            keywords: k("objets_salle_de_bain", "hygiene", "dents", "poils"),
            answers: {
                5: "C'est pour frotter tes dents et chasser les carabistouilles.",
                6: "C'est un petit bâton avec des poils pour nettoyer les dents.",
                7: "C'est un instrument d'hygiène personnelle utilisé pour brosser les dents.",
                8: "C'est un outil muni de poils fixés sur un manche, essentiel pour le nettoyage dentaire quotidien."
            },
            activity: { type: "mini-defi", prompt: "Brosse tes dents en faisant des petits ronds pendant 2 minutes." }
        },
        {
            name: "dentifrice",
            gender: "M",
            keywords: k("objets_salle_de_bain", "hygiene", "dents", "pate"),
            answers: {
                5: "C'est la pâte qui sent la menthe pour nettoyer tes dents.",
                6: "C'est une crème qu'on met sur la brosse à dents pour laver la bouche.",
                7: "C'est un produit d'hygiène bucco-dentaire utilisé avec une brosse à dents.",
                8: "C'est une pâte ou un gel contenant des agents nettoyants pour l'entretien des dents."
            },
            activity: { type: "observation", prompt: "Quel goût a ton dentifrice ? Sens-le !" }
        },
        {
            name: "savon",
            gender: "M",
            keywords: k("objets_salle_de_bain", "hygiene", "laver", "mousse"),
            answers: {
                5: "C'est pour laver tes mains et faire de la mousse.",
                6: "C'est un produit qui sent bon et nettoie la saleté sur la peau.",
                7: "C'est un produit soluble dans l'eau utilisé pour le nettoyage du corps.",
                8: "C'est un mélange de corps gras et d'alcali utilisé pour ses propriétés détergentes."
            },
            activity: { type: "mini-defi", prompt: "Frotte le savon dans tes mains mouillées pour faire le plus de mousse possible." }
        },
        {
            name: "serviette",
            gender: "F",
            keywords: k("objets_salle_de_bain", "hygiene", "secher", "tissu"),
            answers: {
                5: "C'est pour te sécher quand tu sors du bain.",
                6: "C'est un carré de tissu doux pour essuyer l'eau sur le corps.",
                7: "C'est une pièce de linge absorbante utilisée pour se sécher.",
                8: "C'est un tissu éponge conçu pour absorber l'humidité sur la peau après la toilette."
            },
            activity: { type: "mini-defi", prompt: "Plie ta serviette proprement en carré." }
        },
        {
            name: "peigne",
            gender: "M",
            keywords: k("objets_salle_de_bain", "coiffure", "cheveux", "dents"),
            answers: {
                5: "C'est pour démêler tes cheveux.",
                6: "C'est un objet plat avec des dents pour coiffer les cheveux.",
                7: "C'est un instrument denté utilisé pour ordonner la chevelure.",
                8: "C'est un ustensile de toilette muni de dents parallèles servant à démêler et lisser les cheveux."
            },
            activity: { type: "mini-defi", prompt: "Peigne tes cheveux devant le miroir." }
        },
        {
            name: "brosse à cheveux",
            gender: "F",
            keywords: k("objets_salle_de_bain", "coiffure", "cheveux", "poils"),
            answers: {
                5: "C'est pour rendre tes cheveux tout doux et brillants.",
                6: "C'est un outil avec plein de picots pour brosser la chevelure.",
                7: "C'est un instrument de coiffure muni de poils ou de picots.",
                8: "C'est un accessoire de toilette utilisé pour démêler, lisser et faire briller les cheveux."
            },
            activity: { type: "observation", prompt: "Regarde ta brosse, y a-t-il des cheveux coincés dedans ?" }
        },
        {
            name: "miroir",
            gender: "M",
            keywords: k("objets_salle_de_bain", "reflet", "verre", "voir"),
            answers: {
                5: "C'est pour voir ton visage quand tu te laves.",
                6: "C'est une vitre brillante qui te montre comme tu es.",
                7: "C'est une surface réfléchissante où l'on peut se voir.",
                8: "C'est une surface polie, généralement en verre étamé, qui renvoie l'image des objets."
            },
            activity: { type: "mini-defi", prompt: "Fais une grimace devant le miroir !" }
        },
        {
            name: "robinet",
            gender: "M",
            keywords: k("objets_salle_de_bain", "eau", "laver", "metal"),
            answers: {
                5: "C'est pour faire couler l'eau dans le lavabo.",
                6: "C'est le bec en métal d'où sort l'eau chaude et froide.",
                7: "C'est un dispositif permettant d'ouvrir ou de fermer l'eau.",
                8: "C'est une valve de plomberie servant à contrôler le débit d'un fluide, comme l'eau courante."
            },
            activity: { type: "observation", prompt: "Ouvre doucement le robinet et regarde l'eau couler." }
        },
        {
            name: "douche",
            gender: "F",
            keywords: k("objets_salle_de_bain", "laver", "eau", "pluie"),
            answers: {
                5: "C'est comme la pluie pour se laver debout.",
                6: "C'est un jet d'eau qui tombe d'en haut pour se laver rapidement.",
                7: "C'est une installation sanitaire permettant de se laver sous un jet d'eau.",
                8: "C'est un appareil de salle de bain qui diffuse de l'eau en pluie pour la toilette corporelle."
            },
            activity: { type: "mini-defi", prompt: "Prends une douche en chantant ta chanson préférée." }
        },
        {
            name: "baignoire",
            gender: "F",
            keywords: k("objets_salle_de_bain", "laver", "eau", "detente"),
            answers: {
                5: "C'est une grande piscine dans la salle de bain.",
                6: "C'est un grand bassin pour prendre un bain allongé.",
                7: "C'est un appareil sanitaire en forme de cuve pour se baigner.",
                8: "C'est un grand récipient sanitaire destiné à être rempli d'eau pour l'immersion du corps."
            },
            activity: { type: "discussion", prompt: "Tu préfères le bain ou la douche ? Pourquoi ?" }
        },
        {
            name: "tapis de bain",
            gender: "M",
            keywords: k("objets_salle_de_bain", "secher", "sol", "confort"),
            answers: {
                5: "C'est pour ne pas glisser quand tu sors de l'eau.",
                6: "C'est un petit tapis doux pour poser les pieds mouillés.",
                7: "C'est un revêtement de sol absorbant placé près de la baignoire.",
                8: "C'est un accessoire textile conçu pour absorber l'eau et éviter les glissades à la sortie du bain."
            },
            activity: { type: "observation", prompt: "Touche la texture du tapis de bain avec tes orteils." }
        },
        {
            name: "gant de toilette",
            gender: "M",
            keywords: k("objets_salle_de_bain", "laver", "tissu", "mains"),
            answers: {
                5: "C'est une poche en tissu pour ta main, pour te frotter.",
                6: "C'est un carré de tissu éponge en forme de poche pour se laver.",
                7: "C'est un accessoire de toilette en tissu éponge qui s'enfile sur la main.",
                8: "C'est une pochette en tissu absorbant utilisée pour savonner et frotter le corps."
            },
            activity: { type: "mini-defi", prompt: "Enfile un gant de toilette et fais une marionnette." }
        },
        {
            name: "coupe-ongles",
            gender: "M",
            keywords: k("objets_salle_de_bain", "hygiene", "ongles", "metal"),
            answers: {
                5: "C'est pour couper le bout dur de tes doigts.",
                6: "C'est une pince en métal pour raccourcir les ongles.",
                7: "C'est un petit instrument métallique pour la manucure.",
                8: "C'est une pince coupante spécifique destinée à tailler les ongles des mains et des pieds."
            },
            activity: { type: "observation", prompt: "Regarde tes ongles, sont-ils longs ou courts ?" }
        },
        {
            name: "sèche-cheveux",
            gender: "M",
            keywords: k("objets_salle_de_bain", "coiffure", "air", "chaud"),
            answers: {
                5: "C'est la machine qui souffle de l'air chaud sur ta tête.",
                6: "C'est un appareil électrique pour sécher les cheveux après le bain.",
                7: "C'est un appareil électroménager soufflant de l'air chaud.",
                8: "C'est un appareil électrique portatif conçu pour sécher la chevelure par évaporation."
            },
            activity: { type: "mini-defi", prompt: "Fais semblant de te sécher les cheveux avec un sèche-cheveux invisible." }
        },
        {
            name: "coton-tige",
            gender: "M",
            keywords: k("objets_salle_de_bain", "hygiene", "coton", "oreilles"),
            answers: {
                5: "C'est un bâtonnet tout doux pour nettoyer le bord des oreilles.",
                6: "C'est un petit bâton avec du coton aux deux bouts.",
                7: "C'est un bâtonnet ouaté pour l'hygiène ou les soins.",
                8: "C'est un petit bâtonnet muni d'embouts de coton, utilisé pour des soins précis d'hygiène."
            },
            activity: { type: "discussion", prompt: "Attention, il ne faut jamais mettre le coton-tige au fond de l'oreille !" }
        },
        {
            name: "shampoing",
            gender: "M",
            keywords: k("objets_salle_de_bain", "laver", "cheveux", "mousse"),
            answers: {
                5: "C'est le savon liquide qui fait mousser tes cheveux.",
                6: "C'est un produit liquide pour laver la tête.",
                7: "C'est un produit cosmétique pour le nettoyage de la chevelure.",
                8: "C'est une solution lavante moussante formulée spécifiquement pour le cuir chevelu et les cheveux."
            },
            activity: { type: "observation", prompt: "Sens l'odeur de ton shampoing, ça sent quoi ?" }
        },
        {
            name: "canard en plastique",
            gender: "M",
            keywords: k("objets_salle_de_bain", "jouet", "bain", "plastique"),
            answers: {
                5: "C'est le copain jaune qui flotte dans ton bain.",
                6: "C'est un jouet de bain qui ressemble à un petit oiseau.",
                7: "C'est un jouet flottant classique pour le bain des enfants.",
                8: "C'est un jouet de bain emblématique, généralement jaune et en forme de canard."
            },
            activity: { type: "mini-defi", prompt: "Essaie de faire couler le canard, il remontera toujours !" }
        },
        {
            name: "panier à linge",
            gender: "M",
            keywords: k("objets_salle_de_bain", "rangement", "linge", "sale"),
            answers: {
                5: "C'est là où tu mets tes vêtements sales.",
                6: "C'est un grand bac pour le linge qui doit être lavé.",
                7: "C'est une corbeille destinée à recevoir le linge sale.",
                8: "C'est un contenant ajouré ou non, servant à stocker le linge en attente de lessive."
            },
            activity: { type: "mini-defi", prompt: "Lance tes chaussettes sales dans le panier comme au basket !" }
        },
        {
            name: "pèse-personne",
            gender: "M",
            keywords: k("objets_salle_de_bain", "mesurer", "poids", "sante"),
            answers: {
                5: "C'est pour savoir combien tu pèses quand tu montes dessus.",
                6: "C'est une balance plate pour se peser dans la salle de bain.",
                7: "C'est un instrument de pesage pour connaître la masse corporelle.",
                8: "C'est une balance conçue pour mesurer le poids d'une personne debout."
            },
            activity: { type: "mini-defi", prompt: "Monte sur la balance et regarde le chiffre (ou l'aiguille)." }
        },
        {
            name: "thermomètre de bain",
            gender: "M",
            keywords: k("objets_salle_de_bain", "mesurer", "temperature", "eau"),
            answers: {
                5: "C'est pour savoir si l'eau du bain est trop chaude.",
                6: "C'est un objet flottant qui donne la température de l'eau.",
                7: "C'est un instrument pour mesurer la température de l'eau du bain.",
                8: "C'est un thermomètre étanche conçu pour vérifier que l'eau du bain est à bonne température."
            },
            activity: { type: "observation", prompt: "Plonge le thermomètre dans l'eau et regarde ce qu'il indique." }
        },
    ],

    // --- 3. MAISON ---
    objets_maison: [
        {
            name: "canapé",
            gender: "M",
            keywords: k("objets_maison", "salon", "confort", "meuble"),
            answers: {
                5: "C'est un grand fauteuil pour toute la famille.",
                6: "C'est un long siège confortable pour s'asseoir à plusieurs.",
                7: "C'est un meuble de salon à plusieurs places avec un dossier et des accoudoirs.",
                8: "C'est un siège confortable à plusieurs places, pièce maîtresse du mobilier de salon."
            },
            activity: { type: "discussion", prompt: "Combien de personnes peuvent s'asseoir sur votre canapé ?" }
        },
        {
            name: "coussin",
            gender: "M",
            keywords: k("objets_maison", "confort", "tissu", "salon"),
            answers: {
                5: "C'est un oreiller tout mou pour le canapé.",
                6: "C'est un sac de tissu rempli de mousse pour être bien installé.",
                7: "C'est un accessoire de confort mou pour s'assoir ou s'accouder.",
                8: "C'est un sac de tissu rembourré servant d'appui décoratif ou de confort."
            },
            activity: { type: "mini-defi", prompt: "Mets un coussin sur ta tête et essaie de marcher sans le faire tomber." }
        },
        {
            name: "tapis",
            gender: "M",
            keywords: k("objets_maison", "sol", "decoration", "tissu"),
            answers: {
                5: "C'est une couverture pour le sol.",
                6: "C'est un morceau de tissu épais qu'on met par terre pour faire joli.",
                7: "C'est un revêtement de sol textile mobile.",
                8: "C'est un ouvrage textile destiné à recouvrir une partie du sol pour l'isolation ou la décoration."
            },
            activity: { type: "observation", prompt: "Touche le tapis, est-il doux ou rugueux ?" }
        },
        {
            name: "rideau",
            gender: "M",
            keywords: k("objets_maison", "fenetre", "tissu", "nuit"),
            answers: {
                5: "C'est le tissu devant la fenêtre pour cacher le soleil.",
                6: "C'est un grand tissu qu'on tire pour fermer la fenêtre la nuit.",
                7: "C'est une pièce de tissu suspendue devant une fenêtre.",
                8: "C'est une tenture mobile destinée à tamiser la lumière ou protéger l'intimité d'une pièce."
            },
            activity: { type: "mini-defi", prompt: "Cache-toi derrière le rideau (sans tirer trop fort !)." }
        },
        {
            name: "fenêtre",
            gender: "F",
            keywords: k("objets_maison", "voir", "verre", "lumiere"),
            answers: {
                5: "C'est le trou dans le mur avec une vitre pour voir dehors.",
                6: "C'est une ouverture vitrée pour laisser entrer la lumière.",
                7: "C'est une ouverture dans un mur fermée par une vitre.",
                8: "C'est une ouverture pratiquée dans un bâtiment pour laisser pénétrer la lumière et l'air."
            },
            activity: { type: "observation", prompt: "Regarde par la fenêtre et dis-moi trois choses que tu vois dehors." }
        },
        {
            name: "porte",
            gender: "F",
            keywords: k("objets_maison", "entree", "bloquer", "mur"),
            answers: {
                5: "C'est ce qu'on ouvre pour entrer dans la chambre.",
                6: "C'est une planche en bois qui ferme l'entrée d'une pièce.",
                7: "C'est une ouverture qui permet d'entrer ou de sortir d'un lieu.",
                8: "C'est une baie mobile servant à fermer un passage et isoler les pièces."
            },
            activity: { type: "mini-defi", prompt: "Ouvre et ferme la porte doucement, sans faire de bruit." }
        },
        {
            name: "clé",
            gender: "F",
            keywords: k("objets_maison", "ouvrir", "metal", "securite"),
            answers: {
                5: "C'est le petit objet en métal pour ouvrir la porte.",
                6: "C'est un outil spécial qui tourne dans la serrure.",
                7: "C'est un instrument métallique pour actionner une serrure.",
                8: "C'est une pièce de métal façonnée pour ouvrir ou fermer un mécanisme de verrouillage."
            },
            activity: { type: "observation", prompt: "Regarde la forme d'une clé, elle a des dents bizarres." }
        },
        {
            name: "lampe",
            gender: "F",
            keywords: k("objets_maison", "lumiere", "voir", "nuit"),
            answers: {
                5: "C'est pour faire de la lumière quand il fait noir.",
                6: "C'est un objet qui éclaire la pièce avec une ampoule.",
                7: "C'est un appareil d'éclairage artificiel.",
                8: "C'est un dispositif supportant une source lumineuse pour éclairer un espace."
            },
            activity: { type: "observation", prompt: "Regarde l'abat-jour de la lampe, de quelle couleur est-il ?" }
        },
        {
            name: "ampoule",
            gender: "F",
            keywords: k("objets_maison", "lumiere", "verre", "electricite"),
            answers: {
                5: "C'est la boule en verre qui brille dans la lampe.",
                6: "C'est la partie de la lampe qui devient toute lumineuse.",
                7: "C'est un globe de verre produisant de la lumière par électricité.",
                8: "C'est une lampe à incandescence ou LED qui produit de la lumière lorsqu'elle est traversée par un courant."
            },
            activity: { type: "discussion", prompt: "Pourquoi est-ce dangereux quand une ampoule est allumée ?" }
        },
        {
            name: "interrupteur",
            gender: "M",
            keywords: k("objets_maison", "lumiere", "electricite", "mur"),
            answers: {
                5: "C'est le bouton sur le mur pour allumer la lumière.",
                6: "C'est un petit bouton à bascule pour commander l'électricité.",
                7: "C'est un dispositif de commande pour ouvrir ou fermer un circuit électrique.",
                8: "C'est un mécanisme permettant d'établir ou d'interrompre le courant électrique d'un appareil."
            },
            activity: { type: "mini-defi", prompt: "Cherche tous les interrupteurs de la pièce." }
        },
        {
            name: "prise électrique",
            gender: "F",
            keywords: k("objets_maison", "electricite", "danger", "mur"),
            answers: {
                5: "C'est les deux petits trous dans le mur pour brancher la télé.",
                6: "C'est là où on branche les appareils, mais c'est dangereux !",
                7: "C'est un connecteur mural pour distribuer l'électricité.",
                8: "C'est un point de connexion au réseau électrique domestique. Attention, danger d'électrocution."
            },
            activity: { type: "discussion", prompt: "Rappelle la règle : on ne met JAMAIS rien dans les trous du mur." }
        },
        {
            name: "télécommande",
            gender: "F",
            keywords: k("objets_maison", "technologies", "boutons", "television"),
            answers: {
                5: "C'est le boîtier avec des boutons pour changer de dessin animé.",
                6: "C'est un appareil pour contrôler la télé depuis le canapé.",
                7: "C'est un boîtier de commande à distance pour un appareil électronique.",
                8: "C'est un dispositif électronique portable permettant de piloter un appareil à distance."
            },
            activity: { type: "mini-defi", prompt: "Compte combien de boutons il y a sur la télécommande." }
        },
        {
            name: "télévision",
            gender: "F",
            keywords: k("objets_maison", "technologies", "ecran", "images"),
            answers: {
                5: "C'est la boîte à images pour regarder les dessins animés.",
                6: "C'est un grand écran pour voir des films et des émissions.",
                7: "C'est un appareil récepteur diffusant des images et du son.",
                8: "C'est un terminal d'affichage permettant de regarder des programmes audiovisuels."
            },
            activity: { type: "discussion", prompt: "Quel est ton dessin animé préféré ?" }
        },
        {
            name: "chaise",
            gender: "F",
            keywords: k("objets_maison", "meuble", "s'asseoir", "repos"),
            answers: {
                5: "C'est pour s'asseoir à table.",
                6: "C'est un siège avec un dossier et quatre pieds.",
                7: "C'est un meuble à dossier servant de siège pour une personne.",
                8: "C'est un siège individuel composé d'une assise, d'un dossier et d'un piétement."
            },
            activity: { type: "mini-defi", prompt: "Assieds-toi sur la chaise et tiens-toi bien droit comme un roi." }
        },
        {
            name: "table",
            gender: "F",
            keywords: k("objets_maison", "meuble", "manger", "travailler"),
            answers: {
                5: "C'est le grand plateau sur pieds pour manger.",
                6: "C'est un meuble plat où on pose les assiettes.",
                7: "C'est un meuble composé d'une surface plane horizontale sur des pieds.",
                8: "C'est un meuble à surface plane destiné à recevoir des objets ou servir pour les repas et le travail."
            },
            activity: { type: "mini-defi", prompt: "Cache-toi sous la table !" }
        },
        {
            name: "bibliothèque",
            gender: "F",
            keywords: k("objets_maison", "livres", "rangement", "meuble"),
            answers: {
                5: "C'est l'étagère où sont rangés tous les livres.",
                6: "C'est un grand meuble avec des planches pour poser les livres.",
                7: "C'est un meuble à rayonnages pour ranger des collections de livres.",
                8: "C'est un meuble de rangement vertical comportant des étagères destinées à accueillir des ouvrages."
            },
            activity: { type: "mini-defi", prompt: "Trouve le plus grand livre de la bibliothèque." }
        },
        {
            name: "lit",
            gender: "M",
            keywords: k("objets_maison", "chambre", "dormir", "confort"),
            answers: {
                5: "C'est pour faire dodo la nuit.",
                6: "C'est un meuble avec un matelas pour dormir allongé.",
                7: "C'est un meuble conçu pour le sommeil et le repos.",
                8: "C'est un meuble composé d'un sommier et d'un matelas, destiné au couchage."
            },
            activity: { type: "dessin", prompt: "Dessine ton lit avec ton doudou dessus." }
        },
        {
            name: "oreiller",
            gender: "M",
            keywords: k("objets_maison", "chambre", "dormir", "confort"),
            answers: {
                5: "C'est le coussin mou pour poser ta tête.",
                6: "C'est un sac de tissu mou pour soutenir la tête quand on dort.",
                7: "C'est un accessoire de literie pour surélever la tête.",
                8: "C'est un support rembourré placé sous la tête pour le confort durant le sommeil."
            },
            activity: { type: "mini-defi", prompt: "Pose ta tête sur l'oreiller et ferme les yeux 10 secondes." }
        },
        {
            name: "couette",
            gender: "F",
            keywords: k("objets_maison", "chambre", "dormir", "chaud"),
            answers: {
                5: "C'est la grosse couverture chaude pour dormir.",
                6: "C'est une couverture épaisse et moelleuse pour avoir chaud au lit.",
                7: "C'est un article de literie garni de duvet ou de fibres.",
                8: "C'est une couverture rembourrée servant d'isolant thermique sur le lit."
            },
            activity: { type: "mini-defi", prompt: "Cache-toi complètement sous la couette." }
        },
        {
            name: "réveil",
            gender: "M",
            keywords: k("objets_maison", "temps", "heure", "chambre"),
            answers: {
                5: "C'est la petite horloge qui sonne le matin.",
                6: "C'est un objet qui donne l'heure et te réveille pour l'école.",
                7: "C'est une horloge munie d'une sonnerie programmable.",
                8: "C'est un appareil horaire doté d'une alarme sonore pour marquer l'heure du réveil."
            },
            activity: { type: "observation", prompt: "0coute le tic-tac du réveil (s'il en a un)." }
        },
    ],

    // --- 4. ECOLE ---
    objets_ecole: [
        {
            name: "cartable",
            gender: "M",
            keywords: k("objets_ecole", "rangement", "dos", "livres"),
            answers: {
                5: "C'est le sac pour aller à l'école.",
                6: "C'est un grand sac carré qu'on porte sur le dos pour mettre ses cahiers.",
                7: "C'est un sac à bretelles utilisé par les écoliers pour transporter leurs fournitures.",
                8: "C'est un bagage d'écolier, généralement porté sur le dos, destiné au transport du matériel scolaire."
            },
            activity: { type: "mini-defi", prompt: "Mets ton cartable sur le dos et saute 3 fois." }
        },
        {
            name: "trousse",
            gender: "F",
            keywords: k("objets_ecole", "rangement", "stylos", "ecrire"),
            answers: {
                5: "C'est la petite pochette pour tes crayons.",
                6: "C'est un petit sac avec une fermeture éclair pour ranger les stylos et la gomme.",
                7: "C'est un étui pour ranger le petit matériel d'écriture.",
                8: "C'est une petite pochette fermée destinée à contenir les stylos, crayons et autres petits objets scolaires."
            },
            activity: { type: "mini-defi", prompt: "Ouvre ta trousse et compte combien tu as de crayons." }
        },
        {
            name: "stylo",
            gender: "M",
            keywords: k("objets_ecole", "ecrire", "encre", "travail"),
            answers: {
                5: "C'est le bâton qui écrit avec de l'encre.",
                6: "C'est un objet pour écrire qui ne s'efface pas.",
                7: "C'est un instrument d'écriture contenant une réserve d'encre.",
                8: "C'est un instrument pour écrire ou dessiner grâce à une mine ou une bille imbibée d'encre."
            },
            activity: { type: "dessin", prompt: "Ecris ton prénom avec ton stylo préféré." }
        },
        {
            name: "crayon de papier",
            gender: "M",
            keywords: k("objets_ecole", "dessiner", "bois", "gomme"),
            answers: {
                5: "C'est le crayon gris qu'on peut gommer.",
                6: "C'est un bâton en bois avec une mine grise pour dessiner.",
                7: "C'est un instrument d'écriture à mine de graphite, effaçable.",
                8: "C'est un instrument constitué d'une mine de graphite insérée dans un corps en bois, utilisé pour l'écriture ou le dessin."
            },
            activity: { type: "observation", prompt: "Dessine un trait léger et un trait fort, puis essaie de gommer les deux." }
        },
        {
            name: "gomme",
            gender: "F",
            keywords: k("objets_ecole", "effacer", "caoutchouc", "correction"),
            answers: {
                5: "C'est pour effacer quand tu t'es trompé.",
                6: "C'est un petit bloc mou qui frotte le papier pour enlever le crayon.",
                7: "C'est un article de papeterie pour effacer les traits de crayon.",
                8: "C'est un objet en caoutchouc ou plastique servant à effacer les traces de graphite ou d'encre."
            },
            activity: { type: "mini-defi", prompt: "Gomme un dessin jusqu'à ce qu'il disparaisse complètement." }
        },
        {
            name: "taille-crayon",
            gender: "M",
            keywords: k("objets_ecole", "couper", "bois", "pointe"),
            answers: {
                5: "C'est pour refaire la pointe de ton crayon.",
                6: "C'est un petit outil avec une lame pour tailler le bois du crayon.",
                7: "C'est un instrument pour affûter la mine des crayons.",
                8: "C'est un petit dispositif muni d'une lame, utilisé pour rendre pointue la mine d'un crayon."
            },
            activity: { type: "observation", prompt: "Regarde les épluchures de crayon, on dirait des petites jupes." }
        },
        {
            name: "règle",
            gender: "F",
            keywords: k("objets_ecole", "mesurer", "tracer", "plastique"),
            answers: {
                5: "C'est pour faire des traits tout droits.",
                6: "C'est un objet plat et long avec des chiffres pour mesurer.",
                7: "C'est un instrument pour tracer des lignes droites et mesurer des longueurs.",
                8: "C'est un instrument de géométrie à bords rectilignes, gradué pour la mesure et le traçage."
            },
            activity: { type: "mini-defi", prompt: "Trace un trait bien droit sans bouger la règle." }
        },
        {
            name: "ciseaux",
            gender: "M",
            keywords: k("objets_ecole", "couper", "metal", "papier"),
            answers: {
                5: "C'est pour découper le papier.",
                6: "C'est un outil avec deux lames qui s'ouvrent et se ferment.",
                7: "C'est un instrument tranchant à deux lames mobiles pour couper des matériaux fins.",
                8: "C'est un outil manuel composé de deux lames pivotantes, servant à découper le papier ou le tissu."
            },
            activity: { type: "mini-defi", prompt: "Découpe une forme d'étoile dans une feuille de papier." }
        },
        {
            name: "colle",
            gender: "F",
            keywords: k("objets_ecole", "coller", "bricolage", "papier"),
            answers: {
                5: "C'est le bâton blanc qui colle le papier.",
                6: "C'est une pâte collante pour attacher deux feuilles ensemble.",
                7: "C'est une substance adhésive pour assembler des matériaux.",
                8: "C'est un produit adhésif utilisé pour fixer durablement des éléments entre eux."
            },
            activity: { type: "observation", prompt: "Mets un peu de colle sur ton doigt et attends que ça sèche (ça pèle !)." }
        },
        {
            name: "cahier",
            gender: "M",
            keywords: k("objets_ecole", "ecrire", "papier", "pages"),
            answers: {
                5: "C'est le livre vide où tu fais tes devoirs.",
                6: "C'est un livret avec des lignes pour écrire proprement.",
                7: "C'est un assemblage de feuilles de papier pour l'écriture.",
                8: "C'est un ensemble de feuilles reliées servant de support pour l'écriture ou la prise de notes."
            },
            activity: { type: "mini-defi", prompt: "Ecris la date d'aujourd'hui en haut d'une page de cahier." }
        },
        {
            name: "livre",
            gender: "M",
            keywords: k("objets_ecole", "lire", "histoire", "apprendre"),
            answers: {
                5: "C'est plein d'histoires et d'images à regarder.",
                6: "C'est un objet avec des pages racontant une histoire.",
                7: "C'est un ouvrage imprimé pour la lecture.",
                8: "C'est un assemblage de pages reliées contenant du texte ou des illustrations à lire."
            },
            activity: { type: "discussion", prompt: "Quelle est ton histoire préférée ?" }
        },
        {
            name: "classeur",
            gender: "M",
            keywords: k("objets_ecole", "rangement", "feuilles", "organisation"),
            answers: {
                5: "C'est le gros cahier dur avec des anneaux en métal.",
                6: "C'est une couverture rigide pour ranger des feuilles perforées.",
                7: "C'est un objet de papeterie à anneaux pour classer des documents.",
                8: "C'est une couverture cartonnée munie d'un mécanisme à anneaux pour organiser des feuilles volantes."
            },
            activity: { type: "mini-defi", prompt: "Ouvre et ferme les anneaux du classeur (Attention les doigts !)." }
        },
        {
            name: "ardoise",
            gender: "F",
            keywords: k("objets_ecole", "ecrire", "effacer", "blanc"),
            answers: {
                5: "C'est le petit tableau blanc pour s'entraîner.",
                6: "C'est une planche lisse où on écrit avec un feutre qui s'efface.",
                7: "C'est un petit tableau individuel effaçable pour l'écriture temporaire.",
                8: "C'est une plaque rectangulaire, souvent blanche ou noire, utilisée pour écrire et effacer à volonté."
            },
            activity: { type: "dessin", prompt: "Dessine un bonhomme sur l'ardoise et efface-le." }
        },
        {
            name: "craie",
            gender: "F",
            keywords: k("objets_ecole", "ecrire", "tableau", "poussiere"),
            answers: {
                5: "C'est le bâton blanc qui écrit sur le tableau noir.",
                6: "C'est un bâton poudreux pour écrire sur le tableau de la maîtresse.",
                7: "C'est un bâtonnet de calcaire pour écrire sur un tableau noir.",
                8: "C'est un morceau de calcaire ou de plâtre moulé utilisé pour tracer des caractères sur un tableau."
            },
            activity: { type: "observation", prompt: "Ecris avec une craie et souffle dessus pour voir la poussière." }
        },
        {
            name: "tableau",
            gender: "M",
            keywords: k("objets_ecole", "ecrire", "maitresse", "classe"),
            answers: {
                5: "C'est le grand mur où la maîtresse écrit.",
                6: "C'est une grande surface noire ou blanche devant la classe.",
                7: "C'est un panneau mural pour l'écriture collective en classe.",
                8: "C'est une surface d'écriture effaçable verticale, utilisée pour l'enseignement."
            },
            activity: { type: "discussion", prompt: "Qu'est-ce que tu aimerais écrire tout en haut du tableau ?" }
        },
        {
            name: "bureau",
            gender: "M",
            keywords: k("objets_ecole", "meuble", "travailler", "classe"),
            answers: {
                5: "C'est ta petite table à l'école.",
                6: "C'est la table où tu travailles assis sur ta chaise.",
                7: "C'est un meuble de travail comportant un plan pour écrire.",
                8: "C'est un meuble constitué d'une table, souvent avec des tiroirs, conçu pour le travail intellectuel."
            },
            activity: { type: "mini-defi", prompt: "Range ton bureau pour qu'il soit tout propre." }
        },
        {
            name: "chaise d'école",
            gender: "F",
            keywords: k("objets_ecole", "meuble", "classe", "s'asseoir"),
            answers: {
                5: "C'est la petite chaise pour les enfants.",
                6: "C'est le siège en bois et métal de la classe.",
                7: "C'est un siège scolaire adapté à la taille des élèves.",
                8: "C'est un siège robuste et empilable conçu pour le milieu scolaire."
            },
            activity: { type: "mini-defi", prompt: "Mets ta chaise sur ton bureau à la fin de la journée (comme à l'école)." }
        },
        {
            name: "sac à dos",
            gender: "M",
            keywords: k("objets_ecole", "rangement", "transport", "dos"),
            answers: {
                5: "C'est le sac mou pour le pique-nique ou le sport.",
                6: "C'est un sac souple qu'on porte sur le dos avec deux bretelles.",
                7: "C'est un contenant souple porté sur le dos par des bretelles.",
                8: "C'est un sac de transport muni de bretelles, se portant sur le dos pour laisser les mains libres."
            },
            activity: { type: "discussion", prompt: "Qu'est-ce qui est le plus lourd dans ton sac à dos ?" }
        },
        {
            name: "compas",
            gender: "M",
            keywords: k("objets_ecole", "tracer", "cercle", "geometrie"),
            answers: {
                5: "C'est l'outil qui pique pour faire des ronds.",
                6: "C'est un instrument qui tourne pour tracer des cercles parfaits.",
                7: "C'est un instrument de géométrie pour tracer des cercles.",
                8: "C'est un instrument de précision à deux branches, servant à tracer des cercles ou reporter des mesures."
            },
            activity: { type: "mini-defi", prompt: "Essaie de faire un rond parfait avec un compas (attention ça pique !)." }
        },
        {
            name: "équerre",
            gender: "F",
            keywords: k("objets_ecole", "tracer", "angle", "geometrie"),
            answers: {
                5: "C'est la règle en forme de triangle.",
                6: "C'est un outil pour faire des coins bien carrés.",
                7: "C'est un instrument de dessin en forme de triangle rectangle.",
                8: "C'est un outil de géométrie en forme de triangle rectangle servant à tracer des angles droits."
            },
            activity: { type: "mini-defi", prompt: "Cherche un angle droit dans la pièce avec ton équerre." }
        },
    ],

    // --- 5. MATERIAUX ---
    objets_materiaux: [
        {
            name: "bois",
            gender: "M",
            keywords: k("objets_materiaux", "naturel", "arbre", "solide"),
            answers: {
                5: "C'est ce qui vient des arbres pour faire des meubles.",
                6: "C'est la matrière dure et marron du tronc de l'arbre.",
                7: "C'est une matière naturelle rigide provenant des arbres.",
                8: "C'est un tissu végétal résistant constituant le tronc des arbres, utilisé comme matériau de construction."
            },
            activity: { type: "observation", prompt: "Touche un meuble en bois, sens-tu les nervures ?" }
        },
        {
            name: "plastique",
            gender: "M",
            keywords: k("objets_materiaux", "artificiel", "leger", "jouet"),
            answers: {
                5: "C'est la matière de tes jouets et des bouteilles.",
                6: "C'est une matière légère qui ne casse pas facilement.",
                7: "C'est une matière synthétique moulable très répandue.",
                8: "C'est un matériau polymère synthétique capable d'être moulé en une infinité de formes."
            },
            activity: { type: "discussion", prompt: "Regarde autour de toi, combien d'objets en plastique vois-tu ?" }
        },
        {
            name: "métal",
            gender: "M",
            keywords: k("objets_materiaux", "solide", "brillant", "lourd"),
            answers: {
                5: "C'est la matière dure et froide des petites voitures.",
                6: "C'est une matière solide, souvent brillante et lourde.",
                7: "C'est un matériau dur, brillant et conducteur comme le fer.",
                8: "C'est un corps simple ou un alliage généralement dur, opaque, brillant et bon conducteur de chaleur."
            },
            activity: { type: "observation", prompt: "Touche un objet en métal et un objet en bois. Lequel est le plus froid ?" }
        },
        {
            name: "verre",
            gender: "M",
            keywords: k("objets_materiaux", "fragile", "transparent", "fentre"),
            answers: {
                5: "C'est la matière transparente qui casse.",
                6: "C'est une matière qu'on peut voir à travers, mais attention c'est fragile.",
                7: "C'est un matériau dur, fragile et transparent.",
                8: "C'est un matériau solide amorphe et transparent, obtenu par fusion de sable."
            },
            activity: { type: "mini-defi", prompt: "Regarde à travers un verre d'eau, est-ce que les choses changent de forme ?" }
        },
        {
            name: "papier",
            gender: "M",
            keywords: k("objets_materiaux", "fin", "ecrire", "arbre"),
            answers: {
                5: "C'est la feuille fine pour dessiner.",
                6: "C'est une feuille très fine faite avec du bois broyé.",
                7: "C'est une matière fabriquée à partir de fibres végétales pour écrire.",
                8: "C'est un matériau en feuilles minces fabriqué à partir de pâte de bois, utilisé pour l'écriture ou l'emballage."
            },
            activity: { type: "mini-defi", prompt: "Froisse une feuille de papier en boule puis essaie de la remettre à plat." }
        },
        {
            name: "carton",
            gender: "M",
            keywords: k("objets_materiaux", "solide", "emballage", "papier"),
            answers: {
                5: "C'est du papier très épais et dur.",
                6: "C'est une matière marron rigide pour faire des boîtes.",
                7: "C'est un matériau épais et rigide à base de papier.",
                8: "C'est un matériau constitué de plusieurs couches de papier collées, utilisé pour l'emballage et le cartonnage."
            },
            activity: { type: "mini-defi", prompt: "Construis une petite maison avec une boîte en carton." }
        },
        {
            name: "tissu",
            gender: "M",
            keywords: k("objets_materiaux", "souple", "vetement", "fil"),
            answers: {
                5: "C'est la matière souple de tes vêtements.",
                6: "C'est une matière faite de fils croisés pour habiller.",
                7: "C'est un matériau souple obtenu par tissage de fils.",
                8: "C'est une étoffe formée par l'echevêtrement de fils, utilisée pour l'habillement et l'ameublement."
            },
            activity: { type: "observation", prompt: "Regarde ton t-shirt de très près, vois-tu les tout petits fils ?" }
        },
        {
            name: "laine",
            gender: "F",
            keywords: k("objets_materiaux", "chaud", "mouton", "tricot"),
            answers: {
                5: "C'est les poils du mouton qui tiennent chaud.",
                6: "C'est un fil doux et chaud pour tricoter les pulls.",
                7: "C'est une fibre animale provenant de la toison du mouton.",
                8: "C'est une fibre textile naturelle d'origine animale, reconnue pour ses propriétés isolantes."
            },
            activity: { type: "observation", prompt: "Touche un pull en laine, est-ce que ça gratte ou c'est doux ?" }
        },
        {
            name: "coton",
            gender: "M",
            keywords: k("objets_materiaux", "doux", "plante", "vetement"),
            answers: {
                5: "C'est la boule blanche toute douce qui pousse sur une plante.",
                6: "C'est une matière naturelle végétale pour faire des t-shirts doux.",
                7: "C'est une fibre végétale blanche utilisée pour le textile.",
                8: "C'est une fibre textile végétale issue des graines du cotonnier, très utilisée dans l'habillement."
            },
            activity: { type: "observation", prompt: "Regarde une boule de coton hydrophile, tire dessus doucement." }
        },
        {
            name: "cuir",
            gender: "M",
            keywords: k("objets_materiaux", "solide", "peau", "chaussure"),
            answers: {
                5: "C'est la peau des animaux pour faire des chaussures.",
                6: "C'est une matière solide et lisse pour les blousons et les sacs.",
                7: "C'est une peau animale tannée pour la rendre imputrescible.",
                8: "C'est un matériau préparé à partir de la peau d'un animal, utilisé pour la confection de chaussures et vêtements."
            },
            activity: { type: "observation", prompt: "Sens l'odeur du cuir (sur une chaussure ou un sac), ça sent fort !" }
        },
        {
            name: "pierre",
            gender: "F",
            keywords: k("objets_materiaux", "dur", "naturel", "lourd"),
            answers: {
                5: "C'est le caillou dur qu'on trouve par terre.",
                6: "C'est un morceau de rocher très dur.",
                7: "C'est une matière minérale dure et solide.",
                8: "C'est un matériau minéral solide constituant la croûte terrestre, utilisé en construction."
            },
            activity: { type: "mini-defi", prompt: "Trouve deux pierres et tape-les l'une contre l'autre." }
        },
        {
            name: "brique",
            gender: "F",
            keywords: k("objets_materiaux", "construction", "mur", "rouge"),
            answers: {
                5: "C'est le rectangle rouge pour construire les maisons.",
                6: "C'est un bloc de terre cuite rouge et dur.",
                7: "C'est un matériau de construction parallélépipédique en terre cuite.",
                8: "C'est un élément de maçonnerie rectangulaire fabriqué à partir d'argile cuite au four."
            },
            activity: { type: "discussion", prompt: "Connais-tu l'histoire des trois petits cochons et de la maison en brique ?" }
        },
        {
            name: "ciment",
            gender: "M",
            keywords: k("objets_materiaux", "construction", "gris", "colle"),
            answers: {
                5: "C'est la pâte grise qui sèche et devient dure comme la pierre.",
                6: "C'est une poudre grise qu'on mouille pour coller les briques.",
                7: "C'est un liant hydraulique qui durcit avec l'eau.",
                8: "C'est une poudre minérale qui, mélangée à l'eau, forme une pâte durcissant à l'air pour lier les matériaux."
            },
            activity: { type: "observation", prompt: "Regarde le trottoir, c'est du ciment durci (du béton)." }
        },
        {
            name: "sable",
            gender: "M",
            keywords: k("objets_materiaux", "fin", "plage", "jaune"),
            answers: {
                5: "C'est les tout petits grains sur la plage.",
                6: "C'est de la poudre de cailloux jaune.",
                7: "C'est un matériau granulaire constitué de petites particules de roche.",
                8: "C'est une roche sédimentaire meuble formée de petits grains minéraux, souvent du quartz."
            },
            activity: { type: "mini-defi", prompt: "Fais couler du sable (ou de la semoule) entre tes doigts." }
        },
        {
            name: "terre",
            gender: "F",
            keywords: k("objets_materiaux", "sol", "jardin", "marron"),
            answers: {
                5: "C'est le sol marron où poussent les fleurs.",
                6: "C'est la matière où on plante les graines dans le jardin.",
                7: "C'est la couche superficielle du sol utilisée pour la culture.",
                8: "C'est le mélange de matières minérales et organiques recouvrant le sol, support de la végétation."
            },
            activity: { type: "observation", prompt: "Mouille un peu de terre et essaie de faire une boule." }
        },
        {
            name: "or",
            gender: "M",
            keywords: k("objets_materiaux", "precieux", "brillant", "bijoux"),
            answers: {
                5: "C'est le métal jaune qui brille et coûte très cher.",
                6: "C'est un métal précieux jaune pour faire les alliances.",
                7: "C'est un métal noble, jaune brillant et inaltérable.",
                8: "C'est un métal précieux très recherché, dense et malléable, symbole de richesse."
            },
            activity: { type: "discussion", prompt: "Si tu trouvais un trésor en or, qu'est-ce que tu achèterais ?" }
        },
        {
            name: "argent",
            gender: "M",
            keywords: k("objets_materiaux", "precieux", "brillant", "gris"),
            answers: {
                5: "C'est le métal gris brillant des bijoux.",
                6: "C'est un métal précieux blanc brillant.",
                7: "C'est un métal blanc et brillant, conducteur et précieux.",
                8: "C'est un métal précieux blanc, très ductile et malléable, utilisé en orfèvrerie et industrie."
            },
            activity: { type: "observation", prompt: "Regarde une pièce de monnaie, est-ce de l'argent ou du cuivre ?" }
        },
        {
            name: "cuivre",
            gender: "M",
            keywords: k("objets_materiaux", "metal", "rouge", "tuyau"),
            answers: {
                5: "C'est le métal rouge orangé des tuyaux.",
                6: "C'est un métal de couleur rouge qui conduit l'électricité.",
                7: "C'est un métal rougeâtre ductile et excellent conducteur.",
                8: "C'est un métal de couleur rouge-orangé, malléable, très utilisé pour les fils électriques et la plomberie."
            },
            activity: { type: "observation", prompt: "Cherche un tuyau en cuivre derrière un radiateur ou un robinet." }
        },
        {
            name: "fer",
            gender: "M",
            keywords: k("objets_materiaux", "metal", "solide", "gris"),
            answers: {
                5: "C'est le métal gris très solide.",
                6: "C'est un métal gris qui attire les aimants.",
                7: "C'est le métal le plus utilisé pour construire des machines.",
                8: "C'est un métal gris blanc, ferromagnétique, élément principal de l'acier."
            },
            activity: { type: "observation", prompt: "Utilise un aimant pour voir s'il colle sur du fer." }
        },
        {
            name: "acier",
            gender: "M",
            keywords: k("objets_materiaux", "metal", "dur", "alliage"),
            answers: {
                5: "C'est un métal super fort fait avec du fer.",
                6: "C'est un mélange de fer très dur pour les couteaux.",
                7: "C'est un alliage de fer et de carbone très résistant.",
                8: "C'est un alliage métallique constitué principalement de fer et de carbone, connu pour sa dureté."
            },
            activity: { type: "observation", prompt: "Regarde une cuillère ou une fourchette, c'est de l'acier (inoxydable)." }
        },
    ],

    // --- 6. ELECTRICITE ---
    objets_electricite: [
        {
            name: "ampoule",
            gender: "F",
            keywords: k("objets_electricite", "lumiere", "verre", "energie"),
            answers: {
                5: "C'est la petite boule en verre qui fait de la lumière.",
                6: "C'est un objet qui s'allume quand on appuie sur l'interrupteur.",
                7: "C'est une source de lumière artificielle alimentée par l'électricité.",
                8: "C'est un dispositif électrique transformant l'énergie en lumière par incandescence ou fluorescence."
            },
            activity: { type: "observation", prompt: "Regarde l'ampoule plafond (éteinte), quelle forme a-t-elle ?" }
        },
        {
            name: "interrupteur",
            gender: "M",
            keywords: k("objets_electricite", "lumiere", "bouton", "mur"),
            answers: {
                5: "C'est le bouton pour allumer ou éteindre la lumière.",
                6: "C'est le bouton carré sur le mur pour commander l'électricité.",
                7: "C'est un mécanisme pour ouvrir ou fermer un circuit électrique.",
                8: "C'est un dispositif de commande permettant d'établir ou d'interrompre le courant électrique."
            },
            activity: { type: "observation", prompt: "Appuie sur l'interrupteur et observe ce qui se passe." }
        },
        {
            name: "prise",
            gender: "F",
            keywords: k("objets_electricite", "mur", "danger", "trou"),
            answers: {
                5: "C'est les trous dans le mur où il ne faut jamais mettre les doigts.",
                6: "C'est là où on branche les appareils, mais c'est dangereux.",
                7: "C'est un connecteur mural pour l'alimentation électrique.",
                8: "C'est un connecteur permettant de relier un appareil électrique au réseau général."
            },
            activity: { type: "mini-defi", prompt: "Montre le trou électrique dans le mur (reste loin !)." }
        },
        {
            name: "fil électrique",
            gender: "M",
            keywords: k("objets_electricite", "cordon", "energie", "cuivre"),
            answers: {
                5: "C'est le tuyau où passe l'électricité.",
                6: "C'est un câble qui transporte le courant comme de l'eau dans un tuyau.",
                7: "C'est un conducteur isolé transportant l'énergie électrique.",
                8: "C'est un câble conducteur, souvent en cuivre, permettant la circulation du courant électrique."
            },
            activity: { type: "observation", prompt: "Regarde le fil de ta lampe, où va-t-il ?" }
        },
        {
            name: "pile",
            gender: "F",
            keywords: k("objets_electricite", "energie", "jouet", "petit"),
            answers: {
                5: "C'est la petite boîte d'énergie pour tes jouets.",
                6: "C'est une réserve d'électricité pour les objets sans fil.",
                7: "C'est un générateur d'électricité portatif.",
                8: "C'est un dispositif électrochimique transformant l'énergie chimique en énergie électrique."
            },
            activity: { type: "mini-defi", prompt: "Trouve un objet qui fonctionne avec des piles." }
        },
        {
            name: "lampe de poche",
            gender: "F",
            keywords: k("objets_electricite", "lumiere", "portatif", "pile"),
            answers: {
                5: "C'est pour voir dans le noir quand on marche.",
                6: "C'est une lumière qu'on peut emporter partout.",
                7: "C'est une lampe mobile fonctionnant sur piles.",
                8: "C'est un appareil d'éclairage portatif autonome, alimenté par des piles ou une batterie."
            },
            activity: { type: "observation", prompt: "Allume une lampe de poche sous ta couette." }
        },
        {
            name: "multiprise",
            gender: "F",
            keywords: k("objets_electricite", "branchement", "plusieurs", "cable"),
            answers: {
                5: "C'est pour brancher plein de machines en même temps.",
                6: "C'est un bloc avec plusieurs trous pour les prises.",
                7: "C'est un bloc de prises mobiles rallongé.",
                8: "C'est un dispositif permettant de connecter plusieurs appareils électriques à une seule prise murale."
            },
            activity: { type: "observation", prompt: "Compte combien d'appareils sont branchés sur le bloc électrique de la télé." }
        },
        {
            name: "compteur",
            gender: "M",
            keywords: k("objets_electricite", "mesure", "chiffres", "maison"),
            answers: {
                5: "C'est la boîte qui compte l'électricité qu'on utilise.",
                6: "C'est un appareil avec des chiffres qui tournent ou clignotent.",
                7: "C'est l'appareil qui mesure la consommation électrique de la maison.",
                8: "C'est un instrument de mesure quantifiant l'énergie électrique consommée par une installation."
            },
            activity: { type: "observation", prompt: "Demande à un adulte de te montrer le compteur électrique (de loin)." }
        },
        {
            name: "disjoncteur",
            gender: "M",
            keywords: k("objets_electricite", "securite", "coupure", "bouton"),
            answers: {
                5: "C'est le bouton qui saute quand il y a un problème.",
                6: "C'est un appareil qui coupe le courant pour protéger la maison.",
                7: "C'est un interrupteur automatique de sécurité.",
                8: "C'est un dispositif électromécanique de protection qui coupe le courant en cas de surcharge ou court-circuit."
            },
            activity: { type: "discussion", prompt: "Que se passe-t-il quand 'les plombs sautent' ?" }
        },
        {
            name: "grille-pain",
            gender: "M",
            keywords: k("objets_electricite", "cuisine", "chaud", "resistence"),
            answers: {
                5: "C'est la machine qui rend le pain tout chaud et croustillant.",
                6: "C'est un appareil avec des fils rouges qui chauffent le pain.",
                7: "C'est un appareil électroménager pour griller le pain.",
                8: "C'est un appareil utilisant une résistance électrique chauffante pour griller des tranches de pain."
            },
            activity: { type: "observation", prompt: "Écoute le bruit quand le pain saute." }
        },
        {
            name: "sèche-cheveux",
            gender: "M",
            keywords: k("objets_electricite", "air", "chaud", "vent"),
            answers: {
                5: "C'est le pistolet qui souffle de l'air chaud.",
                6: "C'est pour sécher les cheveux après la douche.",
                7: "C'est un appareil électrique soufflant de l'air chaud.",
                8: "C'est un appareil électromécanique conçu pour sécher les cheveux par évaporation de l'eau."
            },
            activity: { type: "observation", prompt: "Sens l'air chaud du sèche-cheveux sur ta main." }
        },
        {
            name: "télécommande",
            gender: "F",
            keywords: k("objets_electricite", "controle", "distance", "boutons"),
            answers: {
                5: "C'est pour changer la chaîne de la télé sans bouger.",
                6: "C'est le boîtier avec les boutons pour commander à distance.",
                7: "C'est un boîtier de commande à distance infrarouge.",
                8: "C'est un dispositif électronique permettant d'opérer un appareil à distance."
            },
            activity: { type: "mini-defi", prompt: "Essaie de changer de chaîne en visant le plafond." }
        },
        {
            name: "chargeur",
            gender: "M",
            keywords: k("objets_electricite", "batterie", "cable", "energie"),
            answers: {
                5: "C'est le fil pour redonner de la force à la tablette.",
                6: "C'est ce qu'on branche pour remplir la batterie.",
                7: "C'est un appareil pour recharger les accumulateurs.",
                8: "C'est un dispositif permettant de fournir de l'énergie électrique pour charger une batterie."
            },
            activity: { type: "observation", prompt: "Regarde le dessin de la batterie sur l'écran." }
        },
        {
            name: "aspirateur",
            gender: "M",
            keywords: k("objets_electricite", "menage", "bruit", "moteur"),
            answers: {
                5: "C'est la machine qui mange la poussière en faisant du bruit.",
                6: "C'est un appareil qui aspire les saletés par terre.",
                7: "C'est un appareil électroménager d'aspiration.",
                8: "C'est un appareil muni d'une pompe à air créant une dépression pour aspirer la poussière."
            },
            activity: { type: "observation", prompt: "Mets ta main au bout du tuyau de l'aspirateur : ça tire !" }
        },
        {
            name: "robot de cuisine",
            gender: "M",
            keywords: k("objets_electricite", "cuisine", "melanger", "moteur"),
            answers: {
                5: "C'est la machine qui tourne pour faire la pâte à gâteau.",
                6: "C'est un appareil qui coupe et mélange tout seul.",
                7: "C'est un appareil électrique multifonction pour cuisiner.",
                8: "C'est un appareil électroménager polyvalent servant à diverses préparations culinaires (hacher, pétrir, mixer)."
            },
            activity: { type: "observation", prompt: "Regarde le robot tourner très vite." }
        },
        {
            name: "ventilateur",
            gender: "M",
            keywords: k("objets_electricite", "air", "frais", "moteur"),
            answers: {
                5: "C'est l'hélice qui fait du vent quand on a chaud.",
                6: "C'est un appareil électrique qui brasse l'air.",
                7: "C'est une machine rotative pour créer un courant d'air.",
                8: "C'est un appareil doté d'une hélice mue par un moteur pour ventiler un espace."
            },
            activity: { type: "observation", prompt: "Parle devant le ventilateur : ta voix tremble !" }
        },
        {
            name: "fer à repasser",
            gender: "M",
            keywords: k("objets_electricite", "chaud", "linge", "plat"),
            answers: {
                5: "C'est pour enlever les plis des vêtements avec du chaud.",
                6: "C'est l'objet très chaud pour lisser les habits.",
                7: "C'est un appareil chauffant pour le repassage.",
                8: "C'est un ustensile chauffant utilisé pour défroisser le linge par pression et chaleur."
            },
            activity: { type: "discussion", prompt: "Attention, c'est brûlant ! Pourquoi met-on de l'eau dedans ?" }
        },
        {
            name: "four électrique",
            gender: "M",
            keywords: k("objets_electricite", "cuisine", "chaud", "cuire"),
            answers: {
                5: "C'est la grande boîte chaude pour cuire le poulet.",
                6: "C'est un appareil qui chauffe très fort pour cuire les plats.",
                7: "C'est une enceinte thermique fermée pour la cuisson.",
                8: "C'est un appareil de cuisson fermé générant une forte chaleur par résistances électriques."
            },
            activity: { type: "observation", prompt: "Regarde à travers la vitre quand le gâteau cuit." }
        },
        {
            name: "lave-linge",
            gender: "M",
            keywords: k("objets_electricite", "laver", "eau", "moteur"),
            answers: {
                5: "C'est la machine qui lave les vêtements en tournant.",
                6: "C'est le tambour qui tourne avec de l'eau et du savon.",
                7: "C'est un appareil électroménager pour laver le linge.",
                8: "C'est une machine conçue pour le lavage automatique des textiles avec de l'eau et de la lessive."
            },
            activity: { type: "observation", prompt: "Regarde le linge tourner dans le tambour." }
        },
        {
            name: "frigo (réfrigérateur)",
            gender: "M",
            keywords: k("objets_electricite", "froid", "manger", "cuisine"),
            answers: {
                5: "C'est l'armoire froide pour garder les yaourts.",
                6: "C'est la machine qui fait du froid pour conserver la nourriture.",
                7: "C'est un appareil maintenant une température basse.",
                8: "C'est un appareil électroménager produisant du froid pour la conservation des denrées périssables."
            },
            activity: { type: "observation", prompt: "Ouvre la porte du frigo et sens l'air froid qui sort." }
        },
    ],

    // --- 7. RECYCLAGE ---
    objets_recyclage: [
        {
            name: "poubelle de tri",
            gender: "F",
            keywords: k("objets_recyclage", "maison", "couleur", "propre"),
            answers: {
                5: "C'est la poubelle jaune pour le carton et le plastique.",
                6: "C'est la poubelle où on met les emballages pour les réutiliser.",
                7: "C'est un conteneur spécifique pour la collecte sélective.",
                8: "C'est un réceptacle destiné au tri des déchets pour leur recyclage."
            },
            activity: { type: "mini-defi", prompt: "Mets un emballage vide dans la bonne poubelle." }
        },
        {
            name: "bouteille en plastique",
            gender: "F",
            keywords: k("objets_recyclage", "plastique", "boire", "dechet"),
            answers: {
                5: "C'est la bouteille qu'on jette dans la poubelle jaune.",
                6: "C'est une bouteille qui peut devenir un pull polaire.",
                7: "C'est un emballage recyclable en PET.",
                8: "C'est un contenant en polymère recyclable, souvent transformé en textile après collecte."
            },
            activity: { type: "observation", prompt: "Regarde le petit triangle avec un numéro sur la bouteille." }
        },
        {
            name: "bocal en verre",
            gender: "M",
            keywords: k("objets_recyclage", "verre", "lourd", "cassable"),
            answers: {
                5: "C'est le pot de confiture qu'on met dans la poubelle verte.",
                6: "C'est un récipient transparent qu'on peut fondre pour en refaire un autre.",
                7: "C'est un emballage en verre recyclable à l'infini.",
                8: "C'est un contenant en verre, matériau 100% recyclable sans perte de qualité."
            },
            activity: { type: "observation", prompt: "Fais sonner le verre en tapotant doucement avec une cuillère." }
        },
        {
            name: "journal",
            gender: "M",
            keywords: k("objets_recyclage", "papier", "lire", "nouvelles"),
            answers: {
                5: "C'est le grand papier avec des nouvelles qu'on recycle.",
                6: "C'est du papier qu'on peut transformer en nouveau papier.",
                7: "C'est une publication quotidienne en papier recyclable.",
                8: "C'est un support d'information imprimé sur papier, facilement recyclable en pâte à papier."
            },
            activity: { type: "mini-defi", prompt: "Froisse une feuille de vieux journal pour faire une balle." }
        },
        {
            name: "carton",
            gender: "M",
            keywords: k("objets_recyclage", "papier", "boite", "marron"),
            answers: {
                5: "C'est la boîte marron des colis.",
                6: "C'est du papier très épais et solide.",
                7: "C'est un matériau épais fait de plusieurs couches de papier.",
                8: "C'est un matériau léger et rigide, constitué de pâte à papier, largement utilisé pour l'emballage."
            },
            activity: { type: "dessin", prompt: "Dessine une maison sur un bout de carton." }
        },
        {
            name: "canette",
            gender: "F",
            keywords: k("objets_recyclage", "metal", "boire", "soda"),
            answers: {
                5: "C'est la boîte en métal pour le soda.",
                6: "C'est une petite boîte en aluminium qui se recycle très bien.",
                7: "C'est un emballage métallique pour boisson.",
                8: "C'est un contenant étanche en aluminium ou fer-blanc, entièrement recyclable."
            },
            activity: { type: "observation", prompt: "Essaie d'écraser une canette vide (attention aux doigts !)." }
        },
        {
            name: "bouchon",
            gender: "M",
            keywords: k("objets_recyclage", "plastique", "fermer", "collection"),
            answers: {
                5: "C'est le chapeau de la bouteille.",
                6: "C'est le petit objet qui ferme la bouteille, parfois on les garde.",
                7: "C'est un système de fermeture souvent collecté à part.",
                8: "C'est l'élément d'obturation d'un récipient, souvent en plastique dense recyclable."
            },
            activity: { type: "mini-defi", prompt: "Fais une tour avec des bouchons." }
        },
        {
            name: "épluchures",
            gender: "F",
            keywords: k("objets_recyclage", "dechet", "cuisine", "nature"),
            answers: {
                5: "C'est la peau des fruits qu'on donne aux vers de terre.",
                6: "C'est les restes de légumes pour faire du terreau.",
                7: "C'est des déchets organiques compostables.",
                8: "Ce sont les déchets biodégradables issus de la préparation des fruits et légumes."
            },
            activity: { type: "discussion", prompt: "Pourquoi met-on les épluchures dans le compost ?" }
        },
        {
            name: "composteur",
            gender: "M",
            keywords: k("objets_recyclage", "jardin", "nature", "boite"),
            answers: {
                5: "C'est la maison des vers de terre dans le jardin.",
                6: "C'est le bac où les déchets deviennent de la terre.",
                7: "C'est un bac à compost pour les déchets verts.",
                8: "C'est un conteneur facilitant la décomposition biologique des matières organiques en humus."
            },
            activity: { type: "observation", prompt: "Si tu as un compost, cherche un ver de terre dedans." }
        },
        {
            name: "sac réutilisable",
            gender: "M",
            keywords: k("objets_recyclage", "courses", "tissu", "ecologie"),
            answers: {
                5: "C'est le sac solide pour faire les courses.",
                6: "C'est un sac qu'on ne jette pas et qu'on utilise plein de fois.",
                7: "C'est un sac durable pour remplacer les sacs plastiques.",
                8: "C'est un contenant conçu pour un usage multiple afin de réduire les déchets plastiques."
            },
            activity: { type: "mini-defi", prompt: "Compte combien de choses tu peux mettre dans le sac." }
        },
        {
            name: "pile usagée",
            gender: "F",
            keywords: k("objets_recyclage", "danger", "energie", "petit"),
            answers: {
                5: "C'est une pile vide qu'il ne faut pas jeter à la poubelle.",
                6: "C'est une pile qui ne marche plus, on la ramène au magasin.",
                7: "C'est un déchet dangereux à recycler spécifiquement.",
                8: "C'est une pile épuisée contenant des métaux lourds, nécessitant une filière de traitement spéciale."
            },
            activity: { type: "discussion", prompt: "Où doit-on jeter les vieilles piles ?" }
        },
        {
            name: "ampoule cassée",
            gender: "F",
            keywords: k("objets_recyclage", "verre", "danger", "lumiere"),
            answers: {
                5: "C'est une ampoule qui ne s'allume plus.",
                6: "C'est un déchet spécial qu'on ne met pas avec le verre.",
                7: "C'est un déchet d'équipement électrique à recycler.",
                8: "C'est une source lumineuse hors d'usage nécessitant une dépollution avant recyclage."
            },
            activity: { type: "discussion", prompt: "Pourquoi est-ce dangereux quand une ampoule est cassée ?" }
        },
        {
            name: "vieux vêtement",
            gender: "M",
            keywords: k("objets_recyclage", "tissu", "donner", "habits"),
            answers: {
                5: "C'est un habit trop petit que tu donnes à un autre enfant.",
                6: "C'est un vêtement qu'on met dans une borne pour qu'il soit réutilisé.",
                7: "C'est un textile usagé destiné au don ou au recyclage.",
                8: "C'est un vêtement en fin de vie première, pouvant être réemployé ou effiloché en nouvelles fibres."
            },
            activity: { type: "mini-defi", prompt: "Trouve un vêtement que tu ne mets plus pour le donner." }
        },
        {
            name: "brique de lait",
            gender: "F",
            keywords: k("objets_recyclage", "carton", "boire", "dejeuner"),
            answers: {
                5: "C'est la boîte rectangulaire du lait.",
                6: "C'est un emballage en carton et aluminium qui se recycle.",
                7: "C'est un emballage alimentaire multicouche.",
                8: "C'est un contenant composite (carton, plastique, alu) recyclable via une filière adaptée."
            },
            activity: { type: "mini-defi", prompt: "Rince une brique de lait et aplatis-la pour qu'elle prenne moins de place." }
        },
        {
            name: "rouleau de papier toilette",
            gender: "M",
            keywords: k("objets_recyclage", "carton", "bricolage", "toilette"),
            answers: {
                5: "C'est le tube en carton quand le papier est fini.",
                6: "C'est un petit cylindre en carton, super pour bricoler.",
                7: "C'est un mandrin en carton recyclable.",
                8: "C'est le tube central en carton, souvent récupéré pour des activités manuelles ou recyclé."
            },
            activity: { type: "dessin", prompt: "Transforme un rouleau de papier toilette en personnage." }
        },
        {
            name: "bouchon en liège",
            gender: "M",
            keywords: k("objets_recyclage", "nature", "bouteille", "bois"),
            answers: {
                5: "C'est le bouchon qui fait 'pop' sur les grandes bouteilles.",
                6: "C'est un bouchon en bois mou qu'on peut collectionner.",
                7: "C'est un bouchon naturel issu de l'écorce du chêne-liège.",
                8: "C'est un obturateur naturel, recyclable en isolation ou objets décoratifs."
            },
            activity: { type: "observation", prompt: "Mets un bouchon en liège dans l'eau : il flotte très bien." }
        },
        {
            name: "pot de yaourt",
            gender: "M",
            keywords: k("objets_recyclage", "plastique", "manger", "lait"),
            answers: {
                5: "C'est le petit pot que tu manges au dessert.",
                6: "C'est un emballage en plastique qu'il faut maintenant trier.",
                7: "C'est un emballage plastique fin pour produits laitiers.",
                8: "C'est un contenant en polystyrène ou autre plastique, de plus en plus accepté dans le tri sélectif."
            },
            activity: { type: "dessin", prompt: "Nettoie un pot de yaourt et dessine dessus." }
        },
        {
            name: "cagette",
            gender: "F",
            keywords: k("objets_recyclage", "bois", "marche", "legumes"),
            answers: {
                5: "C'est la caisse en bois pour les fruits.",
                6: "C'est une boîte légère en bois pour transporter les légumes.",
                7: "C'est un emballage léger en bois de peuplier.",
                8: "C'est un emballage de transport en bois déroulé, entièrement biodégradable et recyclable."
            },
            activity: { type: "observation", prompt: "Regarde comment les lattes de bois sont attachées." }
        },
        {
            name: "palette",
            gender: "F",
            keywords: k("objets_recyclage", "bois", "transport", "lourd"),
            answers: {
                5: "C'est le gros plateau en bois pour porter des choses lourdes.",
                6: "C'est un support en bois qu'on voit dans les magasins.",
                7: "C'est un support de manutention en bois.",
                8: "C'est un plateau de chargement standardisé permettant la manutention avec un chariot élévateur."
            },
            activity: { type: "discussion", prompt: "Que pourrait-on construire avec des palettes ?" }
        },
        {
            name: "camion poubelle",
            gender: "M",
            keywords: k("objets_recyclage", "camion", "rue", "bruit"),
            answers: {
                5: "C'est le gros camion qui ramasse les poubelles le matin.",
                6: "C'est le camion qui emmène les déchets pour les trier.",
                7: "C'est un véhicule de collecte des ordures ménagères.",
                8: "C'est un véhicule spécialisé équipé d'un compacteur pour la collecte des déchets."
            },
            activity: { type: "observation", prompt: "Regarde le camion poubelle attraper les bacs (de loin)." }
        },
    ],

    // --- 8. V`TEMENTS ---
    objets_vetements: [
        {
            name: "pantalon",
            gender: "M",
            keywords: k("objets_vetements", "jambes", "habiller", "poches"),
            answers: {
                5: "C'est le vêtement pour couvrir les jambes.",
                6: "C'est un habit avec deux jambes et souvent des poches.",
                7: "C'est un vêtement qui descend de la taille aux chevilles.",
                8: "C'est un vêtement de dessus couvrant le corps de la taille aux pieds, en enveloppant séparément chaque jambe."
            },
            activity: { type: "mini-defi", prompt: "Enfile un pantalon le plus vite possible (sans tomber !)." }
        },
        {
            name: "robe",
            gender: "F",
            keywords: k("objets_vetements", "joli", "fete", "princesse"),
            answers: {
                5: "C'est un joli vêtement qui tourne quand on danse.",
                6: "C'est un vêtement d'une seule pièce qui ne couvre pas les jambes séparément.",
                7: "C'est un vêtement féminin d'une seule pièce.",
                8: "C'est un vêtement constitué d'un corsage et d'une jupe tenant ensemble."
            },
            activity: { type: "dessin", prompt: "Dessine une robe avec plein de couleurs et de motifs." }
        },
        {
            name: "chaussettes",
            gender: "F",
            keywords: k("objets_vetements", "pieds", "chaud", "paire"),
            answers: {
                5: "C'est ce qu'on met sur les pieds avant les chaussures.",
                6: "C'est pour ne pas avoir froid aux pieds dans les chaussures.",
                7: "C'est un bas court s'arrêtant à la cheville ou au mollet.",
                8: "C'est un vêtement de pied tricoté, couvrant le pied et une partie de la jambe."
            },
            activity: { type: "mini-defi", prompt: "Essaie de mettre tes chaussettes sur tes mains pour faire des marionnettes." }
        },
        {
            name: "pull",
            gender: "M",
            keywords: k("objets_vetements", "laine", "chaud", "hiver"),
            answers: {
                5: "C'est le vêtement en laine pour avoir chaud.",
                6: "C'est un habit chaud qu'on met par-dessus le t-shirt.",
                7: "C'est un vêtement tricoté couvrant le buste et les bras.",
                8: "C'est un vêtement en tricot de laine ou de fibre synthétique, couvrant le haut du corps."
            },
            activity: { type: "observation", prompt: "Regarde de près comment la laine est tricotée." }
        },
        {
            name: "pyjama",
            gender: "M",
            keywords: k("objets_vetements", "dormir", "nuit", "lit"),
            answers: {
                5: "C'est l'habit pour faire dodo.",
                6: "C'est ce qu'on met le soir avant d'aller au lit.",
                7: "C'est un vêtement de nuit confortable.",
                8: "C'est un vêtement d'intérieur composé d'une veste et d'un pantalon, porté pour dormir."
            },
            activity: { type: "mini-defi", prompt: "Mets ton pyjama à l'envers et regarde si c'est drôle." }
        },
        {
            name: "t-shirt",
            gender: "M",
            keywords: k("objets_vetements", "ete", "coton", "manches"),
            answers: {
                5: "C'est un habit léger avec des manches courtes.",
                6: "C'est un vêtement simple en forme de T.",
                7: "C'est un maillot de corps à manches courtes.",
                8: "C'est un maillot de corps en jersey de coton à manches courtes, en forme de T."
            },
            activity: { type: "dessin", prompt: "Dessine le motif que tu voudrais avoir sur ton t-shirt." }
        },
        {
            name: "casquette",
            gender: "F",
            keywords: k("objets_vetements", "soleil", "tete", "visiere"),
            answers: {
                5: "C'est le chapeau avec une visière pour le soleil.",
                6: "C'est pour protéger les yeux et la tête quand il fait beau.",
                7: "C'est une coiffure légère avec une visière.",
                8: "C'est un couvre-chef en tissu, muni d'une visière pour protéger les yeux du soleil."
            },
            activity: { type: "mini-defi", prompt: "Mets ta casquette à l'envers comme un rappeur." }
        },
        {
            name: "écharpe",
            gender: "F",
            keywords: k("objets_vetements", "cou", "froid", "laine"),
            answers: {
                5: "C'est pour protéger ton cou du froid.",
                6: "C'est une bande de tissu chaud autour de ton cou.",
                7: "C'est un accessoire long pour protéger le cou.",
                8: "C'est une bande d'étoffe tricotée ou tissée pour protéger le cou du froid."
            },
            activity: { type: "mini-defi", prompt: "Fais un nud avec l'écharpe (sans te serrer le cou !)." }
        },
        {
            name: "bottes",
            gender: "F",
            keywords: k("objets_vetements", "pluie", "pieds", "caoutchouc"),
            answers: {
                5: "C'est les chaussures pour sauter dans les flaques.",
                6: "C'est des chaussures hautes en caoutchouc pour la pluie.",
                7: "C'est des chaussures montantes et imperméables.",
                8: "C'est une chaussure montant au-dessus de la cheville, souvent en caoutchouc pour l'étanchéité."
            },
            activity: { type: "mini-defi", prompt: "Marche comme un géant avec tes bottes." }
        },
        {
            name: "ceinture",
            gender: "F",
            keywords: k("objets_vetements", "taille", "pantalon", "cuir"),
            answers: {
                5: "C'est pour faire tenir le pantalon.",
                6: "C'est une lanière qu'on met autour de la taille.",
                7: "C'est un accessoire pour maintenir un vêtement à la taille.",
                8: "C'est une bande de cuir ou tissu servant à serrer la taille ou maintenir un pantalon."
            },
            activity: { type: "mini-defi", prompt: "Essaie de passer une ceinture dans les passants d'un pantalon." }
        },
        {
            name: "bouton",
            gender: "M",
            keywords: k("objets_vetements", "fermer", "rond", "chemise"),
            answers: {
                5: "C'est le petit rond pour fermer la chemise.",
                6: "C'est un petit objet qu'on passe dans un trou pour fermer.",
                7: "C'est un petit objet servant à attacher des vêtements.",
                8: "C'est un petit disque servant à fermer un vêtement en passant dans une boutonnière."
            },
            activity: { type: "mini-defi", prompt: "Essaie de boutonner et déboutonner ta chemise ou ton gilet le plus vite possible." }
        },
        {
            name: "fermeture éclair",
            gender: "F",
            keywords: k("objets_vetements", "fermer", "zip", "veste"),
            answers: {
                5: "C'est le zip qui fait du bruit quand on ferme le manteau.",
                6: "C'est une fermeture avec des petites dents qui s'accrochent.",
                7: "C'est un système de fermeture à glissière.",
                8: "C'est un dispositif de fermeture constitué de deux bandes armées de dents qui s'engrènent."
            },
            activity: { type: "observation", prompt: "Regarde de très près les petites dents de la fermeture éclair." }
        },
        {
            name: "gants",
            gender: "M",
            keywords: k("objets_vetements", "mains", "froid", "doigts"),
            answers: {
                5: "C'est pour protéger les mains du froid.",
                6: "C'est comme des chaussettes mais pour les mains.",
                7: "C'est un accessoire couvrant la main et les doigts.",
                8: "C'est une protection de la main épousant la forme des doigts."
            },
            activity: { type: "mini-defi", prompt: "Essaie d'attraper une pièce de monnaie avec des gants." }
        },
        {
            name: "chapeau",
            gender: "M",
            keywords: k("objets_vetements", "tete", "soleil", "feutre"),
            answers: {
                5: "C'est ce qu'on met sur la tête pour être élégant.",
                6: "C'est une protection pour la tête avec un bord.",
                7: "C'est un couvre-chef rigide ou souple.",
                8: "C'est une coiffure avec un bord, portée par les hommes ou les femmes."
            },
            activity: { type: "dessin", prompt: "Dessine un chapeau rigolo sur la tête d'un bonhomme." }
        },
        {
            name: "maillot de bain",
            gender: "M",
            keywords: k("objets_vetements", "plage", "piscine", "nager"),
            answers: {
                5: "C'est le vêtement pour aller dans l'eau.",
                6: "C'est ce qu'on porte à la piscine ou à la plage.",
                7: "C'est un vêtement conçu pour la baignade.",
                8: "C'est un vêtement utilisé pour la natation ou la baignade."
            },
            activity: { type: "discussion", prompt: "Quelle est ta couleur préférée pour un maillot de bain ?" }
        },
        {
            name: "lunettes de soleil",
            gender: "F",
            keywords: k("objets_vetements", "yeux", "soleil", "protection"),
            answers: {
                5: "C'est pour ne pas avoir mal aux yeux quand il y a du soleil.",
                6: "C'est des lunettes noires pour protéger les yeux.",
                7: "C'est une protection oculaire contre les rayons UV.",
                8: "C'est un instrument d'optique protégeant les yeux de la lumière intense et des UV."
            },
            activity: { type: "observation", prompt: "Mets des lunettes de soleil et regarde comme tout devient plus sombre." }
        },
        {
            name: "baskets",
            gender: "F",
            keywords: k("objets_vetements", "sport", "pieds", "courir"),
            answers: {
                5: "C'est les chaussures pour courir vite.",
                6: "C'est des chaussures confortables pour le sport.",
                7: "C'est des chaussures de sport polyvalentes.",
                8: "C'est une chaussure de sport à semelle souple, utilisée aussi comme chaussure de ville."
            },
            activity: { type: "mini-defi", prompt: "Essaie de lacer tes baskets (ou fais semblant si tu as des scratchs)." }
        },
        {
            name: "cintre",
            gender: "M",
            keywords: k("objets_vetements", "armoire", "ranger", "pendre"),
            answers: {
                5: "C'est le triangle pour accrocher les vêtements.",
                6: "C'est l'objet pour pendre les habits dans l'armoire.",
                7: "C'est un support pour suspendre les vêtements.",
                8: "C'est un accessoire en forme d'épaules servant à suspendre un vêtement pour qu'il ne se froisse pas."
            },
            activity: { type: "mini-defi", prompt: "Accroche un vêtement sur un cintre bien droit." }
        },
        {
            name: "pantoufles",
            gender: "F",
            keywords: k("objets_vetements", "maison", "confort", "pieds"),
            answers: {
                5: "C'est les chaussures douces pour la maison.",
                6: "C'est pour ne pas avoir froid aux pieds à la maison.",
                7: "C'est des chaussures d'intérieur confortables.",
                8: "C'est une chaussure d'intérieur légère et confortable."
            },
            activity: { type: "discussion", prompt: "Pourquoi met-on des pantoufles en rentrant à la maison ?" }
        },
        {
            name: "parapluie",
            gender: "M",
            keywords: k("objets_vetements", "pluie", "accessoire", "ouvrir"),
            answers: {
                5: "C'est pour se protéger de la pluie en marchant.",
                6: "C'est le toit qu'on tient à la main quand il pleut.",
                7: "C'est un accessoire portable contre la pluie.",
                8: "C'est un dispositif pliable servant d'abri portatif contre les intempéries."
            },
            activity: { type: "mini-defi", prompt: "Marche en tenant un parapluie imaginaire bien droit au-dessus de ta tête." }
        },
    ],

    // --- 9. OUTILS ---
    objets_outils: [
        {
            name: "marteau",
            gender: "M",
            keywords: k("objets_outils", "bricolage", "clou", "frapper"),
            answers: {
                5: "C'est pour taper sur les clous.",
                6: "C'est un outil avec un manche et une tête en fer pour cogner.",
                7: "C'est un outil de percussion pour enfoncer des clous.",
                8: "C'est un outil percutant servant à enfoncer des clous ou à travailler le métal."
            },
            activity: { type: "mini-defi", prompt: "Fais semblant de planter un clou avec un marteau." }
        },
        {
            name: "tournevis",
            gender: "M",
            keywords: k("objets_outils", "bricolage", "vis", "tourner"),
            answers: {
                5: "C'est pour tourner les vis.",
                6: "C'est un outil avec un bout spécial pour visser et dévisser.",
                7: "C'est un outil pour serrer ou desserrer des vis.",
                8: "C'est un outil à main utilisé pour l'insertion et le retrait de vis."
            },
            activity: { type: "mini-defi", prompt: "Fais le geste de visser une vis en tournant le poignet." }
        },
        {
            name: "scie",
            gender: "F",
            keywords: k("objets_outils", "bricolage", "couper", "bois"),
            answers: {
                5: "C'est pour couper le bois avec des dents pointues.",
                6: "C'est un outil qui coupe quand on fait des allers-retours.",
                7: "C'est une lame dentée pour scier des matériaux.",
                8: "C'est un outil muni d'une lame dentée destiné à découper des matériaux durs comme le bois."
            },
            activity: { type: "mini-defi", prompt: "Fais le mouvement de scier une planche." }
        },
        {
            name: "pince",
            gender: "F",
            keywords: k("objets_outils", "bricolage", "serrer", "tenir"),
            answers: {
                5: "C'est pour attraper ou couper des petits fils.",
                6: "C'est comme une main en métal qui sert très fort.",
                7: "C'est un outil à deux branches pour saisir ou couper.",
                8: "C'est un outil à mâchoires mobiles servant à saisir, maintenir ou couper des objets."
            },
            activity: { type: "mini-defi", prompt: "Fais une pince avec ta main (pouce et index) et attrape un objet." }
        },
        {
            name: "clé à molette",
            gender: "F",
            keywords: k("objets_outils", "bricolage", "reparer", "metal"),
            answers: {
                5: "C'est l'outil pour serrer les boulons.",
                6: "C'est une clé qui peut changer de taille pour s'adapter.",
                7: "C'est une clé à ouverture variable.",
                8: "C'est un outil de serrage dont l'écartement des mâchoires est réglable."
            },
            activity: { type: "observation", prompt: "Regarde comment la mâchoire de la clé bouge quand on tourne la molette." }
        },
        {
            name: "perceuse",
            gender: "F",
            keywords: k("objets_outils", "bricolage", "trou", "bruit"),
            answers: {
                5: "C'est la machine qui fait des trous dans le mur.",
                6: "C'est un outil électrique qui tourne vite pour percer.",
                7: "C'est une machine-outil pour percer des trous.",
                8: "C'est un outil motorisé servant à réaliser des trous grâce à un foret rotatif."
            },
            activity: { type: "mini-defi", prompt: "Fais le bruit de la perceuse : 'Vrrrrrrr !'" }
        },
        {
            name: "mètre ruban",
            gender: "M",
            keywords: k("objets_outils", "mesurer", "longueur", "chiffres"),
            answers: {
                5: "C'est pour savoir combien ça mesure.",
                6: "C'est un grand ruban avec des chiffres qui s'enroule tout seul.",
                7: "C'est un instrument de mesure de longueur rétractable.",
                8: "C'est un instrument de mesure souple et enroulable gradué en centimètres."
            },
            activity: { type: "mini-defi", prompt: "Mesure la longueur de ta main avec une règle ou un mètre." }
        },
        {
            name: "pinceau",
            gender: "M",
            keywords: k("objets_outils", "peinture", "couleur", "art"),
            answers: {
                5: "C'est pour mettre de la peinture partout.",
                6: "C'est un bâton avec des poils au bout pour peindre.",
                7: "C'est un instrument pour étaler la peinture.",
                8: "C'est un instrument composé d'une touffe de poils fixée à un manche, pour appliquer de la peinture."
            },
            activity: { type: "dessin", prompt: "Fais semblant de peindre un mur invisible avec de grands gestes." }
        },
        {
            name: "rouleau",
            gender: "M",
            keywords: k("objets_outils", "peinture", "mur", "gros"),
            answers: {
                5: "C'est pour peindre les murs très vite.",
                6: "C'est un gros cylindre qui tourne pour étaler la peinture.",
                7: "C'est un outil cylindrique pour peindre de grandes surfaces.",
                8: "C'est un outil de peinture composé d'un manchon rotatif, pour couvrir de grandes surfaces planes."
            },
            activity: { type: "mini-defi", prompt: "Fais semblant de passer le rouleau sur le mur de haut en bas." }
        },
        {
            name: "échelle",
            gender: "F",
            keywords: k("objets_outils", "monter", "haut", "travaux"),
            answers: {
                5: "C'est pour monter très haut comme un pompier.",
                6: "C'est un escalier qu'on peut déplacer pour grimper.",
                7: "C'est un dispositif à barreaux pour monter et descendre.",
                8: "C'est un dispositif formé de deux montants reliés par des échelons, servant à atteindre un niveau supérieur."
            },
            activity: { type: "mini-defi", prompt: "Fais semblant de grimper à une échelle, barreau par barreau." }
        },
        {
            name: "arrosoir",
            gender: "M",
            keywords: k("objets_outils", "jardin", "eau", "fleurs"),
            answers: {
                5: "C'est pour donner à boire aux fleurs.",
                6: "C'est le récipient avec un bec pour arroser les plantes.",
                7: "C'est un récipient portable pour l'arrosage manuel.",
                8: "C'est un récipient muni d'un bec verseur et d'une anse, servant à arroser les plantes."
            },
            activity: { type: "mini-defi", prompt: "Penche-toi comme si tu versais de l'eau avec un arrosoir." }
        },
        {
            name: "pelle",
            gender: "F",
            keywords: k("objets_outils", "jardin", "terre", "creuser"),
            answers: {
                5: "C'est pour creuser des trous dans la terre ou le sable.",
                6: "C'est un outil avec un manche et un bout large pour ramasser la terre.",
                7: "C'est un outil de terrassement pour soulever des matériaux.",
                8: "C'est un outil à main composé d'une plaque incurvée et d'un manche, pour déplacer des matériaux meubles."
            },
            activity: { type: "mini-defi", prompt: "Fais le geste de creuser un trou et de jeter la terre." }
        },
        {
            name: "râteau",
            gender: "M",
            keywords: k("objets_outils", "jardin", "feuilles", "gratter"),
            answers: {
                5: "C'est pour ramasser les feuilles mortes.",
                6: "C'est le peigne géant pour gratter la terre du jardin.",
                7: "C'est un outil agricole à dents pour rassembler ou égaliser.",
                8: "C'est un outil muni d'une traverse dentée, pour rassembler des feuilles ou égaliser le sol."
            },
            activity: { type: "mini-defi", prompt: "Fais semblant de ratisser les feuilles dans le jardin." }
        },
        {
            name: "brouette",
            gender: "F",
            keywords: k("objets_outils", "jardin", "transport", "roue"),
            answers: {
                5: "C'est la petite voiture à une roue pour porter la terre.",
                6: "C'est pour transporter des choses lourdes dans le jardin.",
                7: "C'est un petit véhicule à une roue poussé à bras.",
                8: "C'est un véhicule à une roue et deux brancards, servant au transport de petites charges."
            },
            activity: { type: "mini-defi", prompt: "Marche comme si tu poussais une brouette très lourde." }
        },
        {
            name: "tuyau d'arrosage",
            gender: "M",
            keywords: k("objets_outils", "jardin", "eau", "long"),
            answers: {
                5: "C'est le serpent vert qui crache de l'eau.",
                6: "C'est un long tube souple pour amener l'eau loin.",
                7: "C'est un tube flexible pour transporter l'eau.",
                8: "C'est une conduite souple utilisée pour distribuer l'eau dans le jardin."
            },
            activity: { type: "observation", prompt: "Regarde l'eau sortir du tuyau : elle fait un arc-en-ciel parfois ?" }
        },
        {
            name: "ampoule",
            gender: "F",
            keywords: k("objets_outils", "lumiere", "maison", "electricite"),
            answers: {
                5: "C'est la petite boule en verre qui fait de la lumière.",
                6: "C'est ce qu'on change quand la lampe ne marche plus.",
                7: "C'est une source de lumière artificielle électrique.",
                8: "C'est un dispositif d'éclairage électrique constitué d'une enveloppe transparente ou translucide."
            },
            activity: { type: "observation", prompt: "Regarde l'ampoule allumée (pas trop longtemps !) puis ferme les yeux : tu la vois encore ?" }
        },
        {
            name: "vis",
            gender: "F",
            keywords: k("objets_outils", "bricolage", "fixer", "metal"),
            answers: {
                5: "C'est le petit clou qui tourne.",
                6: "C'est une tige en métal avec un pas de vis qui tourne.",
                7: "C'est une pièce mécanique de fixation par rotation.",
                8: "C'est une tige filetée avec une tête, utilisée pour l'assemblage démontable de pièces."
            },
            activity: { type: "observation", prompt: "Regarde les spirales sur une vis." }
        },
        {
            name: "clou",
            gender: "M",
            keywords: k("objets_outils", "bricolage", "fixer", "pointu"),
            answers: {
                5: "C'est la pointe en fer qu'on tape avec le marteau.",
                6: "C'est une tige en métal pointue pour accrocher des choses.",
                7: "C'est une tige métallique pour l'assemblage permanent.",
                8: "C'est une tige métallique pointue à une extrémité et munie d'une tête, enfoncée par percussion."
            },
            activity: { type: "mini-defi", prompt: "Essaie de faire tenir un clou debout sur sa tête (c'est dur !)." }
        },
        {
            name: "ficelle",
            gender: "F",
            keywords: k("objets_outils", "attacher", "noeud", "fin"),
            answers: {
                5: "C'est le petit fil solide pour attacher les paquets.",
                6: "C'est une corde fine pour lier des choses.",
                7: "C'est un assemblage de fils tordus ensemble.",
                8: "C'est une cordelette fine constituée de plusieurs brins, utilisée pour lier ou emballer."
            },
            activity: { type: "mini-defi", prompt: "Essaie de faire un nud avec un bout de ficelle." }
        },
        {
            name: "cadenas",
            gender: "M",
            keywords: k("objets_outils", "fermer", "cle", "metal"),
            answers: {
                5: "C'est le verrou qu'on ouvre avec une petite clé.",
                6: "C'est un objet lourd pour fermer une chaîne ou un casier.",
                7: "C'est une serrure portative.",
                8: "C'est un dispositif de fermeture amovible, actionné par une clé ou une combinaison."
            },
            activity: { type: "mini-defi", prompt: "Fais semblant d'ouvrir un cadenas avec une toute petite clé." }
        },
    ],

    // --- 10. SECURITE ---
    objets_securite: [
        {
            name: "casque vélo",
            gender: "M",
            keywords: k("objets_securite", "tete", "velo", "protection"),
            answers: {
                5: "C'est le chapeau dur pour faire du vélo.",
                6: "C'est pour protéger la tête quand on tombe de vélo.",
                7: "C'est une protection crânienne pour les cyclistes.",
                8: "C'est un équipement de protection individuelle pour la tête, obligatoire pour les enfants à vélo."
            },
            activity: { type: "mini-defi", prompt: "Tape doucement sur ton casque (pas sur ta tête !) pour entendre le bruit." }
        },
        {
            name: "ceinture de sécurité",
            gender: "F",
            keywords: k("objets_securite", "voiture", "attacher", "protection"),
            answers: {
                5: "C'est ce qu'on attache en voiture pour être en sécurité.",
                6: "C'est la sangle qui te retient sur le siège de la voiture.",
                7: "C'est un dispositif de retenue pour les passagers d'un véhicule.",
                8: "C'est un dispositif de sécurité limitant les mouvements des occupants d'un véhicule en cas de choc."
            },
            activity: { type: "mini-defi", prompt: "Fais le geste de mettre ta ceinture : clic !" }
        },
        {
            name: "siège auto",
            gender: "M",
            keywords: k("objets_securite", "voiture", "bebe", "assis"),
            answers: {
                5: "C'est le fauteuil spécial pour les enfants dans la voiture.",
                6: "C'est un siège rehaussé pour être bien attaché en voiture.",
                7: "C'est un dispositif de retenue pour enfant en voiture.",
                8: "C'est un siège homologué adapté à la morphologie de l'enfant pour sa sécurité en véhicule."
            },
            activity: { type: "discussion", prompt: "Est-ce que tu es bien installé dans ton siège auto ?" }
        },
        {
            name: "passage piéton",
            gender: "M",
            keywords: k("objets_securite", "rue", "marcher", "traverser"),
            answers: {
                5: "C'est les traits blancs par terre pour traverser la rue.",
                6: "C'est l'endroit où les voitures s'arrêtent pour nous laisser passer.",
                7: "C'est un marquage au sol pour la traversée des piétons.",
                8: "C'est une zone de chaussée réservée à la traversée des piétons, marquée par des bandes blanches."
            },
            activity: { type: "mini-defi", prompt: "Marche uniquement sur les bandes blanches (imaginaires)." }
        },
        {
            name: "feu rouge",
            gender: "M",
            keywords: k("objets_securite", "rue", "couleur", "arreter"),
            answers: {
                5: "C'est le bonhomme rouge qui dit stop.",
                6: "C'est la lumière rouge qui dit aux voitures de s'arrêter.",
                7: "C'est un signal lumineux de circulation.",
                8: "C'est un dispositif de signalisation lumineuse régulant la circulation routière."
            },
            activity: { type: "mini-defi", prompt: "Joue à 1, 2, 3 Soleil (Rouge = stop / Vert = marche)." }
        },
        {
            name: "gilet jaune",
            gender: "M",
            keywords: k("objets_securite", "visible", "vêtement", "nuit"),
            answers: {
                5: "C'est le gilet fluo pour qu'on te voie bien.",
                6: "C'est un gilet brillant pour être vu la nuit ou sur la route.",
                7: "C'est un gilet de haute visibilité.",
                8: "C'est un vêtement à haute visibilité, fluorescent et rétro-réfléchissant."
            },
            activity: { type: "discussion", prompt: "Pourquoi met-on un gilet jaune quand le vélo est en panne ?" }
        },
        {
            name: "barrière de sécurité",
            gender: "F",
            keywords: k("objets_securite", "bloquer", "danger", "enfant"),
            answers: {
                5: "C'est pour ne pas tomber dans l'escalier.",
                6: "C'est une petite porte pour empêcher les bébés de passer.",
                7: "C'est une barrière de protection domestique.",
                8: "C'est un dispositif amovible empêchant l'accès à une zone dangereuse (escalier, cuisine)."
            },
            activity: { type: "discussion", prompt: "Montre-moi où il y a des barrières chez toi ou à l'école." }
        },
        {
            name: "détecteur de fumée",
            gender: "M",
            keywords: k("objets_securite", "feu", "plafond", "bruit"),
            answers: {
                5: "C'est le boîtier au plafond qui bip s'il y a du feu.",
                6: "C'est un appareil qui sonne très fort quand il y a de la fumée.",
                7: "C'est une alarme incendie domestique.",
                8: "C'est un détecteur avertisseur autonome de fumée (DAAF)."
            },
            activity: { type: "observation", prompt: "Lève la tête et cherche le détecteur de fumée au plafond." }
        },
        {
            name: "prises électriques (cache-prise)",
            gender: "F",
            keywords: k("objets_securite", "electricite", "danger", "mur"),
            answers: {
                5: "C'est le petit bouchon pour ne pas mettre les doigts dans la prise.",
                6: "C'est une protection en plastique sur les prises de courant.",
                7: "C'est un obturateur de sécurité pour prise électrique.",
                8: "C'est un dispositif de sécurité empêchant l'introduction d'objets dans les alvéoles d'une prise."
            },
            activity: { type: "discussion", prompt: "Discussion : à quoi servent les cache-trous de sécurité ?" }
        },
        {
            name: "bouée",
            gender: "F",
            keywords: k("objets_securite", "eau", "nager", "flotter"),
            answers: {
                5: "C'est le rond gonflé pour flotter dans l'eau.",
                6: "C'est pour t'aider à nager sans couler.",
                7: "C'est un dispositif de flottaison individuel.",
                8: "C'est un objet flottant aidant au maintien à la surface de l'eau."
            },
            activity: { type: "mini-defi", prompt: "Fais semblant d'enfiler une grosse bouée autour de ton ventre." }
        },
        {
            name: "pharmacie (trousse de secours)",
            gender: "F",
            keywords: k("objets_securite", "soins", "blessure", "pansement"),
            answers: {
                5: "C'est la boîte avec les pansements et les médicaments.",
                6: "C'est la trousse pour soigner les bobos.",
                7: "C'est un kit de premiers secours.",
                8: "C'est un contenant regroupant le matériel nécessaire aux premiers soins."
            },
            activity: { type: "discussion", prompt: "Qu'est-ce qu'on met sur un bobo pour qu'il guérisse ?" }
        },
        {
            name: "crème solaire",
            gender: "F",
            keywords: k("objets_securite", "soleil", "peau", "etê"),
            answers: {
                5: "C'est la crème qui sent bon pour ne pas être tout rouge.",
                6: "C'est pour protéger la peau des brûlures du soleil.",
                7: "C'est une protection cutanée contre les UV.",
                8: "C'est un produit cosmétique protégeant la peau des effets nocifs du rayonnement solaire."
            },
            activity: { type: "mini-defi", prompt: "Fais semblant de t'étaler de la crème partout sur le visage." }
        },
        {
            name: "brassards",
            gender: "M",
            keywords: k("objets_securite", "piscine", "bras", "flotter"),
            answers: {
                5: "C'est les ballons aux bras pour nager.",
                6: "C'est des bouées qu'on met aux bras.",
                7: "C'est des aides à la flottaison pour les bras.",
                8: "C'est des dispositifs gonflables portés aux bras pour l'apprentissage de la natation."
            },
            activity: { type: "mini-defi", prompt: "Gonfle tes joues comme si tu gonflais tes brassards." }
        },
        {
            name: "extincteur",
            gender: "M",
            keywords: k("objets_securite", "feu", "rouge", "pompier"),
            answers: {
                5: "C'est la bouteille rouge pour éteindre le feu.",
                6: "C'est un appareil pour arrêter les incendies.",
                7: "C'est un appareil de lutte contre l'incendie.",
                8: "C'est un appareil contenant un agent extincteur pouvant être projeté sur un feu."
            },
            activity: { type: "mini-defi", prompt: "Fais le bruit de l'extincteur : 'Pshhhhhhh !'" }
        },
        {
            name: "rampe d'escalier",
            gender: "F",
            keywords: k("objets_securite", "main", "monter", "tenir"),
            answers: {
                5: "C'est la barre pour se tenir dans l'escalier.",
                6: "C'est ce qu'on tient pour ne pas tomber dans les marches.",
                7: "C'est une main courante pour sécuriser l'escalier.",
                8: "C'est un garde-corps ou une barre d'appui longeant un escalier."
            },
            activity: { type: "mini-defi", prompt: "Tiens-toi bien à la rampe imaginaire en descendant." }
        },
        {
            name: "étiquette (vêtement)",
            gender: "F",
            keywords: k("objets_securite", "nom", "perdu", "ecole"),
            answers: {
                5: "C'est le petit papier avec ton nom dans ton manteau.",
                6: "C'est pour savoir à qui est le vêtement si on le perd.",
                7: "C'est une étiquette nominative.",
                8: "C'est un marquage permettant l'identification du propriétaire d'un vêtement."
            },
            activity: { type: "observation", prompt: "Cherche l'étiquette dans ton col." }
        },
        {
            name: "ciseaux à bouts ronds",
            gender: "M",
            keywords: k("objets_securite", "ecole", "couper", "bricolage"),
            answers: {
                5: "C'est les ciseaux qui ne piquent pas.",
                6: "C'est des ciseaux spéciaux pour les enfants.",
                7: "C'est des ciseaux de sécurité à bouts arrondis.",
                8: "C'est un outil de découpe adapté aux enfants, sans pointes vulnérantes."
            },
            activity: { type: "mini-defi", prompt: "Fais le geste de couper du papier." }
        },
        {
            name: "réflecteur (vélo)",
            gender: "M",
            keywords: k("objets_securite", "lumiere", "velo", "nuit"),
            answers: {
                5: "C'est le plastique orange qui brille sur les roues.",
                6: "C'est pour que les voitures voient le vélo la nuit.",
                7: "C'est un catadioptre pour vélo.",
                8: "C'est un dispositif rétro-réfléchissant signalant la présence du vélo dans la lumière des phares."
            },
            activity: { type: "observation", prompt: "Cherche les réflecteurs sur ta draisienne ou ton vélo." }
        },
        {
            name: "lunettes de piscine",
            gender: "F",
            keywords: k("objets_securite", "yeux", "eau", "voir"),
            answers: {
                5: "C'est pour ouvrir les yeux sous l'eau sans avoir mal.",
                6: "C'est pour voir les poissons ou le fond de la piscine.",
                7: "C'est une protection étanche pour les yeux.",
                8: "C'est un équipement de natation protégeant les yeux de l'eau et du chlore."
            },
            activity: { type: "mini-defi", prompt: "Mets tes mains en rond autour de tes yeux comme des lunettes." }
        },
        {
            name: "antivol",
            gender: "M",
            keywords: k("objets_securite", "velo", "fermer", "proteger"),
            answers: {
                5: "C'est pour attacher le vélo pour pas qu'on le vole.",
                6: "C'est une grosse chaîne pour protéger ton vélo.",
                7: "C'est un dispositif de protection contre le vol.",
                8: "C'est un système de verrouillage reliant le vélo à un point fixe."
            },
            activity: { type: "mini-defi", prompt: "Fais semblant de tourner la clé dans l'antivol." }
        },
    ],
};
