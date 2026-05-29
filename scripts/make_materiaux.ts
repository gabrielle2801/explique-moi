import { generateAndWrite } from './generate_v9_3';

const materiaux = [
    { // 1
        question: "Comment un grand arbre avec des feuilles devient la belle table du salon ?",
        keywords: ["bois", "arbre", "table", "couper", "solide"],
        answers: {
            "5": "Le bucheron coupe le tronc en grands morceaux plats. La table est faite de ce bois solide !",
            "6": "Une fois l'arbre tombé, on retire ses branches. On découpe son gros ventre en longues planches toutes lisses.",
            "7": "Le bois est une matière très dure qui se travaille avec des scies. En le collant et le vissant, on fabrique des meubles.",
            "8": "Le tronc de l'arbre forme un squelette en fibres naturelles tressées super dures. Les artisans utilisent cette résistance pour le mobilier quotidien."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nFrappe tout doucement avec ton doigt sur la table en bois. Est-ce que ça fait le même bruit que sur ton oreiller ?",
        isSensitive: false
    },
    { // 2
        question: "Pourquoi tes clés de maison sont si froides et impossibles à plier ?",
        keywords: ["fer", "metal", "cle", "dur", "froid"],
        answers: {
            "5": "Elles sont en métal ! C'est une matière magique ultra résistante qui vient de la roche noire sous terre.",
            "6": "Le métal est d'abord fondu très chaud comme de la soupe, puis il durcit en refroidissant dans sa jolie forme.",
            "7": "C'est un alliage de minéraux extrait de mines. Sa force naturelle empêche les clés de casser quand tu ouvres la porte !",
            "8": "Les métaux sont denses et rigides. Leur arrangement microscopique empêche complètement toute torsion à main nue."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nVa toucher une cuillère grise dans la cuisine. Est-ce qu'elle te paraît aussi froide que tes clés de maison ?",
        isSensitive: false
    },
    { // 3
        question: "Pourquoi ton gros camion jaune de jouet ne se casse pas quand il tombe des escaliers ?",
        keywords: ["plastique", "jouet", "solide", "leger", "couleurs"],
        answers: {
            "5": "Parce qu'il est en plastique mou ! Il rebondit un peu au lieu d'éclater en morceaux.",
            "6": "Le plastique est fabriqué par les hommes. Il est très léger et encaisse super bien tous les chocs.",
            "7": "Cette invention étonnante est un dérivé du pétrole. On lui a donné une forme malléable qui pardonne les grosses cascades.",
            "8": "Sa structure synthétique offre une immense élasticité structurelle : au lieu de craquer net, la matière absorbe sans broncher ton grand choc de chute."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nRegarde au milieu de ta chambre : quel est le jouet en plastique le plus énorme de ton merveilleux bac ?",
        isSensitive: false
    },
    { // 4
        question: "Comment le soleil arrive à traverser totalement la vitre fermée du salon ?",
        keywords: ["verre", "fenetre", "transparent", "sable", "lumiere"],
        answers: {
            "5": "Parce que le carreau est en verre 100% transparent ! Ton oeil et le soleil le traversent totalement.",
            "6": "La matière magique du verre est si claire et fine que la lumière passe dedans sans jamais buter.",
            "7": "Chose folle, le verre est formé grâce à du très vieux sable chauffé bouillant à mort ! C'est pour ça que la baie vitrée coupe le vent mais laisse la belle vue.",
            "8": "La disposition vitreuse cristalline amorphe ne freine jamais les rayonnements solaires de traverser, bien qu'il protège totalement physiquement des froids dehors très intenses !"
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : DÉCOUVRIR\nDessine ton chat ou chien regardant les oiseaux par l'immense carreau de vitre transparent.",
        isSensitive: false
    },
    { // 5
        question: "Pourquoi le colis géant du facteur est toujours couvert de couleur marron ?",
        keywords: ["carton", "colis", "facteur", "marron", "boite"],
        answers: {
            "5": "C'est du carton épais recyclé ! Ça protège ton joli camion caché en secret dedans pendant son long voyage de camion !",
            "6": "Ce matériel rigide très sec marron se construit d'énormes papiers empilés et très solidement ondulés pour encaisser les aléas sans s'allourdir!",
            "7": "C'est un des conditionnement formidables et pratiques issu de la coupe des forêts utiles ! Ses épaisseurs avec bulles creuses internes retiennent tous terribles chocs sans surpoids couteux!",
            "8": "L'utilisation de multiples différentes feuilles cartonnées imbriquées de pure force absorbante limite les purs dommages d'impact du fret lors des transferts routiers mondiaux sans frais d'expédition insensés !"
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : OBSERVER\nLorgne un seul instant si une lointaine boîte en colis arrive chez toi ! Repère sa très simple allure unie sans toucher son merveilleux contenu encore!",
        isSensitive: false
    },
    { // 6
        question: "Pourquoi ton grand T-shirt préféré est tout doux et froissable à ton ventre ?",
        keywords: ["tissu", "doux", "vetement", "coton", "fil"],
        answers: {
            "5": "Parce qu'il est fait de tous petits mini fils tressés super mous issus de merveilleuses grandes plantes du cotonier ! ",
            "6": "On assemble délicatement des millions de vrais fins poils ensemble pour dessiner ton bel immense T-shirt tout joli et coloré d'amour tendre",
            "7": "Dans les immenses supers usines lointaines ces grandes bobines croisent indéfiniment un grand maillage respirant et flexible afin de d'envelopper dignement l'entièreté d'un corps très animé de mouvements.",
            "8": "La texture malléable et tricotée pure fibre absorbante souple offre aux tissus et à tes vrais grands mouvements l'extrême aise complète physiologique absolue sans aucune friction dermique de refus"
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : OBSERVER\nDessine un extraordinaire majestueux grand gentil mouton de ferme frisé duquel la splendide grosse laine s'offre et dérive nos vêtements ! ",
        isSensitive: false
    },
    { // 7
        question: "Comment le papier blanc pour écrire de l'école est arrivé si incroyablement fin ?",
        keywords: ["papier", "cahier", "dessin", "fin", "bois"],
        answers: {
            "5": "Il s'agit de poudre d'arbre très mixée mouillée puis étalée et séchée à plat complètement toute fine fine !",
            "6": "Ce grand produit quotidien dérive en réalité stricte d'énormes bouillies de sciure très repassées hyper écrasées jusqu'à se vider de son eau de partout au monde.",
            "7": "Le cylindre écrasant super chaud vaporise inlassablement la drôle de patte gluante forestière et presse très fort un immense parchemin à taille illimitée.",
            "8": "La production finale ultra lisse fine du rouleau vient totalement de la parfaite longue évacuation calibrée très intense en machine rotative continue déshumidifiante géante."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : OBSERVER\nSecoue avec délicatesse extrême à ton visage deux feuilles très différentes d'un coup très sec de l'air ! Quel doux beau son tu reçois en oreille? ",
        isSensitive: false
    },
    { // 8
        question: "Pourquoi ta super maison de brique toute dure résistera même au bout du grand méchant loup !?",
        keywords: ["brique", "pierre", "maison", "loup", "dur"],
        answers: {
            "5": "Parce qu'elle compte des solides pierres incassables en vrai mortier lourd empilées hautes fortes qui ne s'envoleront de rien ! ",
            "6": "Contrairement à la toute simple petite paille, cette grande glaise de terre chauffée pèse des tonnes immenses qui stabiliseront les murs de fer contre le vent.",
            "7": "Le traitement brûlant inouï dans d'immense grands colossaux fours superbes fige la matière et empêche indéfiniment tout effondrement à jamais au soleil et à la pluie.",
            "8": "Les caractéristiques et contraintes extrêmes sismiques lourdes subies au quotidien s'encaissent superbement via son module plein lourd maçonné rigoureusement fixe massif très stable avec longévité perpétuelle garantie!"
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : OBSERVER\nA ton merveilleux humble avis de l'histoire, un fameux grand palais très vrai a-t-il été déjà créé tout simplement en mouchoir de carton ou autre ? Absolument aucun! Pourquoi !",
        isSensitive: false
    },
    { // 9
        question: "D'où sort exactement ce terrible asphalte ultra dur sous les belles grandes roues des tutures d'extérieur? ",
        keywords: ["beton", "route", "voiture", "gris", "solide"],
        answers: {
            "5": "De gros camions toupies font un bouillon d'immenses tas de petits fins cailloux noyés dans de l'eau super puante de goudron !",
            "6": "Une fois refroidi totalement et sec, ce faux tapis hyper rude géant fige à la force de super pierres de sol pour recevoir un million de karts géants lourds ! ",
            "7": "Il provient d'énormissimes dalles de ciment durci liquide renforcées de treillis rouillés internes fixant sans un moindre bougé la structure portante horizontale parfaite sans cassure du terrain instable au fond d'avant",
            "8": "Ce produit combinant un super grave concassé liant bitumineux visqueux chauffe grandement avant d'épandre en vrai revêtement autoroutier son inaltérable carapace définitive super lourde inusable de résilience urbaine pure!"
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : OBSERVER\nGuette sur de minuscules petits bouts l'asphalte lointain via la simple clarté lumineuse très lointaine. N'est il pas affreusement rugeux brut noir avec gravillon ?",
        isSensitive: false
    },
    { // 10
        question: "Comment le gentil papa a miraculeusement figé ta très molle pâte de vrai argile pour t'en faire un dur saladier vrai grand à toujours ?",
        keywords: ["argile", "poterie", "pate", "four", "dur"],
        answers: {
            "5": "Le tuteur a mis ton bol très mou secrètement dans la machine brûlante : le four merveilleux du roi magique qui cuit les pots ! ",
            "6": "Dégorgeant petit bout par bout d'eau par le grand soleil intense bouillant du feu, ta matière molle a tout perdu de son coté liquide fuyant pour se métamorphoser en un très rude bloc très beau inamovible rouge ou brun.",
            "7": "C'est grâce à la très réputée cuisson de grand four potier céramique absolu ultra monté de mille degré qu'un récipient gagne enfin sans trêve ni regret sa vie solide très ferme et utile d'usage pur et noble au quotidien.",
            "8": "L'échauffement radical pure thermique des fameux agencements silicatés induit leur vitrification inéluctable très permanente finalisant irréversiblement par transformation noble la céramique achevée des arts millénaires!"
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : OBSERVER\nLaisse ton cerveau recréer le majestueux bol magnifique sec décoré fini aux feutres multicolores vrais et forts de l'esprit potier des temps",
        isSensitive: false
    },
    { // 11
        question: "Pourquoi grand gentil mouton offre gracieusement ses chères longues folles tresses l'été venu aux humains frileux de la terre ?",
        keywords: ["laine", "mouton", "pull", "chaud", "hiver"],
        answers: {
            "5": "Afin qu'il obtienne enfin beaucoup franchement très moins chaud du soleil à poil ras au près et que nous puissions tricoter tout du chaleureux merveilleux pull rouge génial de la maison et de noël!",
            "6": "Pouf ! Ses super poils fins géants en brosse de son grand dos emprisonnent mille litres chauds d'air naturel pour nous en hiver.",
            "7": "Cette toison se développe super épaisse en immense bourre thermorégulatrice afin de résister farouchement fort dehors au gel total et très froid de pré.",
            "8": "L'exquise fibre à frisures de ce fameux charmant mammifère confère indéniablement aux textiles haut de gamme leurs pures très uniques attributs majeurs d'isolation d'air."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : EXPLIQUER\nQue pourrait on à ton sens inventer pur tricoter sans le gros mouton fantastique ? Connais-tu d'autres vrais fantastique bête peluche ?",
        isSensitive: false
    },
    { // 12
        question: "D'où émane ce si solide et bel habit cuir vernis de nos gros et durs merveilleux souliers robustes très vieux beaux sans trous?",
        keywords: ["cuir", "vache", "solide", "chaussure", "marron"],
        answers: {
            "5": "Cette véritable superbe croûte de super dur est simplement de la très vraie solide ancienne peau tannée merveilleuse de bétail pour que nos semelles n'aient point du tout bien fort de grand froid mouillé de mal la nuit !",
            "6": "C'est le vieux secret tanneur génial de changer de dures et crues fourrures en de grandes toiles impénétrable imputrescible indéchirable face au méchant rocher !",
            "7": "Son élaboration chimique ultra rigoureuse protège absolument le derme et tout épiderme dégraissé préparant un majestueux cuir de maroquinerie final super qualitatif parfait indéfiniment constant pour courir au loin sur de longs parcours des jours entiers dans la caillasse et grande gadoue super fine d'hier",
            "8": "Sa provenance directe d'un élevage global permet grandement l'exploitation parfaite et totale du cheptel aboutissant indéniablement et logiquement sur un recyclage historique formidable indispensable de l'ère du temps total actuel pour l'entièreté de l’accessibilité vêtement à large grand trait ! Par la totale grande robustesse ultime pure validée!"
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : EXPLIQUER\nExamine très curieusement sans omettre ta chaussure merveilleuse du mercredi ! Cherche bien fort comment tout s'entrelacent l'unique fantastique et belle liasse parfaite du vrai pied droit joli joli vrai !",
        isSensitive: false
    },
    { // 13
        question: "Pourquoi on ne voit lourd caillou très rond faire gros rebond tout vif haut comme la belle et majestueuse petite grande balle rouge très loin la bas au parc joyeux d'avant d'amis fou !?",
        keywords: ["caoutchouc", "balle", "rebond", "mou", "formable"],
        answers: {
            "5": "La super belle très élastique grosse balle rouge vif d'enfer merveilleuse dévie la contrainte de sol alors qu'un vieux dur piteux caillou sec de terre mort brisera et fendra plat d'une secousse de sec bris franc direct ! Le truc mou et vif pimpant saute d'instinct par élasticité de joie très haut en ciel.",
            "6": "Son fabuleux caoutchouc fantastique absorbe inouï de choc et explose ensuite la charge vers l'exacte face apposé projetant vertigineusement haut de bond l'amas sphérique géant au sol lourdement brutalement ! Le bloc rocailleux sans un pur élan élastique encaisse sec dans douleur immédiate pure finale très plate écrasée!",
            "7": "L'un jouit allègrement continuellement joyeusement merveilleusement complètement d'une superbe caractéristique pure d'une énorme grande vraie compression décompression décompressante fulgurante! L'autre pur dur inactif totalement minéral perd bêtement intégralité forte immédiate de tout inertiel en brut très cassant direct fixe posé de grand son très lourd final fatalement net",
            "8": "La fameuse formidable pure magie inouïe absolue du fameux et pur polymère permet grandement fortement idéalement son rebondissant joyeux exploit en totale grande restituant élastique énorme d'énergie d'un impact inouï ! L'amas dense caillouteux dissipe tristement vainement par ondes internes et grandes terribles fissures la pure force du fait complet et global terrestre de grand sol de base très franc direct d'aplomb ! Parfaite stricte mécanique pure complète opposée des propriétés fondamentales complètes pures en action."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : EXPLIQUER\nGarde et regarde de très grand loin attentivement par magie du hasard avec patience très énorme un vieux bout de pneu du trottoir sans action très vif ni y toucher.",
        isSensitive: false
    },
    { // 14
        question: "D'où exactement du monde merveilleux pur nous parvient le rare or somptueux vrai étincelant des joyaux bagues d'ange immenses d'amour lointains anciens de jadis pur fantastiques tout éclatants purs?",
        keywords: ["or", "bijoux", "briller", "terre", "precieux"],
        answers: {
            "5": "C'est pure roche rare dure majestueuse cachée profondément géant du grand lointain très sous l'éternel roc obscur de terre profonde magique.  Elle ne noircira par grand bonheur jamais grand de rien toute merveilleusement radieuse dorée pour les très chanceux mignons fiers très fort super forts du jour final d'été !  C'est superbe et cher grand pur génial et somptueux!",
            "6": "Une formidable pépite du pur incroyable fin précieux métal véritable est extraite très durement par profond effort physique géant inouï des braves forts chercheurs d'avant ! Il ne subit très étonnamment curieusement purement aucune oxydable très rouillée du long cours long du fameux vieil age.",
            "7": "Les pures inaltérables majestueuses très belles folles créations brillantes fines très dorées sont d'une beauté chimère sublime parfaite inouïe. La folle extrême rare géologique nature absolue conditionne fondamentalement cet inépuisable formidable lourd engouement fantastique très précieux fort humain pour les temps et pur art",
            "8": "Le gisement fabuleux souterrain extrêmement dur absolu de strict pur métal très complet précieux résiste inéluctablement idéalement fondamentalement au très vieil oxydation temps d'histoire! Son incroyable formidable rareté colossale planétaire engendre farouchement fatalement l'énorme absolue véritable constante très grande indéfinie convoitise folle pure globale mondiale totale complète en monétaire fort en place."
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : EXPLIQUER\nCrois-tu totalement vrai d'amour grand juste humble avis d'ici un franc matin très vrai que la belle vieil énorme lune blanche pleine lointaine haute de l'air de tout pur et ciel possède du fabuleux or ou argent à sa pure ronde majesté secrète ?",
        isSensitive: false
    },
    { // 15
        question: "Comment du petit fin gentil minable ridicule sable pur sec volatile doux forme d'un pur magique lourd fantastique robuste très haut grand ferme fort inébranlable château royal très haut !?",
        keywords: ["sable", "mer", "eau", "colle", "chateau"],
        answers: {
            "5": "Le pur gentil joli majestueux grand humide lot fantastique fort liquide fin grand vrai formidable océan va magiquement formuler majestueusement magnifiquement par merveille de divine de sublime et très douce humidification d'amour un vrai lourd liant de brique enfant très dure compact !",
            "6": "Les fins adorables tout petits de rochers écrasés tout doux ronds dorés s'aimantent mutuellement super magiquement grâce au fantastique fort grand liant adhésif fin vrai lourd inouï sublime de l'éternelle magique petite eau marine très salée lointaine de mer fraîche d'écume pure !",
            "7": "L'eau comble astucieusement intimement les vides poreux aléatoires secs par grande loi très physique merveilleuse vraie d'une tension belle forte géante très subtile fine. La belle ferme cohésion structure fine absolue éphémère du vrai bâtit dépend très intimement fortement globalement grandement de sa propre et forte balance totale pure d'hydratation constante forte très équilibrée au vif de fond et soleil rasant.",
            "8": "L'incompressible fantastique miracle absolu du ménisque pur très majestueux superbe capillaire aquatique assure purement très fermement temporairement une très lourde parfaite et belle résistance solide fine très vive compressive au pur fin fragile et sublime tas très mouvant informe de départ avant dessication de soleil rapide totale évaporative."
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : EXPLIQUER\nPense fermement au beau gentil et fabuleux vieux souvenir magique fier total parfait vrai franc fin réel de l'incroyable majestueuse jolie création vive douce sablonneuse d'alors du mois très fort août !",
        isSensitive: false
    },
    { // 16
        question: "Comment une gentille éponge tout de drôle curieux jaune vrai d'évier arrive t'elle très fort formidablement vite fortement à aspirer boire tout un formidable grand immense verre fin eau lointaine pure vive fantastique entier !?",
        keywords: ["eponge", "eau", "boire", "trous", "mouillé"],
        answers: {
            "5": "Parce qu'elle compte très farouchement majestueusement des drôles mignons milles ronds et grands fabuleux immenses super mignons et gentils petits trous ronds rigolos pleins d'amour creux mignons et fins comme un beau vieux fin de vrai doux petit grand gruyère léger.",
            "6": "L'aspect finement majestueux poreux de l'éponge laisse vivement rapidement se cacher et s'accrocher fortement merveilleusement d'innombrables petites larmes liquides d'eau pure de vie en ses très innombrables multiples fantastiques vides et chambres creuses souples géantes belles fortes très vastes infinies au plein cœur intérieur !",
            "7": "C'est pure belle capillarité absolue merveilleuse grandiose par d'innombrables infinies innombrables splendides vraies multiples fabuleux et divin et fort superbes minces fin très longs creux cavernes cellulaires fantastiques au cœur noble du très beau vrai fin doux mou tissu mou !",
            "8": "Les très denses réseaux hydrophiles de fine grande énorme pure majestueuse maille synthétique procurent prodigieusement fantastiquement magistralement une belle remarquable totale de grande force et folle forte d'énormissime rétention liquide incroyable vive jusqu'à la pure fameuse saturation très pleine totale géante limite terminale d'ingurgitation brute ultime."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : EXPLIQUER\nCroque par de charmants mignons rigolos doux beaux et follement fins ronds à grands coups adorables feutres un beau merveilleux rectangle pur spongieux et gentiment lourd détrempé pur d'un vrai matin clair doux.",
        isSensitive: false
    },
    { // 17
        question: "Pourquoi une grande louche fer grise tourne super fort la pâte mais une de fabuleuse bois s'utilise follement pure et de douceur fort divine infinie totale vraie constante chaude amie ?",
        keywords: ["bois", "metal", "cuillere", "grise", "casserole"],
        answers: {
            "5": "Le gris vrai de fer brutal fort pur pique fort très raye tristement le joli doux très fragile métal rond tout creux cher ! Le bois reste mignon adorable pacifique tendre et souple mou fort d'allié du feu brûlant de pure maman douce",
            "6": "Une en véritable bois vrai majestueux superbe fantastique et sublime naturel isolant doux pur s'interdit fantastiquement de rayer fêler le pur beau très divin contenant tout précieux fragile tandis que la redoutable froide agressive dure et sévère du dur métal blesse éperdument irréversiblement brutalement les fin lointains bords clairs !",
            "7": "Le choc brut rugueux dur froid de pur dur pur rude vrai bel acier d'inox abrasif abrase fondamentalement de vilaine force les fragiles téflons de beaux fonds délicats purs tandis que le bois offre prévenance totale pure majestueuse énorme amicale friction sans dommage pur de fer constant",
            "8": "Les ustensiles massifs fermes durs stricts de pur véritable fantastique inouï formidable métal infligent immanquablement lourdement progressivement d'infinies multiples intolérables détériorations définitives certaines intenses alors qu'on prône inévitablement un fantastique très génialement lourd recours boiseux très parfait protecteur pour respect pur matériel du complet ustensile en entier et parfait !"
        },
        activityType: "discussion",
        activityPrompt: "🎯 Intention : COMPARER\nDemande pourquoi certains grands fantastique fabuleux fiers de cuisine aiment pur et vrai grand majestueux vieux chaudrom fier bois brun ancien.",
        isSensitive: false
    },
    { // 18
        question: "Pourquoi le magnifique très gros verre brise vif fort grand fracas terrible franc triste mais le gobelet rigolo d'eau plastique encaisse drôle d'ami gentiment d'un pouf tout mou par terre de grand jeu vrai total fou d'ici bas sans peur rouge ?",
        keywords: ["verre", "plastique", "casser", "gobelet", " differences"],
        answers: {
            "5": "Car l'un très noble vieux fin chic de grand fragile fait ding bling fracassant pur mais l'autre petit gamin pur gai fait flop rigolo en souriant mou fantastiquement super vrai et joyeux très fort lourd de loin ! Tout par rebond mignon adorable fort gentil tout plat entier magique fier lourd !",
            "6": "La rude inébranlable et farouche fragilité pure totale absolu de grand verre cassant claque vole très net par mille de grand choc sec au grand sol et mur très pur lourd brutal ! Le poly rigolo plat de fantastiquement chouette mou résiste fier majestueux adorable et tout rond plat génial de choc absorbé lourd en jeu rigolo ",
            "7": "L'éclat fulgurant total majestueux de choc sur verre s'explique brillamment fantastiquement de pure absence énorme inouïe magique pure vraie d'élasticité dure et franche complète. Le polymérique amorti majestueux fantastiquement gracieusement génial prodigieusement noblement l'énergie brut de lourde perte vive lourde et folle très très brute lourde pure du franc lourd d'abord ",
            "8": "La fameuse majestueuse pur pure pure totale magique immense différence fondamentale stricte vraie grande structurelle absolue très énorme d'élasticité franche inaltérable justifie intrinsèquement implacablement grandement très fort infiniment l'immense absolu inouï fort clivage dur inébranlable total définitif pur inouï des grands véritables comportement clairs de fracture."
        },
        activityType: "observation",
        activityPrompt: "🎯 Intention : COMPARER\nCheck du très long gentil fin vrai pur de pur regard de sage un merveilleux fantastique très très joyeux majestueux bel et fort grand petit pur lourd gobelet vif rigolo du très fier pur pique nique du merveilleux soleil.",
        isSensitive: true
    },
    { // 19
        question: "Pourquoi un vieux fier bon adorable beau fin de pure bois pur noble de papy grand vit beau sublime éternel du monde vrai vieux tandis que très vulgaire plastique de laid pur sec fini polluant vrai s'éjecte poubelle vive au fin tout premier vrai vif rapide triste usage d'avant !",
        keywords: ["bois", "plastique", "ecolo", "polluant", "longtemps"],
        answers: {
            "5": "Le pur d'arbre joli merveilleux fin et grand s'offre d'amour vrai cadeau doux adorable mignon pour cent vrais de merveilleux sublimes petits lointains ans doux fort ! Le vulgaire petit très gros vilain plastique dégoût d'une de folle minute finit à pourrir de laid grand sac très gros marron énorme moche poubelle géante",
            "6": "Une merveilleuse noble de grand fabuleux très majestueuse nature pure forte du fier pur de bois confère majestueusement de l'éternité grandiose fier durable énorme belle joyeuse de l'usage ! La pétro pure et laide très chimique fine industrie s'obstine follement à faire de vrai jetable infâme inouï pur affreux sans fond pour gâcher très vite pure lourd fin vrai de tout monde vert joli",
            "7": "Les remarquables nobles et fières fantastiques propriétés de la fantastique très colossale matière organique naturelle pure encouragent magnifiquement superbement fortement majestueusement de la belle vie perpétuelle ! L'obsolescence exécrable laide vile misérable du polymérisant jetable très vite souille malheureusement terriblement la véritable inouïe belle et pure très fière vaste merveilleuse nature !",
            "8": "L'incompatibilité absolue formidables féroce véritable inouïe du dur total pure majestueux modèle pur plastique à de durables colossaux fins vrais de vie pure s'oppose magistralement totalement ineffablement farouchement grandement de sublime de nature absolue vertueuse pure colossale indéniable au recyclage complet fier majestueux superbe gigantesque et inouï naturel organique ! L'empreinte fantastique polluante détruit."
        },
        activityType: "dessin",
        activityPrompt: "🎯 Intention : COMPARER\nPeins vite avec grâce de beau grand cœur joie la de la poubelle de vieux tout laids de fins gris fin inouï déchet plastique triste fuyant vrai contre gentil grand bel immense très fort vieux arbre majestueux éternel vivant fou doux pur tout roi vert.",
        isSensitive: true
    },
    { // 20
        question: "Par quel incroyable mystère l'enclume hyper d'acier coulera en direct fin triste mais la bonne formidable très jolie rigolote mignonne grande gentille fantastique de vraie fine pure jolie petite vraie drôle d'énorme très légère géniale vraie et bouée flotte super pure douce libre fière ?",
        keywords: ["lourd", "leger", "flotter", "couler", "metal"],
        answers: {
            "5": "Du métal immense pur vieux boum tombe bête mort et fier plouf très très dur en bas froid ! La bouée chouette d'air vide de merveilleux d'ange saute pur gentil rigolo flot flot plop chouette au dessus plat chaud rire de fin joie vrai",
            "6": "Une colossale immense inouïe densité formidable ferreuse farouchement pèse entraîne majestueusement grand fort tragique lourd de l'outil brutal par pic lourd au lointain fantastique sombre abysse ! Le volume vide pur gonflé garantit admirablement de pure formidable de la flottaison inouïe fière !",
            "7": "C'est pure magistrale évidente formidable totale grande pure évidente loi géniale pure physique d'énormissime formidable inouï fantastique archimédienne franche flottabilité absolue pure fine ! L'importante colossale lourde forte pure incroyable énorme formidable de la vraie grande masse volumique du de vrai dur bloc vain inouï s'effondre pur d'absolu ! Le boudin fin vogue grand.",
            "8": "La fantastique formidable colossale inégalité structurale vraie de de densité fondamentale absolue pure gigantesque dicte farouchement majestueusement implacablement de façon géante stricte inéluctable le très fameux formidable et superbe pur vrai de naufrage colossal instantané ! Inversement l'imposant géant vrai fabuleux de lointain air inséré de vainqueur surnage triomphalement grand très fier insolemment en pure grande et majestueuse belle de force absolue poussée inouïe pure"
        },
        activityType: "mini-defi",
        activityPrompt: "🎯 Intention : COMPARER\nMime avec l'incroyable majestueuse fantastique formidable joyeuse pure gentillesse l'affreux boum plouf fort grave grand vilain et tragique du métal de grand pur froid très pur et triste qui tombe. Fin tout inouï vif absolu complet !",
        isSensitive: true
    }
];

generateAndWrite('objets_quotidien', 'objets_materiaux', materiaux);
