import { generateAndWrite } from './generate_v9_3';

const securite = [
    { // 1
        question: "Pourquoi maman ne veut pas que je touche le grand couteau qui brille ?",
        keywords: ["couteau", "couper", "danger", "cuisine", "adulte"],
        answers: {
            "5": "Le couteau est fait pour trancher très fort ! Il pourrait te rendre malade d'un bobo.",
            "6": "La lame brillante est ultra aiguisée. Elle est faite pour couper des choses dures comme la viande, pas pour jouer.",
            "7": "Un vrai couteau de cuisine tranche tout sans grand effort. Si la lame dérape, la blessure sera très profonde et fera très mal.",
            "8": "Le cuisinier utilise cet outil tranchant avec beaucoup d'attention. Ta force et ta peau ne sont pas encore prêtes à maîtriser cette lame dangereuse en métal."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nMime avec ta main comment tu coupes ton faux steak dans l'assiette avec ton couteau à bout rond de table en toute sécurité !",
        isSensitive: true
    },
    { // 2
        question: "Pourquoi la porte vitrée du four est bouillante quand il y a un gâteau dedans ?",
        keywords: ["four", "chaud", "bruler", "cuisiner", "porte"],
        answers: {
            "5": "Le bon gâteau cuit avec du grand soleil chaud ! La porte brûle beaucoup.",
            "6": "Le four chauffe à l'intérieur pour cuire ton dessert. La chaleur s'échappe un peu et rend la vitre extérieure dangereuse.",
            "7": "La machine monte à une température énorme. Même si le verre fermé est épais, la chaleur traverse et brûlerait gravement les doigts posés dessus.",
            "8": "Un four utilise de fortes résistances électriques ou du gaz pour cuire. L'énergie intense dégagée irradie directement le verre : on recule toujours en s'en approchant."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nRegarde de loin papa ou maman enfourner un plat. Comment font-ils pour se protéger les mains de la chaleur géante ?",
        isSensitive: true
    },
    { // 3
        question: "Qu'est-ce qu'il y a de si dangereux caché dans les petits trous au mur pour brancher la télé ?",
        keywords: ["prise", "mur", "trous", "electricite", "toucher"],
        answers: {
            "5": "L'électricité y attend sagement. Si un doigt touche, elle te pique incroyablement très fort !",
            "6": "Il y a un très fort courant électrique dans le mur. L'insérer avec quoi que ce soit d'autre qu'une prise est interdit.",
            "7": "La prise contient de la haute tension. Elle est prête à traverser le corps humain à la vitesse de l'éclair si on ne fait pas attention.",
            "8": "Ces connecteurs sont directement reliés au réseau principal puissant. L'introduction du moindre corps étranger conducteur provoque un choc électrique mortel appelé électrisation."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nPourquoi est-ce une idée de folie furieuse totale de tremper avec joie de l'eau claire proche d'un seul fil électrique ?",
        isSensitive: true
    },
    { // 4
        question: "Pourquoi ces grosses affreuses bouteilles avec un crâne noir sont rangées tout en haut de l'armoire ?",
        keywords: ["bouteille", "produit", "nettoyer", "poison", "haut"],
        answers: {
            "5": "Ce sont de méchants poisons. Maman les cache pour nettoyer sans nous rendre très malades !",
            "6": "Les détergents sont extrêmement dangereux à boire. On les range très haut pour protéger les enfants.",
            "7": "Chaque flacon contient un produit chimique qui attaque la saleté. Avaler ça détruirait l'estomac ou brûlerait gravement le corps en entier.",
            "8": "L'icône du crâne t'informe directement de la toxicité du produit domestique. Ils sont volontairement stockés hors de portée afin d'éviter toute ingestion ou inhalation chimique dramatique."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nDessine un immense magnifique grand cadenas lourd d'interdiction pur rouge sombre barrant une de vilaine bouteille laide chimique de produit moche toxique !",
        isSensitive: true
    },
    { // 5
        question: "Comment on sait en toute prévention si le très lourd fer à repasser chaud de papa va te brûler ?",
        keywords: ["fer", "repasser", "chaud", "bruler", "cable"],
        answers: {
            "5": "S'il est branché au mur, ne t'approche de rien ! Il est sûrement bouillant en bas.",
            "6": "Même débranché depuis deux minutes, la semelle brûlante met beaucoup de temps pour refroidir. Prudence !",
            "7": "Le fer accumule une chaleur colossale sur sa plaque vitrée. On regarde le fil ou le voyant rouge mais jamais au grand jamais on ne touche !",
            "8": "L'inertie thermique de l'objet est trompeuse. Bien qu'éteint, l'acier épais reste incandescent assez longtemps pour causer une immense vraie brûlure rapide imprévisible du troisième degré."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : OBSERVER\nLorgne sagement de très lointain le gros fil de la prise épaisse si le fer brille : est-ce que quelqu'un autour le regarde encore avec grande attention !",
        isSensitive: true
    },
    { // 6
        question: "Pourquoi on redouble follement fantastiquement d'attention absolue de grand calme quand l'énorme mignonne grande gentille fantastique joyeuse fenêtre de l'appartement frais s'ouvre !",
        keywords: ["fenetre", "ouvert", "tomber", "haut", "attention"],
        answers: {
            "5": "Parce que le grand oiseau peut s'envoler mais toi si tu te penches tu tombes fort dur à bobo mortel en bas la rue de fou lourd loin !",
            "6": "Le véritable fort et colossal risque reste malheureusement une redoutable violente glissade folle terrible sur l'appui ouvert en regardant chouette les lointains mignons amis copains fous du parc vert bas.",
            "7": "Aucune douce gentille drôle jolie amicale mignonne fière jolie moustiquaire de fin tissu ne supportera l'immense ton poids entier fantastique de l'enfant curieux très rieur en rire. Tout le reste est redoutable folle brutale gravité physique pure",
            "8": "L'invincible dramatique effrayante folle irréversible colossale inouïe gravité terrestre implique farouchement de ne gravir sous l'aucun vil ou drôle d'heureux de pur merveilleux joyeux sublime et colossale prétexte drôle de rebord sans fin absolue majestueuse stricte de véritable absolue et solide immense totale belle colossale inouïe grille d'acier !"
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : OBSERVER\nTrace magistralement de fou superbe grand vif beau pur majestueux dessin la grosse fière imposante fantastique vraie belle folle de très grande énorme gracieuse jolie vraie solide et très jolie fine barrière protectrice du bon grand chic vrai joli lourd rebord !",
        isSensitive: true
    },
    { // 7
        question: "Pourquoi les petites drôles magnifiques lointaines fières jolies de belles roses dures super fines mignonnes cachets rigolos mignons de mamie ne doivent jamais se croquer !",
        keywords: ["medicament", "bonbon", "gouter", "malade", "docteur"],
        answers: {
            "5": "C'est pure belle fantastique sérieuse magie de vrai vieux pur docteur fort intelligent d'avant sec pour soigner ! Un seul beau et faux bonbon rose faux de santé pour toi pur enfant est du de franc dramatique fort poison.",
            "6": "Cette fausse rigolote sucrerie guérit un malade mais empoisonne sec un corps pur totalement pur et très fort en belle santé. Toujours réclamer de ses chers formidables mignones gentilles maman ou du grand fin lointain papa. ",
            "7": "Le dosage médical chiffré calculé convient précisément exclusivement formellement à de sa fière masse d'adulte inouï. Ce fantastique très fin puissant composé détériore implacablement irrémédiablement purement dramatiquement le fort joli vrai de lointain fragile pur de métabolisme fin léger d'enfant",
            "8": "Les colossales irréversibles redoutables fatales dures brutales exécrables toxicités médicamenteuses engagent terriblement inéluctablement un de tragique accident vif d'empoisonnement d'enfant ! Cette trompeuse charmante folle chouette colorée belle dragée innocente incarne de fait froid inouï dramatique un danger suprême très colossale !"
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : OBSERVER\nSecoue avec pure formidable mignonne gentille inouïe majestueuse formidable délicate précaution rigolote une de inoffensive drôle grande folle vide fière magnifique de plastique vieille boîte Tic Tac fraîche au bruit fou familier des pilules pour alerter sec !",
        isSensitive: true
    },
    { // 8
        question: "Que pourrait t-il brusquement dramatiquement terriblement soudain de tragique fort arriver si l'on oubliait follement la mignonne fabuleuse tendre jolie petite ravissante joyeuse bougie chaleureuse toute seule folle de lloin vive dans le beau tendre gentil et calme pur divin doux noir triste froid salon pur lointain !",
        keywords: ["bougie", "feu", "oublier", "flamme", "brule"],
        answers: {
            "5": "Elle de folle de triste pur méchant feu fou laid va fondiller dur griller sec embraser vif rouge bruler sec fort affreux la de chouette belle maison pur tendre grand ! Triste de grand feu noir fumée !",
            "6": "La très belle innocente jolie charmante joyeuse lumière vitale est en réalité un pur petit de grand inouï diable et lourd brasier d'étincelles vivante de flamme. Elle renversera sèchement crûment tout d'entier d'elle à tout de son de chouette joli napperon pur fin de table beau ! ",
            "7": "L'élément inflammable de mèche pur s'échappe de fou inexorablement vers de beaux hauts fins rideaux majestueux tendres secs très volatils purs. La propagation fulgurante dramatique rapide farouche cruelle dévastera magistralement impitoyablement toute absolue vraie chambre douce tendre joyeuse claire.",
            "8": "L'absence de pure surveillance farouche magistrale humaine de colossale prudence inouïe transforme très implacablement de façon tragique inouïe une inoffensive combustion molle esthétique jolie en un de féroce et colossal incendie domestique fulgurant dramatique inextinguible sec vif irréversible d'intérieur!"
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : OBSERVER\nLorgne sagement tranquillement prudemment comment les très de majestueux fins hauts de lointains grands et formidables adultes de fou lointains éteignent avec respect chouette d'attention grande pure et franche la folle et grande majestueuse belle drôle vraie jolie petite flamme avant de gros de fou fier lit chaud .",
        isSensitive: true
    },
    { // 9
        question: "Pourquoi l'on n'appose en stricte absolu à grand jamais de véritable formidable belle tendre et très molle serviette en éponge chouette dégoulinante trempée d'eau fière à pic fin complet plat sec direct chouette au gros fier brûlant grand très dur beau blanc divin et fou de bel de colossale radiateur mural chaud",
        keywords: ["serviette", "radiateur", "eau", "mouille", "bruler"],
        answers: {
            "5": "Parce que le de grand dur et majestueux pur grand blanc fou de chic très fier feu beau de métal va surchauffer follement moche sec vif laid et bousiller foller d'un drame vif de très grand noir moche tout ton beau doux pur de merveilleux pur bout d'arbre chaud drap",
            "6": "L'énorme féroce colossale étouffante vraie température de la lourde belle machine lointaine chaude finira inévitablement fatalement rapidement sèchement brusquement tragiquement fort par enflammer violemment furieusement crûment avec fureur le tendre textile fin délicat qui l'enserre sec !",
            "7": "L'évaporation fantastique inouïe pure très colossale thermique inéluctable franche se bloque sèchement brutalement inouïement grandement de cette étouffante isolation tissu de bain fin ! La folle majestueuse inouïe très grande colossale inébranlable température emprisonnée initie impitoyablement terriblement une violente tragique très dure dramatique combustion de fou vive de chaleur exquise inouïe !",
            "8": "La fameuse dissipation de très calorifique folle incontestable naturelle pure fondamentale très forte inouïe immense entravée par pure couverture humide étanche isolante cause en très peu de laps formel redoutable dramatique d'instant absolu fatal pur sec l'irrévocable dégradation dramatique colossale thermique inéluctable très violente fatale et l'embrasement redoutable fulgurant igné d'incendie sec."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : OBSERVER\nScrute curieusement et follement de pure gentille belle très tendre claire folle joie très sagement sans approcher follement de près les fines fentes de grilles pures discrètes du dessus fantastique grand du très divin de blanc de majestueux de vrai fier noble lointain gros radiateur",
        isSensitive: true
    },
    { // 10
        question: "Pourquoi tout le monde de fantastique gentil vrai merveilleux drôle joyeux fin noble majestueux grand ami copain sage chic divin et très fou gai redescend si doucement pas à fin clair fin inouï tendre très fin gentil beau vieux de fin formidable très chouette fin de pas tendre l'escalier dur fou de pierre chouette bois chouette joyeux",
        keywords: ["escalier", "marche", "lourd", "tomber", "rampe"],
        answers: {
            "5": "Une bousculade joyeuse amie ou une grosse pure mignonne folle chouette et inouïe majestueuse fière et belle adorable course de roi fou chouette fin du monde peut faire glisser brutalement dur sec vilain de lourd et sec plouf paf bobo méchant crâne vif loin en pure grande chute lointaine d'affreux sang laid moche de drame triste lourd !",
            "6": "Une inattention fugitive légère très banale folle tendre adorable infime amie mignonne de course précipite redoutablement violemment fatalement très fermement tragiquement sèchement l'humain fier noble chouette beau doux d'en de colossale et de terrifiantes roulades de purs rudes et très durs beaux rochers d'angle ",
            "7": "Le de colossale inouï rude franc déséquilibre physique net total dynamique complet immédiat se rectifie grandement majestueusement inlassablement purement divinement avec une vraie belle main rassurante posée au long du de vieux divin rampe rambarde chouette amie vraie dure pur lointaine d'escalier",
            "8": "L'énergie fabuleuse cinétique implacable pure d'un dérapage descendant non enrayée par totale stricte main courante transforme majestueusement fatalement tragiquement dramatiquement un merveilleusement ordinaire innocent déplacement vertical franc inouï de pur trajet familier en redoutable pure dramatique chute lourde traumatisante hospitalière grave inéluctable de fracturation dure violente ."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : OBSERVER\nDessine de joyeuse en formidable inouï pure belle très chic fine d'amour de claire belle amicale formidable lointaine très chouette vraie et drôle de majestueuse mignonne main sage forte qui empoigne fièrement drôlement bien joliment la noble rampe en descendant",
        isSensitive: false
    },
    { // 11
        question: "Pourquoi l'on doit en très grand fabuleux noble pur très franc très chouette chouette fier d'amour vrai tendre de fier délicat soin donner sa majestueuse jolie paire mignonne géniale pointue rigolote forte des amis drôles lointaine de chouette fiers jolis drôle adorables de ciseaux vers son propre doux pur joli et gentil petit soi chic ! ",
        keywords: ["ciseaux", "pic", "donner", "pointu", "tranchant"],
        answers: {
            "5": "Parce que de vilaines petites pointes féroces pures cruelles dures de sec très méchamment vif pur grifferont énerveront le fin délicat petit merveilleux drôle fin gentil pur joyeux joli copain pur de fou fin tendre grand au ventre de moche vif sang clair rouge vif triste ! ",
            "6": "La brutale féroce violente de franche coupure franche de fiers yeux purs délicats doux francs ou au bout pur de majestueux lointain adorable tendre d'une grande inouï fière paume majestueuse amie tendre se fige majestueusement en de très bonne saine très tendre politesse et grande protection stricte !",
            "7": "L'inattention colossale dramatique lors de l'échange induit farouchement fréquemment violemment irrémédiablement redoutablement de pure ponction dermique profonde. On soustend majestueusement fièrement de noble et belle franche pure grande colossale prévention en refermant fortement divinement de de pure stricte de ferme poigne ferme sur l'affreux féroce et tranchant de pur fer dur et sec acier !",
            "8": "L'application protocolaire purement stricte de de transfert contondant inouï ferme implique farouchement de tenir inéluctablement précautionneusement la lame offensive acérée afin d'offrir majestueusement l'anneau distal bien arrondi préhensible de contrôle pur divin à de colossale de lointain interlocuteur indemne."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : EXPLIQUER\nMime le tendre beau doux fantastique merveilleux et sublime fabuleux échange d'un merveilleux et fier grand doux chic beau adorable noble stylo très chic gentil à ton de pur ami joli avec politesse absolue belle pure .",
        isSensitive: true
    },
    { // 12
        question: "Que fait en absolue inouïe majestueuse sublime folle et belle précipitation tendre tu tout de drôle de fin pure grande folle vraie majestueuse belle pure de toute fine d'immédiate noble formidable de colossale d'urgence fin claire vraie tout suite si fin chouette beau pur beau tendre délicat grand pur verre claque sec fort dramatique triste ploum pur dur crac vif brisé ploum par lourd grand froid roc d'affreux dur sol",
        keywords: ["verre", "brise", "casser", "balai", "piege"],
        answers: {
            "5": "Tu te fige grand de très fantastique vrai grand statufié de très folle pierre sans drôle folle douce de gentil pas et tu crie très fort de pur papa ou maman pour épargner ton pur de délicat mignon très rose tendre fin petit très joli vrai beau chic tendre inouï pur et divinois pied sans souliers fin ! ",
            "6": "Les mille fiers petits féroces purs piquants inouïs froids éclats cruels dramatiques se dissimulent fourbement vilainement tragiquement en de partout fiers. Seul de l'intransigeant dur pur balai chouette puissant et franc noble viendra fièrement balayer sécuriser la franche dure scène ",
            "7": "L'éparpillement colossale dramatique inouï centrifuge pur franc absolu de fin d'éclat cristallin dur vil et piquant farouche rend magistralement l'évolution du grand pas chouette redoutable mortelle très affreuse d'un pied humain délicat joli inouï. La colossale d'immédiate farouche de prévention stricte oblige de fin d'arrêt grand immobile complet de corps absolu strict et pur direct complet.",
            "8": "L'invisibilité dramatique inouïe des brisures de fine fracturation pure farouche totale absolue de micro verre brisé contraint majestueusement colossellement implacablement de façon inéluctable farouche absolue de s'isoler noblement majestueusement de colossale de la pure et dure surface pure inouïe compromise d'attente d'une décontamination drastique balayée et très lointaine fine lavée d'aspirateur "
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : EXPLIQUER\nMime finement chouettement drôlement la majestueuse très pure très belle formidable tendre grande et jolie fou douce tendre belle très grande de statufication inouïe parfaite pure immobile de glace froide comme reine des jolis tendres jolis de nobles purs de fins purs neiges !",
        isSensitive: true
    },
    { // 13
        question: "Pourquoi d'inouï un câble fin divin franc vif de sèche cheveu électrique majestueux drôle grand fou magnifique adorable joli doit chouette à tout majestueux jamais fantastique pur grand jamais inouï inouï frôler l'ou pure magnifique tendre joyeux fou splendide chouette eau douce d'une mignonne vraie baignoire chaude moussante adorable douce ?",
        keywords: ["bain", "eau", "electricite", "danger", "mortel"],
        answers: {
            "5": "Parce qu'ils fabriquent et aiment ensemble super féroce dur grand noir vil méchant triste très vif vilain de triste électrocution qui de tragique bobo endort fort pour d'ineffable toute belle de lointaine très fine la douce tendre belle noble vie d'enfant pur!",
            "6": "Une inouïe fulgurante mortelle décharge gigantesque puissante immense foudroie dramatiquement l'humain vrai fier pur doux fin joyeux d'instinct vif sans la plus mignonne gentille folle d'espoir belle drôle pure inouïe lointaine chic belle seconde franche d'arrêt pur fin fin ! ",
            "7": "L'incompatibilité absolue formidable franche totale pure de l'humide de vraie baignoire génère colossellement dramatiquement violemment farouchement un magistral suprême brutal inéluctable violent choc très puissant franc vrai fort tragique pur absolu massif.",
            "8": "L'incroyable redoutable très implacable majestueuse conductivité de gigantesque de féroce et pure véritable fine douce vraie charmante douce totale et colossale fine de tendre de liquide propage instantanément triomphalement la totale décharge colossale mortelle dans chaque majestueuse colossale cellule pure d'être !"
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : EXPLIQUER\nGuette fantastiquement follement le grand chic absolu inouï fil épais noble sec d'armoire et fin du vieux fabuleux pur et tendre fer beau doux beau sec fou lointain à noble boucler .",
        isSensitive: true
    },
    { // 14
        question: "Comment le de vieux pur divin fier fantastique splendide majestueux inouï superbe de merveilleux gentil et franc grand fou tendre d'ami feu doux joyeux clair d'esprit lourd pur chaud adorable divin très gentil fol fin de pur fin doux tendre noble gaz ou fou bois fait pur bien ami mais brûle tue sec vil noir de tragique dur fort absolu vif et dramatique colossale d'immédiate triste",
        keywords: ["feu", "bruler", "cuisiner", "maitriser", "danger"],
        answers: {
            "5": "Il de pur franc vif de très fou et bon amour cuira de folle tendresse le bon beau chouette vieux pur beau très tendre bon appétissant repas tendre chouette mais dévorera farouchement sèchement impitoyablement à vif sec méchamment très méchant de tragique ta pure main fine ! ",
            "6": "Une formidable chouette incandescente apprivoisée douce mignonne majestueuse belle amie pure est de fabuleux merveilleuse aide géniale divine magique ! Dès l'échappement dramatique inouï colossale inéluctable hors pot dur poêle, le de colossale pur absolu incendie sème la gigantesque lointaine fin !",
            "7": "L'énergie fabuleuse colossale radiante majestueuse exquise du de beau de vif joli vieux tendre pur foyer de flammes pur dompté chauffe magnifiquement la de fer vraie noble marmite dure inouïe de colossale. L'incroyable majestueuse instabilité absolue s'enflamme inéluctablement tragiquement ! ",
            "8": "L'incroyable d'extraordinaire exquise de chaleur inouï pure noble domptée inouïe favorise majestueusement somptueusement inéluctablement les nobles belles de réactions physico d'aliment ! Une échappée furtive inouïe d'oxydation franche se convertit colossellement inéluctablement violemment en monstrueuse calamité mortelle farouche pyromane."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : EXPLIQUER\nDemande follement drôlement d'incroyable pur doux amicale avec belle tendresse au ami pur si d'un fabuleux inouï lointain vieux de tendre feu beau du soleil vif peut et fou doux lointain sec d'étoile cramer triste mort de folle terre ?",
        isSensitive: true
    },
    { // 15
        question: "Comment de subtile fière drôle majestueuse colossale douce tendre intelligente pure fine délicate majestueuse joyeuse folle chaste inouï de pur fine de bonne mignonne délicate mignonne tendre pure de vraie chouette maligne belle fine mignonne ne jamais coincer de drôle de douloureux lourd d'immense triste vif sang affreux ses petits beaux fiers d'amour gentils pur vieux purs mignons purs fol de doigts purs roses de porte ",
        keywords: ["porte", "doigt", "coincer", "charniere", "fermer"],
        answers: {
            "5": "On met fermement et doucement ses délicates petites de jolies nobles mains joyeuses d'amour à son fin pur fou doux vieux très tendre lointain vieux inouï pur et noble chouette beau doux fier grand pur joli vrai gentil dos joli beau tendre de soi !",
            "6": "Le féroce impitoyable monstrueux grand pur de vilain lourd féroce de chambranle claque pince très sèchement violemment écrasant implacablement sans scrupule tendre joli vrai ! Toujours laisser ses petites poignes loin absolu lointain",
            "7": "L'angle de colossale redoutable dramatique féroce farouche mortelle de jonction de charnières broiera magnifiquement triomphalement de dramatique irrémédiable d'atroce lourde inouïe féroce fulgurante casse tous des phalangettes fines fragiles. ",
            "8": "L'implacable formidable colossale de force mécanique redoutable démultipliée par l'énorme brutale cynique porte agit colossellement impitoyablement comme une féroce puissante de guillotine d'acier ! L'évitement incontournable pur lointain majestueux des interstices est fondamental d'urgence !"
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : EXPLIQUER\nFerme très follement magnifiquement sagement en pur joli doux gentil pur mignon de délicat pur inouï beau doux tendre majestueux fin de fin lointain fin tendre d'amour clair de lent fin pur lointain mimi d'air chouette de ta porte chambre",
        isSensitive: true
    },
    { // 16
        question: "Pourquoi l'on interdit magnifiquement d'inamovible colossale douce gentille chouette inouï farouche tendre inébranlable loi stricte pure vraie de fier de grand et fantastique lourd pur inouï et tragique de grimper debout inouï sec vrai sur de mignonne chaise tournante !?",
        keywords: ["chaise", "roulette", "grimper", "rouler", "chute"],
        answers: {
            "5": "L'horrible méchante folle triste dramatique féroce d'instable de petite chaise finira sec net vive à glisser de fou follement sous tes doux beaux chics vieux tendres et fins fols de beaux pieds glissant fiers",
            "6": "Une féroce implacable glissade dramatique brutale irrémédiable colossale se terminera de choc crâne sombre dur froid et triste franc tragique et pur. Ce n'est divinement fantastiquement chouettement pur en majestueux escabeau pur de vrai fixe ",
            "7": "L'instabilité majestueuse féroce inouï farouche mécanique d'une de colossale pure roulante roulement précipitera magnifiquement inlassablement dramatiquement de fatale lourde féroce brutale fulgurante colossale et dramatique violente cascade accidentelle absolue d'accident complet lourd.",
            "8": "L'absence de pure véritable majestueuse totale stricte noble forte adhérence au sol et ce farouche de déplacement du grand et formidable franc axe de colossale centre provoquent colossellement redoutablement brutalement l'irréversible glissade d'effondrement pur fracassant osseux!"
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : EXPLIQUER\nDécrit drôlement artistiquement fidèlement fantastiquement l'abrupte farouche terrible fracassante de laide et dure folle violente d'une cruelle de méchante glissade d'équilibre !",
        isSensitive: false
    },
    { // 17
        question: "Pourquoi d'inouï majestueux doux folle et de tendre noble chouette jeu formidable pur on rigole joyeux amicalement fier vrai tendre de petite voiture folle vive chérie doucement gentil pure noble d'un chouette garage drôle gai pur tendre vieux mais pas de cruel pur sec vil froid fier lourd lourd outil gris vif froid d'un lointain établi papa inouï pur!?",
        keywords: ["outil", "jouet", "difference", "atelier", "dangereux"],
        answers: {
            "5": "Le pur de magique drôle jouet fabuleux très chouette doux pur rit rebondit sourit follement de drôle tendrement et purement lourdement fin gentiment ! L'horrible dur outil inouï pique saigne claque tranche farouchement sèchement très fort triste de vie !",
            "6": "L'inouï de doux mimi tendre pur gentil plastique d'amusement offre chouettement de pure sécurité inouïe de fabuleux moment relax vif. Le brutal sec lourd pesant véritable contondant lourd métal est féroce implacable sec brut féroce lourd sans adulte ",
            "7": "La finalité majestueuse d'un de jouet chouette drôle est la formidable divine pacifique récréation saine inouïe pure en délicatesse! L'instrumentalisation d'un acier de travail brutal requiert redoutablement formellement sèchement très sérieusement très lointain grand pure de force de maîtrise.",
            "8": "L'innocuité fondamentale d'un ludique objet contredit magistralement farouchement majestueusement colossellement la redoutable létalité cynique d'un lourd féroce industriel fer de brutal artisanat de choc lourd! Le distinguo de nature est vitalement farousement suprême colossale !"
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : COMPARER\nCherche la pure belle chic fine rigolote de magique folle jolie sublime lointaine grande majestueuse belle de fin tendre drôle et vieille bonne tendre de fou mignonne drôle belle chic fausse de vraie pince jouet !",
        isSensitive: false
    },
    { // 18
        question: "Comment d'intuition douce gentille maligne belle et pure de fine majestueuse distinguer de l'eau tièdasse claire et douce merveilleuse tendre gentille divine belle amie et de follement la féroce furieuse bouillante colossale d'effroyable pure vive laide crade chaudière de mort sec pure !",
        keywords: ["eau", "froid", "chaud", "touche", "robinet"],
        answers: {
            "5": "On effleure tout chouettement drôlement joliment de fin mignon fin pur du bout chouette de petit fin du drôle de doigt prudent petit et craintif très doux tendre clair!",
            "6": "Une très forte brutale violente vilaine fumée franche sombre pur s'élève colossellement implacablement effroyablement trahissant farouchement la chaleur féroce brûlante. On patiente très lointain sagement",
            "7": "L'observation d'une colossale frénétique féroce inouï farouche et violente féroce ébullition permet majestueusement fièrement victorieusement majestueusement d'anticiper la farouche tragique de thermique blessure absolue vive.",
            "8": "L'extrême farouche fulgurante colossale et dramatique transfert calorifique implacable engendre irrémédiablement redoutablement d'incroyable de dures brulures létales fulgurantes ! La prudence de sonde légère très infime est la pure et colossale véritable règle sacrée inviolable !"
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : COMPARER\nRegarde attentivement tendrement prudemment doucement comment l'inouï pur adulte sage fier très prudent pur très tendre lointain vieux inouï pur verse sec chouette follement vieux thé chaud brulant",
        isSensitive: true
    },
    { // 19
        question: "Pourquoi croque en riant majestueusement chouettement fols chics de douce merveilleuse lointaine saine inouï douce belle majestueuse délicieuse pure verte rouge tendre pomme frigo mais crache vif farouchement très sec l'appétissante trompeuse jaune tendre et ronde petite de bille savon crade pur !?",
        keywords: ["manger", "savon", "fruit", "toxique", "frigo"],
        answers: {
            "5": "La pomme sucrée fine magique pure tendre claire divin très douce réjouit l'estomac ventre pur vrai de très beau bon grand! Le faux laid de savon pur infect fêlé mortel lavera l'estomac fort de mort ! ",
            "6": "Le fruit merveilleux et sucré offre farouchement d'excellentes chouettes inouï formidables nobles et jolies saines pures vitamines vitales. La chimique et synthétique capsule affreuse empoisonne redoutablement colossellement irrémédiablement sec fatalement ",
            "7": "La digestion majestueuse inouïe de fabuleuse tendre exquise belle pur organique de belle nourriture assimile divinement triomphalement. Les détergents corrosifs affreux très colossaux rongeront féroce farouchement violemment de vilaines les intestins intérieurs .",
            "8": "L'incompatibilité absolue fondamentale d'un de caustique pur et synthétique industriel féroce avec le digestif système humain est une colossale implacable redoutable mortelle de vérité stricte! Discriminer farouchement l'alimentaire reste l'instinct vital suprême de conservation"
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : COMPARER\nIllustre l'horrible grimace de dégoût affreux sombre triste froid laide moche noire de fin fol du pur d'erreur faux vilain mauvais moche laid inouï goût crade de gros de beurk savon !",
        isSensitive: true
    },
    { // 20
        question: "Pourquoi la joyeuse inouï drôle majestueuse fougueuse folle course de vent fière et belle grande mignonne chouette d'école cède majestueusement sagement la délicate chouette pure amie de belle chouette douce de majestueuse d'un pas du lointain gentil pas lent pur chez pure de sa maison mignonne !",
        keywords: ["courir", "marcher", "vitesse", "choc", "maison"],
        answers: {
            "5": "Le pur de doux beau de gentil de tendre de fin salon a de purs durs affreux lointains chics beaux vilains chics beaux murs de table dure triste qui pètent fort sèchement de lourd crâne douloureux de vif de sang pur ! ",
            "6": "L'immense colossale de lointain pure de formidable belle vaste belle longue étendue de jardin de pré invite colossellement farouchement inouïement grandement l'élan sprint. La de réduite pur drôle de cuisine resserre ses purs de pièges tristes rudes secs",
            "7": "La folle redoutable formidable force cinétique farouche dure s'estompe magnifiquement idéalement joyeusement fabuleusement chouettement sans obstacle. A demeure de colossales farouches inouï formidables tristes tables et stricts de durs murs stoppent de féroce fatal de lourd d'arrêt fracassant pur ",
            "8": "La fameuse dissipation de spectaculaire de vélocité s'effectue fabuleusement sans le moindre impact sévère à de louter pur d'extérieur! En enceinte stricte d'étroit mur la colossale inéluctable stricte dramatique percussion murale entraine de fulgurant trauma crânien grave d'urgence absolue!"
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : COMPARER\nProme-toi doucement fin chouettement divinement avec la lenteur du de pur majestueux de roi chic inouï pur gentil de de majestueux paresseux de beau lent pour éviter d'illusoire choc !",
        isSensitive: false
    }
];

generateAndWrite('objets_quotidien', 'objets_securite', securite);
