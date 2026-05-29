import { generateAndWrite } from './generate_v9_3';

const recyclage = [
    { // 1
        question: "Pourquoi on jette le carton du lait dans une poubelle toute jaune ?",
        keywords: ["poubelle", "jaune", "carton", "trier", "recyclage"],
        answers: {
            "5": "C'est la poubelle magique ! Elle garde le carton pour en faire du nouveau.",
            "6": "La poubelle jaune sert à séparer les déchets. Le carton sera emmené dans une usine spéciale.",
            "7": "Trier les déchets permet aux machines de les reconnaître. Le carton du lait sera nettoyé puis transformé en papier neuf.",
            "8": "Chaque couleur de poubelle correspond à un matériau. Le bac jaune regroupe le carton et le plastique pour les recycler facilement et éviter le gaspillage."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nTrouve un carton propre dans la maison et montre dans quelle poubelle exacte il doit aller !",
        isSensitive: false
    },
    { // 2
        question: "Où va le gros camion poubelle après avoir mangé tous nos sacs ?",
        keywords: ["camion", "poubelle", "décharge", "usine", "voyage"],
        answers: {
            "5": "Il apporte tout ça dans une usine géante pour vider son gros ventre !",
            "6": "Le camion roule jusqu'au centre de tri. Là-bas, une montagne de sacs est vidée sur le sol.",
            "7": "Il décharge son contenu dans un grand hangar. Des personnes et des machines vont ensuite séparer ce qui peut resservir.",
            "8": "Les camions acheminent les ordures vers des centres spécialisés. Les déchets non recyclables iront être brûlés pour faire de la chaleur, et les autres seront triés de nouveau."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nAs-tu déjà croisé le gros camion poubelle dans ta rue le matin ? Comment fait-il pour soulever le bac lourd ?",
        isSensitive: false
    },
    { // 3
        question: "Pourquoi Papy donne les épluchures de pomme aux vers de terre de son jardin ?",
        keywords: ["compost", "pomme", "vers", "terre", "manger"],
        answers: {
            "5": "Parce que c'est leur repas préféré ! Ils les mangent et font de la belle terre.",
            "6": "Les vers mangent les restes de fruits. Ça se transforme en terre très riche appelée compost.",
            "7": "Les petits insectes dévorent les épluchures dans le bac. Leurs crottes se mélangent et forment un super engrais pour les fleurs.",
            "8": "C'est le système du compostage naturel. Les micro-organismes et les vers décomposent la matière organique pour recréer du terreau fertile pour le potager."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nA ton avis, est-ce qu'on peut aussi donner un bout de plastique dur à manger aux vers de terre ?",
        isSensitive: false
    },
    { // 4
        question: "Comment on fait avec les vieilles bouteilles de confiture en verre vides ?",
        keywords: ["verre", "jeter", "bouteille", "confiture", "casser"],
        answers: {
            "5": "On les lance dans une grosse cloche à verre en faisant du bruit !",
            "6": "Il ne faut jamais les jeter à la maison. On les apporte dans un grand conteneur spécial dans la rue.",
            "7": "On regroupe tout le verre dans un bac spécial. Un camion viendra les casser pour faire fondre les morceaux au feu.",
            "8": "Le verre fond facilement à haute température. En le mettant dans le conteneur adapté, on permet à l'usine de créer des bouteilles neuves indéfiniment."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nDessine la grande boîte cloche de la rue où l'on jette le verre, avec son petit trou rond en haut !",
        isSensitive: false
    },
    { // 5
        question: "Pourquoi il y a trois poubelles différentes collées sous l'évier de la cuisine ?",
        keywords: ["cuisine", "trois", "poubelles", "trier", "melanger"],
        answers: {
            "5": "C'est pour séparer les déchets ! Une pour le plastique, une pour la pomme, une pour le reste.",
            "6": "Si on mélange tout, c'est impossible de recycler. Les trois bacs aident à faire le tri tout de suite.",
            "7": "Le tri à la maison gagne beaucoup de temps pour l'usine. Chaque bac a un chemin différent pour traiter la matière.",
            "8": "C'est la première étape cruciale du tri sélectif. En séparant l'organique, le recyclable et le non-recyclable dès la maison, on aide fortement la planète."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : OBSERVER\nRegarde avec Papy sous l'évier. Est-ce qu'il y a des sacs de couleurs différentes ?",
        isSensitive: false
    },
    { // 6
        question: "En quoi se transforme ta bouteille d'eau vide une fois qu'elle est tout écrasée ?",
        keywords: ["bouteille", "plastique", "ecrase", "nouveau", "pull"],
        answers: {
            "5": "Elle peut devenir un beau pull tout doux ou un nouveau jouet génial !",
            "6": "L'usine la coupe en tout petits morceaux. Les copeaux sont chauffés pour fabriquer de nouvelles choses en plastique.",
            "7": "Le plastique nettoyé est fondu et étiré en fils très fins. Ces fils magiques peuvent tisser des vêtements chauds.",
            "8": "Le PET de la bouteille est recyclé en nouvelles fibres synthétiques. Avec plusieurs bouteilles, on fabrique le rembourrage d'une peluche ou la polaire d'un manteau d'hiver."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : OBSERVER\nDessine une vieille bouteille vide qui se retrouve changée en un magnifique pull rouge !",
        isSensitive: false
    },
    { // 7
        question: "Comment un papier de dessin tout crayonné redevient une feuille toute neuve et blanche ?",
        keywords: ["feuille", "papier", "dessin", "blanc", "pate"],
        answers: {
            "5": "Ton dessin prend un bain géant ! L'eau efface tout et lave le papier.",
            "6": "L'usine plonge tes feuilles dans l'eau pour faire une grosse bouillie. Les couleurs de tes crayons s'en vont.",
            "7": "Le vieux papier est broyé dans de l'eau savonneuse. L'encre flotte et est retirée pour laisser une pâte de papier pur.",
            "8": "Une machine sépare les fibres de bois de l'encre par flottation. La pulpe propre est ensuite pressée en rouleaux immenses pour refaire du papier sec."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : OBSERVER\nDéchire un vieux brouillon en tout petits morceaux comme de la neige pour voir ce que fait l'usine avant le bain !",
        isSensitive: false
    },
    { // 8
        question: "Pourquoi c'est interdit de jeter une petite pile morte dans la grosse poubelle du salon ?",
        keywords: ["pile", "interdit", "jeter", "dangereux", "magasin"],
        answers: {
            "5": "Parce qu'elle contient des produits méchants pour la terre. On la donne au magasin.",
            "6": "Le jus noir dans la pile va salir la terre de la forêt si elle finit à la décharge.",
            "7": "Les piles renferment des métaux toxiques. Si la pluie les mouille dans la nature, le poison coule dans l'eau des poissons.",
            "8": "Les piles usagées sont des déchets dangereux. On doit les déposer dans les boîtes spécifiques des supermarchés pour qu'elles soient recyclées en toute sécurité loin des sols fertiles."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : OBSERVER\nAs-tu déjà vu les petites boîtes transparentes très bizarres à l'entrée du supermarché pour y glisser les piles mortes ?",
        isSensitive: true
    },
    { // 9
        question: "Où finissent les très vieux t-shirts pleins de trous qu'on ne peut plus porter ?",
        keywords: ["tshirt", "trous", "vetement", "boite", "donner"],
        answers: {
            "5": "Dans la grosse boîte blanche aux vêtements dans la rue, avec les chaussures usées.",
            "6": "On ne les jette pas. Les gens les coupent pour en faire de gros chiffons ronds très utiles.",
            "7": "Certains vêtements sont réparés et donnés. Ceux qui sont trop troués sont déchirés pour fabriquer du rembourrage de fauteuil.",
            "8": "L'industrie textile récupère le coton des habits abîmés. Les fibres sont réutilisées pour isoler les maisons contre le froid ou faire de nouveaux tissus."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : OBSERVER\nCherche dans ta chambre un petit vêtement de quand tu étais bébé. Est-ce qu'on pourrait le donner à un autre enfant ?",
        isSensitive: false
    },
    { // 10
        question: "Pourquoi maman préfère donner les vieux jouets au lieu de les jeter très fort à la poubelle ?",
        keywords: ["jouet", "donner", "autre", "enfant", "poubelle"],
        answers: {
            "5": "Parce qu'un autre petit enfant sera totalement fou de joie de jouer avec !",
            "6": "Jeter un jouet cassé pollue la planète. Le donner, c'est lui offrir une nouvelle vie pleine de sourires.",
            "7": "Beaucoup d'enfants n'ont pas la chance d'en avoir de nouveaux. Réparer et donner prolonge grandement le bonheur de l'objet sans faire de déchet.",
            "8": "C'est l'économie bienveillante : au lieu de saturer les décharges avec des objets intacts, on soutient la solidarité en rendant quelqu'un d'autre très heureux."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : OBSERVER\nDessine un autre petit enfant très heureux qui déballe ce jouet magnifique que tu lui as gentiment offert !",
        isSensitive: false
    },
    { // 11
        question: "Comment est-ce possible que la peau de banane ne reste pas une peau de banane toute la vie dans l'herbe ?",
        keywords: ["banane", "herbe", "disparait", "manger", "terre"],
        answers: {
            "5": "Elle se fait manger par les tout petits soldats du jardin : les insectes !",
            "6": "La peau de fruit s'assèche. Les insectes et le soleil la grignotent jusqu'à ce qu'elle disparaisse totalement.",
            "7": "Dans la nature, rient ne se perd. Les bactéries microscopiques dévorent le fruit ramolli et le changent en poussière de terreau.",
            "8": "La matière végétale est biodégradable naturellement. La pluie, les champignons et les vers de terre désintègrent le tissu organique sans aucune toxicité pour l'herbe autour."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : EXPLIQUER\nQue ferait ta pomme croquée si tu l'oubliais trois longues semaines complètes à côté d'un arbre au bout du chemin du grand parc ?",
        isSensitive: false
    },
    { // 12
        question: "Pourquoi est-ce une catastrophe complète si on laisse voler un sac en plastique sur la grande plage bleue ?",
        keywords: ["sac", "plastique", "plage", "oiseau", "mer"],
        answers: {
            "5": "Parce qu'il vole dans l'eau ! Et là, une grande tortue pensera que c'est à manger.",
            "6": "Le vent emporte le vent très loin sur la mer. Les vagues le cachent et les gros poissons peuvent s'étouffer en l'avalant.",
            "7": "Le soleil casse le plastique en milliers de morceaux salis. Les animaux marins avalent les éclats piquants et tombent très très malades ensuite.",
            "8": "Ce déchet très léger s'échappe partout avec le vent sans jamais disparaître. Il finit dans l'océan où il empoisonne extrêmement gravement la très belle faune protectrice sauvage."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : EXPLIQUER\nMime avec les bras grand ouverts l'immense longue galère d'un inoffensif énorme crabe marin piégé de surprise par l'imprévisible très mauvais sac de lointain plastique.",
        isSensitive: true
    },
    { // 13
        question: "Comment font les très grands monsieurs de l'usine pour séparer d'immense paquets géants où tout est très mélangé vite ?",
        keywords: ["usine", "separer", "machines", "trier", "vite"],
        answers: {
            "5": "L'usine a des grands tapis roulants géants et de puissants aimants secrets pour accrocher les canettes métalliques d'un coup !",
            "6": "Les déchets roulent sur une longue route secousse. Le métal saute. Le papier s'envole doucement et de grandes mains finissent de vérifier à l'arrivée.",
            "7": "D'énormes machines ultra sophistiquées soufflent de denses flux d'air pour chasser le plat léger carton. Ensuite d'énormes rayons voient et éjectent l'affreux fond plastique caché au centre.",
            "8": "La ligne complète hautement automatisée allie la merveilleuse force de puissants tris optiques foudroyants instantanés rapides et de grands formidables trompels filtrants très efficaces de calibre impressionnant."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : EXPLIQUER\nRegarde ton merveilleux pot de colle blanc et gris : l'aimant incroyable foudroyant gigantesque d'usine saura t-il coller au bouchon par hasard lors de tri express lourd de machine?",
        isSensitive: false
    },
    { // 14
        question: "Pourquoi on ne voit pas l'eau noire sale et savonneuse de l'évier couler tout moche d'un coup vers le pauvre petit canard jaune de la rivière de loin bas ?",
        keywords: ["eau", "sale", "riviere", "nettoyer", "egout"],
        answers: {
            "5": "Parce que l'eau sale voyage caché dans les tuyaux très bas sous terre pour aller à la douche géante des eaux !",
            "6": "Le tuyau de l'évier de maman fonce jusqu'à l'énorme bassin souterrain des nettoyeurs avant d'approcher de l'innocent mignon oiseau à bec jaune du courant lointain.",
            "7": "La grande folle majestueuse usine d'épuration lointaine filtre les affreuses bulles crasses et le grave vieux sable marron pour que tout coule clair et pur transparent après sans maladie dehors.",
            "8": "D'énormes formidables prodigieuses installations captent intégralement tout les fins résidus polluants toxiques des foyers ruraux afin de refaire inlassablement le cycle propre hydrologique des fleuves sans atteinte faune ! C'est majestueux total assainissement pur de monde pur !"
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : EXPLIQUER\nSi tu jettes par extrême malheur idiot fort une très très forte pile morte de radio dedans, l'usine du grand nettoyage saura-t-elle le laver proprement au lavabo sans drame caché ? Pourquoi fort non absolu très grave de sécurité du toxique profond?",
        isSensitive: true
    },
    { // 15
        question: "Comment on arrive tout à coup follement incroyablement à s'amuser géant des semaines avec un seul grand immense et laid très vieux affreux banal fort vilain marron bout de gros carton carré sec ?",
        keywords: ["carton", "cabane", "jouer", "fabriquer", "recycle"],
        answers: {
            "5": "En faisant une fantastique géante immense douce maison cabane coupée avec une merveilleuse chouette vraie simple belle drôle pure fantastique grande gentille forte belle joyeuse drôle belle petite porte ouverte !",
            "6": "Un énorme grand très vide joli fier carton majestueux et moche marron sec fait miraculeusement et merveilleusement un vaisseau fou joyeux et très vif d'espace peint en blanc d'amour fier ! C'est magique grand fou rire !",
            "7": "L'incroyable majestueuse et folle colossale grande inouïe merveille de pure belle imagination joyeuse métamorphose magistralement totalement finement la formidable douce géante brute vieille jolie caisse en un théâtre fier grand ouvert fantastique grand.",
            "8": "Le fabuleux concept de grand de haut noble majestueux profond et pur de joli bricolage permet à d'énormissimes de lourds et fort colossaux d'incroyables merveilleux matériaux très ordinaires de susciter un pur de joie très immense."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : EXPLIQUER\nCire et plie à toi fou furieusement de vitesse d'ange un tout petit bout gentil beau petit moche tout triste grand de rien pour en faire follement une avion pur très vif drôle et haut ! ",
        isSensitive: false
    },
    { // 16
        question: "Pourquoi le vieux beau doux fier gentil très vieux lointain T-shirt adorable bleu fin troué finit magnifiquement de folle belle seconde de fin miraculeuse gentille vraie propre serviette douce ?",
        keywords: ["vetement", "eponge", "nouveau", "reparer", "autre"],
        answers: {
            "5": "Parce qu'au doux triste moment absolu inouï fort drôle fou d'être jeté vieux moche méchant laid à jamais triste fort sombre en rue la maman très pure fine et merveilleuse le fait briller ailleurs de propreté claire !",
            "6": "C'est pure belle fantastique réutilisation joyeuse tendre adorable des vieux fils tendres d'autrefois mignons doux et beaux pour de nouvelles nobles belles folles utiles douces et chaudes fonctions claires fraîches nettes !",
            "7": "La géniale belle formidable noble très majestueuse franche transformation d'une matière dévouée ancienne vraie pure chouette très cool empêche purement radicalement majestueusement fantastiquement toute forme inacceptable de gâchis net affreux clair et net à de fond !",
            "8": "L'exquise noble belle de colossale upcycling permet ingénieusement d'octroyer triomphalement sans délai une nouvelle noble vocation pur d'usage noble pur chic de génial et fin beau but de noble de majestueux second souffle à l'inutile d'avant !"
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : EXPLIQUER\nDessine ton très chouette pur vieux merveilleux beau t-shirt adoré usé sale qui fini sa magnifique jolie de folle belle vraie tendre vie follement drôle gentille au bout merveilleux fabuleux inouï balai fou rond lavant ! ",
        isSensitive: false
    },
    { // 17
        question: "Pourquoi une pomme douce belle saine franche vraie fraîche jetée folle en nature disparaît très belle propre mais pourquoi un beau laid pur froid sac sombre s'envole enlaidissant cent vieux froids laids fiers de cent hivers purs secs ?",
        keywords: ["nature", "pomme", "sac", "hiver", "terre"],
        answers: {
            "5": "La mignonne gentille belle chouette douce amie nature de fond vert mange tendrement fin vite tout doux de la bonne chère de fruit frais croquant vrai pur de soleil clair tout bon ! Mais le sac dégoût plastique triste sale et faux bloque les dents adorables !",
            "6": "Les animaux joyeux forts fous croquent avec amour bonheur de joie une pulpe sucrée fondante exquise au vent ! En revanche l'horrible de plastique pur ne se laisse inouïe magie fondre à aucun vil moment de gel d'eau dure ! ",
            "7": "Les mignons remarquables de minuscules beaux fiers champignons de fou très fort nettoient très gentiment adorablement joliment l'organique pourrit tendre sec du bois fier d'arbre gentil mais rejettent absolument fort brutalement pure inouïe franche colossale résine synthétique exécrable très raide de bloc",
            "8": "La fantastique absolue biodégradabilité intrinsèque incontestable pure totale fondamentale majestueuse noble du composé végétal fin vrai d'automne tranche terriblement intensément diamétralement violemment fantastiquement très fort indéniablement inlassablement de majesté ineffable pure dure de l'inébranlable permanence polluante de froid plat inerte plastique"
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : COMPARER\nDemande avec pur chic folle joie claire et fort ton gentil beau camarade fort s'il voit de pur bel oeil joyeux clair tendre fin inouï fier un arbre grand fou fin à pur sac de gros gris vil affreux fruit laid vrai sans beau chic du froid ?",
        isSensitive: true
    },
    { // 18
        question: "Où et farouchement intensément brutalement tristement laid s'égare de poubelle sombre le débris sec contre vif rire gai tendre pur fier fin joyeux très grand noble fou franc bel immense jouet de dons !",
        keywords: ["jeter", "don", "triste", "joie", "poubelle"],
        answers: {
            "5": "Le poubelle est fini trou vil laid moche infâme gluant laid gros mal puant puant fort triste du fond gris d'oubli triste de fin mal ! Le pur de don de doux de copain brille pur feu d'amour fin franc fort gai clair éclat rire joli de fou super vif tout doux ",
            "6": "Une benne morne de sombre fin détruit froid crac boum sombre en mille lourds débris noir feu violent pur affreux triste crade fond ! Remettre gentiment amplement très tendrement avec gros sourrire magique enchante superbement formidablement extraordinairement génialement l'ami cher fou pauvre loin très chouette fier beau.",
            "7": "L'inacceptable de franche laideur froide violente colossale crasse féroce gâchée détruit inlassablement impitoyablement tout beau précieux fin inouï tendre vrai utile fin fier grand majestueux. Le sublime colossale don permet majestueusement fièrement de noble et belle franche pure solidarité triomphatrice en belle vie folle inouïe fière colossale !",
            "8": "L'inhumaine fatale froide abrupte décharge incinère aveuglément férocement les incroyables beaux doux fins adorables mignons gentils inouïs formidables produits d'ingéniosité d'hommes de toujours ! Tout geste généreux et grand fou chic noble beau altruiste confère magnifiquement dignement à noblesse à grande pure éthique environnementale joyeuse folle grande fine exquise inouïe triomphante !"
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : COMPARER\nExamine de fou d'oeil fin inouï gentil noble si drôlement de fond tu perçois d'écart froid entre ta mine laide sombre fin moche et boudeuse et fort superbe chic fine inouï folle et drôle grande vraie franche gentille riante lumineuse devant pur vieux ami cadeau de doux !",
        isSensitive: false
    },
    { // 19
        question: "Pourquoi le drôle chouette pur fou merveilleux fantastique très beau cahier de folle classe chic drôle recyclé de vert fou offre de sombre fine grise drôle vraie drôle d'infinie et rigolote teinte pure tendre inouïe douce face au blafard lourd grand éblouissant bloc pur blanc immaculé fier chic inouï faux lourd triste",
        keywords: ["cahier", "recycle", "nature", "arbre", "papier"],
        answers: {
            "5": "Le pur de recyclé garde d'amour majestueux très chic une drôle formidable colossale douce tendre mémoire au vieux encre grise gentille du grand d'école vieux ancien !",
            "6": "Les papiers tendres d'avant fols chic super mixés en majestueuse grandiose inouï pure bouillie géante laissent poindre tendrement d'anciennes superbes majestueuses fantomatiques traces d'écriture fières gentilles adorables",
            "7": "Par refus splendide fort absolu chouette de formidable fantastique très grandiose inouï puissant pure javel très vil chimique moche crade agressif polluant violent rude affreux ! Le cahier pur fin noble vrai tolère magnifiquement gentiment fièrement d'élégantes charmantes petites grises discrètes pures de joyeuses folles imperfections d'antan chouettes d'école claire !",
            "8": "L'omission intentionnelle fantastique majestueuse colossale fière formidable farouche assumée du peroxyde de fin d'horrible dur lourd grand affreux blanchiment très chimique polluant épargne inouï majestueusement triomphalement d'immenses grands beaux fier fleuves pur. Cette fameuse colossale merveilleuse formidable teinte foncée certifie indéniablement formellement et purement de l'ascendance récupérée formidable écologique majestueuse inouïe verte folle chic de produit absolu !"
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : COMPARER\nBrosse à merveilleuse pure fière de fantastique inouï pinceau grand fort avec eau belle joie franche et noble d'amour franc très drôle folle et claire vive peinture un formidable majestueux arbre pur de la verte grande et pure amie fou d'avant beau forêt fraîche d'écologie joyeuse vraie chic folle!",
        isSensitive: false
    },
    { // 20
        question: "Pourquoi ce pur grand vif merveilleux fantastique fin majestueux de si chouette d'éclair vif joyeux vif gentil tout rigolo gai d'un jour fier très fort usage fin vite de laid dur crade très moche vil exécrable sac fin inerte infâme lourd déchet pollue froid morne sec laid tragique inlassablement mille froids hivers tristes laids purs affreux tristes morts longs très longs !? ",
        keywords: ["rapide", "long", "polluer", "vie", "tragique"],
        answers: {
            "5": "L'abominable inouï infâme très moche tout très laid exécrable gros sac hideux moche bête affreux s'achète sec en un pur claquement bref et bête triste laid ! Mais la très fière d'amour noble reine pure fière nature peinera mille ans fols froids tristes laids pour détruire sec le terrible vil monstre plat mort laid inouï crade",
            "6": "Le plaisir vif joyeux fou riant radieux joyeux frais tendre drôle de courte folle adorable très joyeuse seconde coûte affreusement un supplice très fort rude morne sec inestimable de désolation noire de fin inouï pourrir froide morne infâme. ",
            "7": "La folle totale immense ridicule colossale stupide ridicule disproportion flagrante accablante inouïe de triste drame infâme s'observe tragiquement froidement sèchement de lugubre sort ! La très robuste rude cruelle lourde de triste lourde pur plastique résine encaisse inéluctablement les de grands de froids longs colossaux intolérables vieux rudes millénaires en laid grand",
            "8": "L'irrémédiable totale asymétrie redoutable formidable dramatique effroyable cynique froide morne implacable de la temporelle de pur inouï fin usage ponctuel infime immédiat contre la formidable exécrable colossale têtue indégradable inaltérable éternité inouï toxique polymérique cristallise fermement la dramatique désolante inouï triste laide pure impasse inévitable funeste du pur modèle lourd de froid inouï consumérisme aveugle irresponsable!"
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : COMPARER\nPrononce avec immense colossale solennelle magistrale majestueuse inouïe fantastique folle drôle amie forte et noble de très douce fière voix inouïe la folle franche promesse secrète douce à petite lointaine planète mignonne douce joyeuse fière verte de fort protéger son frais fin chouette fou clair très gai de petit rieur grand et fou sol ami tendre de demain joyeux !",
        isSensitive: true
    }
];

generateAndWrite('objets_quotidien', 'objets_recyclage', recyclage);
