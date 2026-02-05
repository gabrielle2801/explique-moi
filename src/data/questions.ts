
export type Age = 5 | 6 | 7 | 8;
export type ActivityType = "discussion" | "dessin" | "observation" | "mini-defi" | "experience";
export type Category = "nature" | "animaux" | "corps" | "emotions" | "univers" | "societe" | "divers";

export interface QuestionItem {
    id: string;
    question: string;
    category: Category;
    keywords: string[];
    answers: Record<Age, string>;
    activity: { type: ActivityType; prompt: string };
    parentAnswer?: string;
    isSensitive?: boolean;
}

export const QUESTIONS: QuestionItem[] = [
    {
        id: "q001",
        question: "Pourquoi le ciel est bleu ?",
        category: "nature",
        keywords: [
            "ciel",
            "bleu",
            "atmosphere",
            "lumiere",
            "air"
        ],
        answers: {
            5: "Le soleil envoie de la lumière. Quand elle traverse l’air, la couleur bleue se répand beaucoup, alors nos yeux voient surtout du bleu dans le ciel.",
            6: "La lumière du soleil contient plusieurs couleurs. Dans l’air, le bleu se disperse beaucoup, alors on le voit partout quand on regarde le ciel.",
            7: "La lumière du soleil a plein de couleurs mélangées. En traversant l’air, certaines couleurs se dispersent plus que d’autres : le bleu se disperse beaucoup, donc le ciel paraît bleu.",
            8: "La lumière du soleil contient plusieurs couleurs. Dans l’air, le bleu se diffuse dans toutes les directions plus facilement que d’autres couleurs, alors le ciel nous apparaît bleu."
        },
        activity: {
            type: "observation",
            prompt: "Regarde le ciel le matin, l’après-midi et le soir. Est-il toujours du même bleu ? Fais trois petits dessins."
        }
    },
    {
        id: "q002",
        question: "Pourquoi il pleut ?",
        category: "nature",
        keywords: [
            "pluie",
            "nuages",
            "eau",
            "vapeur",
            "gouttes"
        ],
        answers: {
            5: "La pluie, c’est de l’eau qui tombe des nuages. Les nuages gardent plein de petites gouttes, et quand il y en a trop, elles tombent.",
            6: "Le soleil réchauffe l’eau des mers et des lacs. Elle monte dans le ciel, fait des nuages, puis redevient des gouttes qui finissent par tomber.",
            7: "L’eau peut monter dans l’air quand il fait chaud. Elle forme des nuages. Quand les gouttes deviennent trop nombreuses et trop lourdes, elles tombent : c’est la pluie.",
            8: "La pluie vient du ‘cycle de l’eau’ : l’eau s’évapore, forme des nuages, puis se transforme en gouttes. Quand les gouttes s’assemblent et deviennent lourdes, elles tombent."
        },
        activity: {
            type: "experience",
            prompt: "Mets un verre d’eau chaude sur une table et pose une assiette froide au-dessus (avec l’aide d’un adulte). Observe les petites gouttes qui apparaissent dessous."
        }
    },
    {
        id: "q003",
        question: "D’où vient le vent ?",
        category: "nature",
        keywords: [
            "vent",
            "air",
            "souffle",
            "chaud",
            "froid"
        ],
        answers: {
            5: "Le vent, c’est de l’air qui se déplace. Un peu comme quand tu souffles : l’air bouge et on le sent sur la peau.",
            6: "Le soleil ne chauffe pas la Terre partout pareil. L’air chaud et l’air froid se déplacent, et ça fait du vent.",
            7: "Quand certaines zones sont plus chaudes, l’air y monte. L’air d’à côté vient prendre sa place. Ce mouvement d’air, c’est le vent.",
            8: "Le vent naît parce que l’air se déplace entre des zones plus chaudes et plus froides. L’air bouge pour ‘rééquilibrer’, et on le ressent comme du vent."
        },
        activity: {
            type: "mini-defi",
            prompt: "Demande à un adulte de t'accompagner dehors. fabrique un petit moulin à vent en papier (ou observe un drapeau). Regarde comment il bouge quand tu souffles puis quand il y a du vent dehors."
        }
    },
    {
        id: "q004",
        question: "Pourquoi la mer est salée ?",
        category: "nature",
        keywords: [
            "mer",
            "sale",
            "sel",
            "rivieres",
            "rochers"
        ],
        answers: {
            5: "La mer est salée parce que l’eau a ramassé du sel en passant sur les rochers, pendant très très longtemps.",
            6: "Les rivières prennent un peu de sel et de petits morceaux de roches sur leur chemin. Elles les apportent à la mer, et ça rend la mer salée.",
            7: "Quand l’eau coule sur les rochers, elle emporte de minuscules morceaux. Les rivières les amènent à la mer. Avec le temps, le sel s’accumule et la mer devient salée.",
            8: "L’eau des rivières transporte des sels dissous venant des roches. L’eau de mer s’évapore, mais le sel reste, donc il s’accumule au fil du temps."
        },
        activity: {
            type: "experience",
            prompt: "Mets un peu de sel dans un verre d’eau et mélange. Goûte une minuscule goutte (si tes parents sont d’accord) et compare avec de l’eau douce."
        }
    },
    {
        id: "q005",
        question: "Pourquoi les feuilles tombent en automne ?",
        category: "nature",
        keywords: [
            "feuilles",
            "automne",
            "arbres",
            "froid",
            "lumiere"
        ],
        answers: {
            5: "Quand l’hiver arrive, certains arbres se reposent. Ils laissent tomber leurs feuilles pour économiser de l’énergie.",
            6: "En automne, il fait plus froid et il y a moins de lumière. Les arbres gardent leur énergie et laissent tomber les feuilles.",
            7: "Les feuilles aident l’arbre à ‘fabriquer’ sa nourriture avec la lumière. En automne, il y a moins de soleil et plus de froid, alors l’arbre se met au repos et les feuilles tombent.",
            8: "Avec moins de lumière et plus de froid, l’arbre ralentit. Il n’a plus besoin de toutes ses feuilles et il économise l’eau : les feuilles jaunissent puis tombent."
        },
        activity: {
            type: "observation",
            prompt: "Ramasse 3 feuilles de couleurs différentes. Compare leurs formes et leurs couleurs. Laquelle te semble la plus ‘automne’ ?"
        }
    },
    {
        id: "q006",
        question: "Pourquoi il y a des saisons ?",
        category: "nature",
        keywords: [
            "saisons",
            "ete",
            "hiver",
            "terre",
            "soleil"
        ],
        answers: {
            5: "Il y a des saisons parce que la Terre tourne autour du Soleil et que, selon le moment, on reçoit plus ou moins de chaleur.",
            6: "La Terre tourne autour du Soleil. Parfois, notre endroit reçoit plus de soleil : c’est l’été. Parfois moins : c’est l’hiver.",
            7: "La Terre tourne autour du Soleil. Et elle est un peu ‘penchée’. Du coup, selon le moment de l’année, le soleil chauffe plus longtemps ou moins longtemps : ça fait les saisons.",
            8: "Les saisons viennent de la Terre qui tourne autour du Soleil avec un axe légèrement incliné. Cela change la durée et la force du soleil selon les mois, donc la température."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine 4 cases : printemps, été, automne, hiver. Dans chaque case, dessine un arbre et un vêtement que tu porterais."
        }
    },
    {
        id: "q007",
        question: "Pourquoi il fait froid en hiver ?",
        category: "nature",
        keywords: [
            "froid",
            "hiver",
            "soleil",
            "jours",
            "chaleur"
        ],
        answers: {
            5: "En hiver, le Soleil chauffe moins notre endroit. Alors l’air et la Terre gardent moins de chaleur, et on a froid.",
            6: "En hiver, les journées sont plus courtes et le Soleil est moins haut dans le ciel. Il chauffe moins, donc il fait plus froid.",
            7: "Comme la Terre est inclinée, en hiver notre région reçoit moins de soleil et pendant moins longtemps. La chaleur a du mal à rester, donc il fait froid.",
            8: "En hiver, le soleil éclaire moins longtemps et avec moins de force. Le sol se réchauffe moins et l’air se refroidit davantage : c’est pour ça qu’il fait froid."
        },
        activity: {
            type: "observation",
            prompt: "Note l’heure à laquelle il fait nuit pendant une semaine. Compare avec ce que tu sais de l’été : est-ce que les jours sont plus courts ?"
        }
    },
    {
        id: "q008",
        question: "Pourquoi la neige est blanche ?",
        category: "nature",
        keywords: [
            "neige",
            "blanche",
            "glace",
            "lumiere",
            "cristaux"
        ],
        answers: {
            5: "La neige est faite de plein de petits cristaux. Ils renvoient la lumière, et ça fait blanc.",
            6: "Chaque flocon est un petit cristal de glace. Comme il y en a beaucoup, ils renvoient toutes les couleurs de la lumière, et on voit du blanc.",
            7: "La lumière du soleil a plusieurs couleurs. Les cristaux de neige renvoient toutes ces couleurs mélangées, et notre œil voit ça comme du blanc.",
            8: "Les flocons contiennent beaucoup de petits morceaux de glace et d’air. Ils diffusent la lumière dans toutes les directions, ce qui mélange les couleurs et donne une impression de blanc."
        },
        activity: {
            type: "experience",
            prompt: "Regarde de la neige (ou de la glace pilée) de près : vois-tu des petits ‘brillants’ ? Compare avec un glaçon transparent."
        }
    },
    {
        id: "q009",
        question: "Pourquoi l’arc-en-ciel a plusieurs couleurs ?",
        category: "nature",
        keywords: [
            "arc",
            "ciel",
            "couleurs",
            "pluie",
            "soleil"
        ],
        answers: {
            5: "Quand il y a du soleil et de la pluie, la lumière traverse les gouttes. Les gouttes la découpent en plusieurs couleurs : ça fait un arc-en-ciel.",
            6: "La lumière du soleil entre dans les gouttes de pluie. Elle change un peu de direction et se sépare en couleurs, qu’on voit comme un arc.",
            7: "Les gouttes de pluie agissent comme de minuscules prismes. Elles séparent la lumière du soleil en plusieurs couleurs, et on voit un arc-en-ciel.",
            8: "Quand la lumière du soleil traverse puis ressort d’une goutte, elle se décompose en couleurs. Avec beaucoup de gouttes, cela forme un arc coloré dans le ciel."
        },
        activity: {
            type: "experience",
            prompt: "Avec un adulte, essaie de créer un mini arc-en-ciel : un jet d’eau au soleil ou un verre d’eau près d’une fenêtre. Observe les couleurs."
        }
    },
    {
        id: "q010",
        question: "Pourquoi les volcans crachent du feu ?",
        category: "nature",
        keywords: [
            "volcan",
            "lave",
            "montagne",
            "chaud",
            "terre"
        ],
        answers: {
            5: "Sous la Terre, il y a des roches très très chaudes. Parfois, elles sortent par un trou de la montagne : c’est la lave.",
            6: "Dans la Terre, certaines roches sont tellement chaudes qu’elles deviennent comme une pâte. Quand ça remonte et sort, on voit de la lave, qui brille comme du feu.",
            7: "La Terre est très chaude à l’intérieur. Parfois, la pression pousse de la roche fondue vers le haut. Quand elle sort, c’est la lave : elle est si chaude qu’elle brille.",
            8: "À l’intérieur de la Terre, la chaleur peut faire fondre des roches. La pression peut les faire remonter. En sortant, la lave est très chaude et lumineuse, ce qui ressemble à du feu."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine une coupe de volcan : la montagne, le cratère et le ‘chemin’ de la lave. Ajoute une légende avec tes mots."
        }
    },
    {
        id: "q011",
        question: "Pourquoi la terre tremble parfois ?",
        category: "nature",
        keywords: [
            "tremblement",
            "terre",
            "secousse",
            "plaques",
            "sol"
        ],
        answers: {
            5: "Parfois, le sol bouge un petit peu et se cognent, et ça fait trembler la maison.",
            6: "Le sol peut trembler quand de grandes parties de la Terre bougent. Ça fait une secousse qu’on peut sentir.",
            7: "La Terre est faite de grandes plaques. Parfois elles bougent un peu et libèrent de l’énergie : le sol tremble, c’est un tremblement de terre.",
            8: "Sous nos pieds, il y a de grandes plaques qui peuvent bouger. Quand elles glissent ou se coincent puis se relâchent, l’énergie se propage et fait trembler le sol."
        },
        activity: {
            type: "mini-defi",
            prompt: "Pose des cubes en tour. Tapote doucement la table : que se passe-t-il si tu tapotes plus fort ? (Doucement et avec un adulte si besoin.)"
        }
    },
    {
        id: "q012",
        question: "Pourquoi les montagnes sont pointues ?",
        category: "nature",
        keywords: [
            "montagnes",
            "pointues",
            "roches",
            "pluie",
            "temps"
        ],
        answers: {
            5: "Les montagnes changent avec le temps. La pluie et le vent enlèvent un peu de roche, et ça peut les rendre pointues.",
            6: "Certaines montagnes ont été poussées vers le haut. Ensuite, la pluie, la neige et le vent les ‘sculptent’, et ça peut faire des pointes.",
            7: "Les montagnes se forment quand la Terre pousse des roches vers le haut. Puis elles s’usent avec la pluie, le vent et la glace. Cette usure peut créer des sommets pointus.",
            8: "Les montagnes naissent de mouvements de la Terre, puis l’érosion (pluie, vent, gel) les façonne. Selon les roches et l’usure, on obtient des crêtes et des sommets pointus."
        },
        activity: {
            type: "experience",
            prompt: "Fais une ‘montagne’ de sable ou de farine. Souffle doucement dessus : vois-tu des pentes et parfois une pointe qui se forme ?"
        }
    },
    {
        id: "q013",
        question: "Pourquoi la nuit est noire ?",
        category: "nature",
        keywords: [
            "nuit",
            "noire",
            "soleil",
            "terre",
            "ombre"
        ],
        answers: {
            5: "La nuit, notre côté de la Terre n’est plus éclairé par le Soleil. Sans sa lumière, tout paraît sombre.",
            6: "La Terre tourne. Quand notre endroit est tourné loin du Soleil, on est dans l’ombre : c’est la nuit, et c’est noir.",
            7: "Comme la Terre tourne, on passe du côté éclairé (jour) au côté dans l’ombre (nuit). Sans lumière du soleil, le ciel devient sombre.",
            8: "La nuit arrive quand notre région est tournée à l’opposé du Soleil. Sans lumière directe, le ciel paraît noir, même si des étoiles restent visibles."
        },
        activity: {
            type: "observation",
            prompt: "Avec un adulte, observe le ciel une nuit claire. Combien d’étoiles peux-tu compter en 30 secondes ?"
        }
    },
    {
        id: "q014",
        question: "Pourquoi il y a des nuages ?",
        category: "nature",
        keywords: [
            "nuages",
            "ciel",
            "eau",
            "vapeur",
            "gouttes"
        ],
        answers: {
            5: "Les nuages sont faits de plein de petites gouttes d’eau (ou de glace) qui flottent dans le ciel.",
            6: "Quand de l’eau monte dans l’air et refroidit, elle devient de minuscules gouttes. Beaucoup de gouttes ensemble, ça fait un nuage.",
            7: "L’eau peut monter dans l’air sous forme invisible. Plus haut, l’air est plus froid, alors l’eau se transforme en petites gouttes : c’est un nuage.",
            8: "L’eau s’évapore puis, en refroidissant en altitude, elle se condense en micro-gouttelettes (ou cristaux). Ce groupe de minuscules particules forme les nuages."
        },
        activity: {
            type: "dessin",
            prompt: "Avec un adulte, regarde les nuages : vois-tu des formes (animal, objet) ? Dessine-en une et donne-lui un nom."
        }
    },
    {
        id: "q015",
        question: "Pourquoi l’eau gèle ?",
        category: "nature",
        keywords: [
            "eau",
            "gele",
            "glace",
            "froid",
            "temperature"
        ],
        answers: {
            5: "Quand il fait très froid, l’eau devient dure : elle se transforme en glace.",
            6: "Si l’eau perd beaucoup de chaleur, elle change d’état et devient de la glace. C’est ce qu’on appelle ‘geler’.",
            7: "Quand l’eau est assez froide, ses petites parties bougent moins et se rangent. Alors elle devient solide : de la glace.",
            8: "En dessous d’une certaine température, l’eau perd de l’énergie : ses particules bougent moins et s’organisent, ce qui la rend solide (glace)."
        },
        activity: {
            type: "observation",
            prompt: "Mets un petit gobelet d’eau au congélateur (avec un adulte). Regarde toutes les 30 minutes : quand devient-il de la glace ?"
        }
    },
    {
        id: "q016",
        question: "Pourquoi l’eau bout ?",
        category: "nature",
        keywords: [
            "eau",
            "bout",
            "chaud",
            "vapeur",
            "bulles"
        ],
        answers: {
            5: "Quand l’eau chauffe beaucoup, elle fait des bulles et se transforme en vapeur : c’est bouillir.",
            6: "Quand l’eau est très chaude, elle change et devient un gaz invisible qu’on appelle vapeur. Les bulles montrent que ça bouille.",
            7: "En chauffant, l’eau bouge de plus en plus vite. À un moment, elle se transforme en vapeur et forme des bulles : c’est l’ébullition.",
            8: "Quand l’eau atteint une température très élevée, elle passe à l’état gazeux. Les bulles sont de la vapeur qui se forme dans l’eau puis remonte."
        },
        activity: {
            type: "observation",
            prompt: "Avec un adulte, observe une casserole qui chauffe : vois la petite vapeur, puis les bulles. Décris ce que tu remarques."
        }
    },
    {
        id: "q017",
        question: "Pourquoi les plantes ont besoin d’eau ?",
        category: "nature",
        keywords: [
            "plantes",
            "eau",
            "racines",
            "grandir",
            "feuilles"
        ],
        answers: {
            5: "Les plantes boivent avec leurs racines. L’eau les aide à grandir et à rester en forme.",
            6: "L’eau aide la plante à transporter ce dont elle a besoin dans sa tige et ses feuilles. Sans eau, elle se fatigue et se fane.",
            7: "Les plantes utilisent l’eau pour vivre, grandir et fabriquer leur nourriture avec la lumière. L’eau circule depuis les racines jusqu’aux feuilles.",
            8: "L’eau sert à transporter des nutriments, garder la plante ‘gonflée’ et aider ses feuilles à fonctionner. Sans eau, la plante se dessèche et ne peut plus bien grandir."
        },
        activity: {
            type: "experience",
            prompt: "Arrose une plante puis observe ses feuilles. Si tu peux, compare avec une feuille un peu fanée (sans abîmer la plante)."
        }
    },
    {
        id: "q018",
        question: "Pourquoi les fleurs sentent bon ?",
        category: "nature",
        keywords: [
            "fleurs",
            "odeur",
            "parfum",
            "abeilles",
            "insectes"
        ],
        answers: {
            5: "Les fleurs font une odeur pour attirer les insectes, comme les abeilles. Les insectes les aident ensuite.",
            6: "Le parfum des fleurs sert souvent à appeler les insectes. Comme ça, les insectes viennent et aident les fleurs à se reproduire.",
            7: "Beaucoup de fleurs sentent bon pour attirer des insectes. En visitant la fleur, l’insecte transporte du pollen, ce qui aide la plante à faire des graines.",
            8: "L’odeur est un ‘message’ pour attirer des insectes utiles. Quand ils passent de fleur en fleur, ils transportent le pollen, ce qui permet à la plante de former des graines."
        },
        activity: {
            type: "observation",
            prompt: "Sens deux fleurs différentes (ou deux herbes aromatiques). Quelle odeur est la plus forte ? Décris-la avec 3 mots."
        }
    },
    {
        id: "q019",
        question: "Pourquoi il y a des vagues ?",
        category: "nature",
        keywords: [
            "vagues",
            "mer",
            "vent",
            "eau",
            "plage"
        ],
        answers: {
            5: "Les vagues arrivent souvent quand le vent pousse l’eau. L’eau bouge et fait des bosses qui avancent.",
            6: "Le vent souffle sur la mer et pousse la surface de l’eau. Ça fait des vagues qui se déplacent jusqu’à la plage.",
            7: "Le vent donne de l’énergie à la surface de l’eau. Cette énergie forme des vagues qui voyagent. Près de la plage, elles se cassent.",
            8: "Le vent transmet de l’énergie à l’eau en surface, créant des ondulations qui deviennent des vagues. En arrivant en zone peu profonde, la vague change et finit par déferler."
        },
        activity: {
            type: "experience",
            prompt: "Dans une bassine d’eau, souffle doucement à la surface. Observe les petites vagues. Puis fais une vague avec ta main : est-ce pareil ?"
        }
    },
    {
        id: "q020",
        question: "Pourquoi la terre est ronde ?",
        category: "nature",
        keywords: [
            "terre",
            "ronde",
            "planete",
            "espace",
            "boule"
        ],
        answers: {
            5: "La Terre est ronde comme une balle géante. C’est une planète, et beaucoup de planètes sont rondes.",
            6: "La Terre est ronde parce que, quand quelque chose est très grand, ça a tendance à se mettre en forme de boule.",
            7: "La Terre est ronde parce que sa matière ‘tire’ vers le centre. Avec le temps, ça forme une boule, comme une grosse balle.",
            8: "Quand une planète est très grande, la matière est attirée vers son centre. Cela donne une forme presque ronde, comme une sphère."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine la Terre comme une boule. Ajoute où tu penses que se trouvent la mer, les continents et les nuages."
        }
    },
    {
        id: "q021",
        question: "Pourquoi les chats ronronnent ?",
        category: "animaux",
        keywords: [
            "chats",
            "ronronnent",
            "bruit",
            "content",
            "vibration"
        ],
        answers: {
            5: "Les chats ronronnent souvent quand ils sont contents et qu’on leur fait des câlins.",
            6: "Le chat fait ce bruit spécial pour dire qu’il se sent bien, mais parfois aussi pour se rassurer s’il a peur.",
            7: "Le ronronnement est une petite vibration dans la gorge du chat. Il l’utilise pour montrer qu’il est heureux ou pour se calmer.",
            8: "Les chats font vibrer leur gorge pour communiquer. C’est souvent signe de plaisir, mais cela peut aussi les aider à guérir ou à se détendre."
        },
        activity: {
            type: "observation",
            prompt: "Demande la permission au maître du chat. si tu connais un chat, écoute-le quand il est calme. Pose doucement ta main sur son dos : sens-tu la vibration ?"
        }
    },
    {
        id: "q022",
        question: "Pourquoi les chiens aboient ?",
        category: "animaux",
        keywords: [
            "chiens",
            "aboient",
            "bruit",
            "parler",
            "garder"
        ],
        answers: {
            5: "Le chien aboie pour parler. Il dit ‘Bonjour’, ‘J’ai faim’ ou ‘Attention’ !",
            6: "C’est la façon dont le chien communique. Il peut aboyer pour appeler ses amis, prévenir d’un danger ou juste pour jouer.",
            7: "Les chiens aboient pour exprimer ce qu’ils ressentent : la joie, la peur ou l’envie de prévenir leur maître que quelqu’un arrive.",
            8: "L’aboiement est le langage du chien. Il change de son selon le message : aboiement aigu pour le jeu, grave pour la garde ou l’alerte."
        },
        activity: {
            type: "mini-defi",
            prompt: "Ne caresse jamais un chien sans demander à l'adulte. essaie d’imiter un chien qui est content, puis un chien qui monte la garde. Est-ce que tu fais le même bruit ?"
        }
    },
    {
        id: "q023",
        question: "Pourquoi les oiseaux volent ?",
        category: "animaux",
        keywords: [
            "oiseaux",
            "volent",
            "ailes",
            "air",
            "plumes"
        ],
        answers: {
            5: "Les oiseaux volent grâce à leurs ailes. Ils battent des ailes pour monter dans le ciel.",
            6: "Ils ont des ailes légères et des plumes qui s’appuient sur l’air. C’est comme ça qu’ils peuvent voyager partout.",
            7: "Leur corps est très léger et leurs ailes sont faites pour planer sur l’air. En battant des ailes, ils poussent l’air et montent.",
            8: "Les oiseaux ont des os creux (légers) et des ailes aérodynamiques. Ils utilisent la force de l’air pour décoller et se diriger."
        },
        activity: {
            type: "observation",
            prompt: "Demande à un adulte de t'accompagner dehors. regarde un oiseau dehors. Est-ce qu’il bat tout le temps des ailes ou est-ce qu’il plane parfois sans bouger ?"
        }
    },
    {
        id: "q024",
        question: "Pourquoi les poissons vivent dans l’eau ?",
        category: "animaux",
        keywords: [
            "poissons",
            "eau",
            "nagettes",
            "branchies",
            "respirer"
        ],
        answers: {
            5: "Les poissons ne peuvent pas respirer l’air comme nous. Ils respirent l’eau, alors ils restent dedans.",
            6: "Ils ont des branchies sur le côté de la tête. Ça leur permet de respirer sous l’eau, mais pas à l’air libre.",
            7: "Au lieu de poumons, les poissons ont des branchies. Elles filtrent l’air qui est caché dans l’eau. Sur terre, ils ne pourraient pas respirer.",
            8: "Les poissons sont adaptés au milieu aquatique. Leurs branchies capturent l’oxygène dissous dans l’eau. Hors de l’eau, ces organes ne fonctionnent pas."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un poisson avec ses écailles et ses nageoires. N’oublie pas les petites fentes (branchies) pour respirer !"
        }
    },
    {
        id: "q025",
        question: "Pourquoi les vaches font “meuh” ?",
        category: "animaux",
        keywords: [
            "vaches",
            "meuh",
            "veau",
            "parler",
            "ferme"
        ],
        answers: {
            5: "C’est leur façon de parler. La maman vache fait ‘meuh’ pour appeler son petit veau.",
            6: "La vache beugle pour parler aux autres vaches. Elle dit où elle est ou si elle a besoin de quelque chose.",
            7: "Les vaches vivent en groupe. Le ‘meuh’ sert à garder le contact, surtout entre la mère et le petit, ou pour dire qu’elles ont faim.",
            8: "C’est un moyen de communication social. Le meuglement permet de localiser le troupeau, d’alerter ou d’appeler le veau pour qu’il vienne manger."
        },
        activity: {
            type: "mini-defi",
            prompt: "Fais le ‘meuh’ le plus long possible sans reprendre ta respiration. Chronomètre-toi !"
        }
    },
    {
        id: "q026",
        question: "Pourquoi les animaux dorment ?",
        category: "animaux",
        keywords: [
            "dormir",
            "repos",
            "fatigue",
            "energie",
            "nuit"
        ],
        answers: {
            5: "Comme toi, les animaux se fatiguent. Ils dorment pour reprendre des forces pour jouer et manger demain.",
            6: "Dormir permet à leur corps de se reposer et de réparer ce qui est fatigué. C’est indispensable pour vivre.",
            7: "Pendant le sommeil, le corps se répare et le cerveau range les souvenirs. Tous les animaux ont besoin de ce moment de repos.",
            8: "Le sommeil est vital pour récupérer de l’énergie, grandir et mémoriser ce qu’ils ont appris (comme chasser ou trouver leur chemin)."
        },
        activity: {
            type: "observation",
            prompt: "Avec un adulte, si tu as un animal (ou une peluche), prépare-lui un petit coin douillet pour dormir. Est-ce qu’il se met en boule ?"
        }
    },
    {
        id: "q027",
        question: "Pourquoi certains animaux hibernent ?",
        category: "animaux",
        keywords: [
            "hibernent",
            "froid",
            "hiver",
            "dormir",
            "manger"
        ],
        answers: {
            5: "En hiver, il fait trop froid et il n’y a plus assez à manger. Alors ils dorment tout l’hiver en attendant le soleil.",
            6: "Ils s’endorment profondément pour économiser leur énergie. Comme ça, ils n’ont pas besoin de chercher de la nourriture dans le froid.",
            7: "L’hiver, la nourriture est rare. Pour survivre, certains animaux ralentissent leur cœur et dorment plusieurs mois : c’est l’hibernation.",
            8: "L’hibernation est une stratégie de survie. Le corps fonctionne au ralenti pour utiliser très peu d’énergie jusqu’au retour du printemps."
        },
        activity: {
            type: "dessin",
            prompt: "Demande à un adulte de t'accompagner dehors. dessine un ours ou un hérisson qui dort bien au chaud dans sa grotte ou son terrier pendant qu’il neige dehors."
        }
    },
    {
        id: "q028",
        question: "Pourquoi les chats aiment les cartons ?",
        category: "animaux",
        keywords: [
            "chats",
            "cartons",
            "cachette",
            "chaud",
            "jeu"
        ],
        answers: {
            5: "Les chats aiment se cacher. Dans un carton, ils se sentent en sécurité et bien au chaud.",
            6: "Le carton est une super cachette pour jouer à l’attaque, et c’est une petite maison où personne ne les embête.",
            7: "Les chats sont des chasseurs qui aiment se cacher pour observer. Le carton est aussi isolant, donc il y fait bon.",
            8: "Le carton offre un refuge sécurisant et chaud. Cela réduit leur stress et leur permet d’observer leur environnement sans être vus."
        },
        activity: {
            type: "experience",
            prompt: "Demande la permission au maître du chat. si tu as un chat, pose un carton vide par terre. Attends un peu… va-t-il rentrer dedans ?"
        }
    },
    {
        id: "q029",
        question: "Pourquoi les lapins ont de grandes oreilles ?",
        category: "animaux",
        keywords: [
            "lapins",
            "oreilles",
            "entendre",
            "bruit",
            "danger"
        ],
        answers: {
            5: "C’est pour entendre très bien ! Si un loup arrive, le lapin l’entend vite et peut se sauver.",
            6: "Leurs grandes oreilles fonctionnent comme des antennes. Elles captent tous les petits bruits pour éviter les dangers.",
            7: "Elles servent à mieux entendre les prédateurs de loin. Elles aident aussi le lapin à se rafraîchir quand il fait chaud.",
            8: "L’ouïe du lapin est très fine grâce à ses pavillons géants qui captent les sons. De plus, les oreilles évacuent la chaleur du corps."
        },
        activity: {
            type: "mini-defi",
            prompt: "Mets tes mains derrière tes oreilles en les courbant vers l’avant. Écoute les bruits : entends-tu mieux ?"
        }
    },
    {
        id: "q030",
        question: "Pourquoi les girafes ont un long cou ?",
        category: "animaux",
        keywords: [
            "girafes",
            "cou",
            "arbres",
            "feuilles",
            "manger"
        ],
        answers: {
            5: "C’est pour manger les feuilles tout en haut des arbres, là où les autres animaux ne peuvent pas aller.",
            6: "Avec leur long cou, elles attrapent les meilleures feuilles au sommet des arbres. C’est pratique pour se nourrir !",
            7: "Cela leur permet d’atteindre les branches hautes que les autres ne mangent pas. C’est aussi utile pour voir les lions arriver de loin.",
            8: "Leur long cou est une adaptation pour se nourrir en hauteur (compétition pour la nourriture) et surveiller l’horizon contre les prédateurs."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine une girafe à côté d’un arbre. Fais son cou très long pour qu’elle croque la plus haute feuille."
        }
    },
    {
        id: "q031",
        question: "Pourquoi les lions ont une crinière ?",
        category: "animaux",
        keywords: [
            "lions",
            "criniere",
            "poils",
            "roi",
            "fort"
        ],
        answers: {
            5: "Seuls les papas lions ont une crinière. Ça les rend gros et forts pour faire peur aux autres.",
            6: "La crinière protège leur cou quand ils se battent. Et plus elle est belle, plus ils ont l’air de chefs.",
            7: "Elle sert d’armure autour du cou lors des combats. Elle montre aussi aux autres lions qu’ils sont en bonne santé.",
            8: "C’est un signe de force et de santé (dimorphisme sexuel). Elle protège le cou et impressionne les rivaux ou les lionnes."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine une tête de lion. Fais-lui une énorme crinière avec plein de traits de crayon tout autour !"
        }
    },
    {
        id: "q032",
        question: "Pourquoi les serpents n’ont pas de pattes ?",
        category: "animaux",
        keywords: [
            "serpents",
            "pattes",
            "ramper",
            "glisser",
            "sol"
        ],
        answers: {
            5: "Les serpents n’ont pas besoin de pattes. Ils glissent sur leur ventre, et ça va très vite !",
            6: "Leur corps est fait pour ramper. Ils peuvent se faufiler dans des petits trous où ceux avec des pattes seraient coincés.",
            7: "Il y a très longtemps, leurs ancêtres avaient des pattes, mais elles ont disparu car ramper était plus pratique pour eux.",
            8: "L’évolution leur a fait perdre leurs pattes pour mieux glisser dans les terriers et les herbes. Leur corps tout entier est un grand muscle."
        },
        activity: {
            type: "mini-defi",
            prompt: "Allonge-toi par terre sur le ventre. Essaie d’avancer sans utiliser tes bras ni tes jambes, juste en onduant !"
        }
    },
    {
        id: "q033",
        question: "Pourquoi les insectes ont six pattes ?",
        category: "animaux",
        keywords: [
            "insectes",
            "pattes",
            "marcher",
            "equilibre",
            "corps"
        ],
        answers: {
            5: "C’est leur famille ! Tous les insectes ont six pattes. Les araignées en ont huit, ce ne sont pas des insectes.",
            6: "Six pattes, c’est très stable. Ils ne tombent jamais. C’est la règle pour être un insecte.",
            7: "C’est ce qui définit un insecte. Avec 6 pattes, ils peuvent marcher partout, même la tête en bas au plafond.",
            8: "Les insectes sont définis par leur corps en 3 parties et leurs 6 pattes. Cela leur offre une stabilité parfaite pour se déplacer sur toutes les surfaces."
        },
        activity: {
            type: "observation",
            prompt: "Demande à un adulte de t'accompagner dehors. cherche une petite bête dehors (fourmi ou gendarme). Compte ses pattes. S’il y en a 6, c’est un insecte !"
        }
    },
    {
        id: "q034",
        question: "Pourquoi les abeilles font du miel ?",
        category: "animaux",
        keywords: [
            "abeilles",
            "miel",
            "fleurs",
            "hiver",
            "manger"
        ],
        answers: {
            5: "Elles fabriquent du miel pour avoir à manger pendant l’hiver, quand il n’y a plus de fleurs.",
            6: "Le miel, c’est leur réserve de nourriture. Elles le gardent dans la ruche pour nourrir les bébés et survivre au froid.",
            7: "Elles récoltent le nectar des fleurs et le transforment en miel. C’est un aliment qui se conserve très longtemps pour toute la colonie.",
            8: "Le miel est une source d’énergie stockable. Il permet à la ruche de se nourrir pendant les saisons où les fleurs ne produisent plus de nectar."
        },
        activity: {
            type: "experience",
            prompt: "Goûte une petite cuillère de miel. C’est sucré ? Remercie les abeilles pour leur travail !"
        }
    },
    {
        id: "q035",
        question: "Pourquoi les fourmis travaillent ensemble ?",
        category: "animaux",
        keywords: [
            "fourmis",
            "ensemble",
            "equipe",
            "reine",
            "nid"
        ],
        answers: {
            5: "Toutes seules, elles sont trop petites. Ensemble, elles peuvent porter de grosses miettes et construire une grande maison.",
            6: "Elles ont chacune un métier : certaines gardent les bébés, d’autres cherchent à manger. C’est une grande équipe.",
            7: "Les fourmis vivent en colonie. Pour que la fourmilière survive, il faut s’entraider. L’union fait la force !",
            8: "C’est une organisation sociale. Chacune a un rôle (ouvrière, soldat, reine) pour assurer la survie et la protection de tout le groupe."
        },
        activity: {
            type: "observation",
            prompt: "Avec un adulte, trouve une fourmilière. Regarde les fourmis se croiser. On dirait qu’elles se font des bisous, mais en fait elles se parlent !"
        }
    },
    {
        id: "q036",
        question: "Pourquoi les dauphins sautent ?",
        category: "animaux",
        keywords: [
            "dauphins",
            "sautent",
            "jouer",
            "respirer",
            "eau"
        ],
        answers: {
            5: "Les dauphins adorent jouer ! Ils sautent aussi pour respirer l’air ou pour voir ce qu’il y a au loin.",
            6: "Ils sautent souvent pour s’amuser avec leurs amis. Ça leur permet aussi d’avancer plus vite en sortant de l’eau.",
            7: "C’est un mélange de jeu, de communication (le ‘plouf’ fait du bruit) et d’économie d’énergie pour nager vite.",
            8: "Sauter leur permet de communiquer, de se débarrasser des parasites, de voir au-dessus de l’eau et de nager plus efficacement."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un dauphin qui saute très haut au-dessus des vagues. Ajoute un soleil qui sourit."
        }
    },
    {
        id: "q037",
        question: "Pourquoi les pingouins ne volent pas ?",
        category: "animaux",
        keywords: [
            "pingouins",
            "volent",
            "nager",
            "eau",
            "ailes"
        ],
        answers: {
            5: "Leurs ailes sont devenues comme des nageoires. Ils ne volent pas dans le ciel, mais ils ‘volent’ sous l’eau !",
            6: "Ils vivent beaucoup dans l’eau. Leurs ailes sont trop petites pour l’air, mais parfaites pour nager très vite.",
            7: "Avec le temps, ils se sont adaptés à l’océan. Leurs os sont lourds pour plonger, donc ils sont trop lourds pour s’envoler.",
            8: "L’évolution les a spécialisés pour la nage (corps hydrodynamique, os denses). Ils sont d’excellents nageurs mais de mauvais planeurs."
        },
        activity: {
            type: "mini-defi",
            prompt: "Marche comme un pingouin : les bras collés au corps, les pieds en canard, et dondine-toi !"
        }
    },
    {
        id: "q038",
        question: "Pourquoi les oiseaux chantent ?",
        category: "animaux",
        keywords: [
            "oiseaux",
            "chantent",
            "matin",
            "territoire",
            "amoureux"
        ],
        answers: {
            5: "Ils chantent pour dire ‘C’est ma maison !’ ou pour trouver un amoureux.",
            6: "Le chant sert à parler aux autres. Le matin, ils disent qu’ils sont réveillés et que leur territoire est pris.",
            7: "C’est surtout les mâles qui chantent. Ils défendent leur territoire et essaient de séduire une femelle.",
            8: "Le chant est un signal sonore complexe. Il délimite le territoire sans bagarre et sert à attirer un partenaire pour la reproduction."
        },
        activity: {
            type: "observation",
            prompt: "Avec un adulte, ouvre la fenêtre le matin et écoute. Essaie de repérer deux chants d’oiseaux différents."
        }
    },
    {
        id: "q039",
        question: "Pourquoi les poissons ont des écailles ?",
        category: "animaux",
        keywords: [
            "poissons",
            "ecailles",
            "peau",
            "protection",
            "glisser"
        ],
        answers: {
            5: "Les écailles sont comme une armure. Elles protègent le poisson et l’aident à glisser dans l’eau.",
            6: "C’est leur peau spéciale. Les écailles sont dures pour éviter les bobos, et lisses pour bien nager.",
            7: "Elles se chevauchent comme les tuiles d’un toit. Ça protège le corps tout en le laissant souple pour bouger.",
            8: "Les écailles offrent une protection physique (contre les chocs et parasites) et facilitent l’hydrodynamisme (glisse) dans l’eau."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un gros poisson et fais ses écailles en dessinant plein de petits ponts (ou des ‘U’) sur son corps."
        }
    },
    {
        id: "q040",
        question: "Pourquoi les animaux ont une queue ?",
        category: "animaux",
        keywords: [
            "queue",
            "equilibre",
            "mouches",
            "parler",
            "animaux"
        ],
        answers: {
            5: "Ça dépend ! Le singe s’accroche, la vache chasse les mouches, et le chien montre qu’il est content.",
            6: "Chaque queue a son utilité : garder l’équilibre pour le chat, nager pour le poisson ou se couvrir pour l’écureuil.",
            7: "La queue est un outil. Elle sert de gouvernail, de main, de couverture ou de signal pour parler aux autres.",
            8: "C’est un membre polyvalent. Équilibre (kangourou), communication (chien), préhension (singe) ou chasse-mouches (cheval)."
        },
        activity: {
            type: "mini-defi",
            prompt: "Imagine que tu as une queue. À quoi te servirait-elle ? À t’accrocher aux arbres ou à chasser les moustiques ?"
        }
    },
    {
        id: "q041",
        question: "Pourquoi on dort ?",
        category: "corps",
        keywords: [
            "dormir",
            "fatigue",
            "nuit",
            "reve",
            "energie"
        ],
        answers: {
            5: "Tu dors pour donner de l’énergie à ton corps. C’est comme recharger une batterie pour jouer demain.",
            6: "Ton corps et ton cerveau ont besoin de repos. Pendant que tu dors, tu grandis et tu répares tes forces.",
            7: "Le sommeil sert à récupérer de la fatigue physique. C’est aussi le moment où ton cerveau trie tout ce que tu as appris la journée.",
            8: "C’est une fonction vitale. Pendant le sommeil, le corps se régénère, les hormones de croissance travaillent, et le cerveau mémorise les informations."
        },
        activity: {
            type: "mini-defi",
            prompt: "Ce soir, essaie de te souvenir de ta journée juste avant de dormir. C’est le meilleur moyen de faire de beaux rêves."
        }
    },
    {
        id: "q042",
        question: "Pourquoi on rêve ?",
        category: "corps",
        keywords: [
            "reve",
            "dormir",
            "cerveau",
            "histoire",
            "nuit"
        ],
        answers: {
            5: "Les rêves sont des histoires que ton cerveau invente pendant que tu dors. Parfois c’est drôle, parfois bizarre !",
            6: "Quand tu dors, ton cerveau continue de travailler. Il mélange tes souvenirs et ton imagination, et ça fait des rêves.",
            7: "On ne sait pas exactement, mais cela aiderait le cerveau à ranger les souvenirs et les émotions de la journée.",
            8: "Les rêves surviennent surtout pendant le sommeil profond (paradoxal). Le cerveau traite les informations et les émotions, créant ces scénarios imaginaires."
        },
        activity: {
            type: "discussion",
            prompt: "Raconte ton rêve le plus drôle à tes parents. S’ils s’en souviennent, demande-leur de raconter le leur."
        }
    },
    {
        id: "q043",
        question: "Pourquoi on mange ?",
        category: "corps",
        keywords: [
            "manger",
            "faim",
            "energie",
            "grandir",
            "ventre"
        ],
        answers: {
            5: "On mange pour avoir de la force pour courir et jouer. Si on ne mange pas, on est tout raplapla.",
            6: "La nourriture est le carburant de ton corps. Elle te donne de l’énergie et t’aide à grandir et à ne pas tomber malade.",
            7: "Ton corps dépense de l’énergie même quand tu ne bouges pas (pour respirer, penser). Manger apporte cette énergie et les vitamines nécessaires.",
            8: "Les aliments apportent les nutriments (protéines, vitamines) et les calories dont le corps a besoin pour fonctionner, se construire et se réparer."
        },
        activity: {
            type: "observation",
            prompt: "Regarde ton assiette. Vois-tu des couleurs différentes ? Essaie de manger un aliment de chaque couleur."
        }
    },
    {
        id: "q044",
        question: "Pourquoi on respire ?",
        category: "corps",
        keywords: [
            "respirer",
            "air",
            "poumons",
            "vivre",
            "oxygene"
        ],
        answers: {
            5: "On respire pour faire entrer de l’air dans notre corps. L’air est magique, il nous fait vivre !",
            6: "L’air contient de l’oxygène. Ton corps en a besoin tout le temps pour fonctionner, alors tes poumons le respirent.",
            7: "On respire pour apporter de l’oxygène à notre sang. Le sang le distribue ensuite partout dans le corps pour qu’il fonctionne.",
            8: "La respiration permet d’absorber l’oxygène (indispensable aux cellules) et de rejeter le gaz carbonique (déchet du corps). C’est le moteur de la vie."
        },
        activity: {
            type: "experience",
            prompt: "Pose ta main sur ta poitrine. Respire fort : sens-tu ta cage thoracique qui se gonfle comme un ballon ?"
        }
    },
    {
        id: "q045",
        question: "Pourquoi on a besoin de boire ?",
        category: "corps",
        keywords: [
            "boire",
            "eau",
            "soif",
            "vivre",
            "corps"
        ],
        answers: {
            5: "Parce que tu es fait d’eau ! Comme une plante, tu dois boire pour ne pas sécher.",
            6: "Ton corps est rempli d’eau. Tu en perds quand tu fais pipi ou que tu transpires, alors il faut en remettre.",
            7: "L’eau est essentielle pour que ton sang circule et que ton cerveau marche bien. Sans eau, on se sent très vite fatigué.",
            8: "Notre corps est composé à 60% d’eau. L’eau transporte les nutriments, régule la température et élimine les déchets. Il faut constamment renouveler le stock."
        },
        activity: {
            type: "mini-defi",
            prompt: "Bois un grand verre d’eau. Imagine le chemin de l’eau qui descend dans ton corps jusqu’à tes orteils !"
        }
    },
    {
        id: "q046",
        question: "Pourquoi on a un cœur ?",
        category: "corps",
        keywords: [
            "coeur",
            "battre",
            "sang",
            "pompe",
            "vie"
        ],
        answers: {
            5: "Le cœur est un muscle qui fait ‘boum-boum’. Il pousse le sang partout dans ton corps.",
            6: "C’est une pompe très forte. Il envoie le sang jusqu’au bout de tes doigts pour leur donner de l’énergie.",
            7: "Le cœur sert à faire circuler le sang. Le sang transporte l’oxygène et la nourriture dont tes organes ont besoin.",
            8: "Le cœur est le moteur du système sanguin. Il pompe le sang sans arrêt pour distribuer l’oxygène et les nutriments à toutes les cellules du corps."
        },
        activity: {
            type: "experience",
            prompt: "Saute sur place 10 fois. Mets la main sur ton cœur : est-ce qu’il bat plus vite qu’avant ?"
        }
    },
    {
        id: "q047",
        question: "Pourquoi on grandit ?",
        category: "corps",
        keywords: [
            "grandir",
            "taille",
            "manger",
            "dormir",
            "adulte"
        ],
        answers: {
            5: "Tu grandis pour devenir un adulte. Tes os s’allongent un tout petit peu chaque nuit.",
            6: "Ton corps fabrique de la matière pour devenir plus grand et plus fort. Manger et dormir l’aident à faire ce travail.",
            7: "C’est grâce à une hormone spéciale (l’hormone de croissance). Elle dit à tes os et tes muscles de s’allonger jusqu’à ce que tu sois adulte.",
            8: "La croissance est pilotée par le cerveau et les hormones. Les cellules se multiplient, les os s’allongent et se solidifient jusqu’à la fin de l’adolescence."
        },
        activity: {
            type: "mini-defi",
            prompt: "Demande à tes parents de mesurer ta taille et de faire une petite marque sur le mur (ou une toise). On re-vérifiera dans 6 mois !"
        }
    },
    {
        id: "q048",
        question: "Pourquoi on a des os ?",
        category: "corps",
        keywords: [
            "os",
            "squelette",
            "dur",
            "tenir",
            "debout"
        ],
        answers: {
            5: "Les os sont durs comme des bâtons à l’intérieur de toi. Ils te permettent de tenir debout.",
            6: "Sans os, on serait tout mou comme une méduse ! Ils forment ton squelette et protègent ton cœur et ton cerveau.",
            7: "Le squelette est la charpente de ton corps. Les os sont solides pour soutenir tes muscles et protéger tes organes fragiles.",
            8: "Les os structurent le corps, permettent le mouvement (avec les muscles) et protègent les organes vitaux (crâne pour le cerveau, côtes pour le cœur)."
        },
        activity: {
            type: "observation",
            prompt: "Ressens les os de tes doigts, de ton coude et de tes genoux. C’est dur, non ?"
        }
    },
    {
        id: "q049",
        question: "Pourquoi on a des muscles ?",
        category: "corps",
        keywords: [
            "muscles",
            "force",
            "bouger",
            "sport",
            "corps"
        ],
        answers: {
            5: "Les muscles servent à bouger. Quand tu cours ou que tu soulèves ton sac, c’est grâce à eux.",
            6: "Ils sont accrochés à tes os. Quand ils se contractent, ils tirent sur les os et ça te fait bouger les bras ou les jambes.",
            7: "Les muscles sont les moteurs du mouvement. Même pour sourire ou cligner des yeux, tu utilises de petits muscles !",
            8: "Les muscles permettent de transformer l’énergie en mouvement. Il y a les muscles qu’on commande (bras) et ceux qui bougent seuls (cœur)."
        },
        activity: {
            type: "experience",
            prompt: "Plie ton bras pour montrer ton biceps. Touche-le : il devient dur quand tu forces. C’est ton muscle qui travaille !"
        }
    },
    {
        id: "q050",
        question: "Pourquoi on a des cheveux ?",
        category: "corps",
        keywords: [
            "cheveux",
            "tete",
            "poils",
            "chaud",
            "froid"
        ],
        answers: {
            5: "On a des cheveux pour garder la tête au chaud, comme un bonnet naturel.",
            6: "Les cheveux protègent notre tête du froid en hiver et des coups de soleil en été.",
            7: "À la base, c’est pour protéger le crâne et le cerveau des changements de température et du soleil.",
            8: "Les cheveux sont une forme de poils qui protègent le cuir chevelu des UV, du froid et des petits chocs."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine-toi avec une coiffure rigolote et imaginaire (cheveux verts, en piques, ou très longs)."
        }
    },
    {
        id: "q051",
        question: "Pourquoi on a des dents ?",
        category: "corps",
        keywords: [
            "dents",
            "manger",
            "croquer",
            "sourire",
            "bouche"
        ],
        answers: {
            5: "Les dents servent à couper et écraser la nourriture pour pouvoir l’avaler.",
            6: "Avec tes dents, tu peux croquer une pomme et bien mâcher. C’est la première étape pour digérer.",
            7: "Elles coupent (incisives), déchirent (canines) et broient (molaires) les aliments. Elles aident aussi à bien parler.",
            8: "Les dents préparent la digestion en broyant les aliments (mastication). Elles jouent aussi un rôle important pour la parole et l’esthétique du visage."
        },
        activity: {
            type: "experience",
            prompt: "Regarde tes dents dans le miroir. Vois-tu qu’elles ont des formes différentes ? Lesquelles sont pointues ?"
        }
    },
    {
        id: "q052",
        question: "Pourquoi on perd ses dents de lait ?",
        category: "corps",
        keywords: [
            "dents",
            "lait",
            "souris",
            "tomber",
            "grandir"
        ],
        answers: {
            5: "Tes dents de bébé sont petites. Elles tombent pour laisser la place à des dents de grand, plus fortes.",
            6: "Comme ta mâchoire grandit, tu as besoin de plus grosses dents. Les dents de lait tombent quand les définitives poussent dessous.",
            7: "Les dents de lait sont temporaires. Vers 6 ans, les racines fondent et la dent tombe, poussée par la dent définitive qui est prête.",
            8: "C’est une étape naturelle de la croissance. La mâchoire s’élargit et doit accueillir des dents plus nombreuses et plus solides pour la vie d’adulte."
        },
        activity: {
            type: "discussion",
            prompt: "As-tu déjà perdu une dent ? Raconte comment c’était et si la Petite Souris est passée."
        }
    },
    {
        id: "q053",
        question: "Pourquoi on transpire ?",
        category: "corps",
        keywords: [
            "transpire",
            "chaud",
            "eau",
            "sport",
            "froid"
        ],
        answers: {
            5: "Quand tu as très chaud, ton corps fait sortir de l’eau pour te rafraîchir. C’est comme une douche intégréé !",
            6: "La transpiration, c’est de l’eau qui sort par la peau pour refroidir ton corps quand tu fais du sport ou qu’il fait chaud.",
            7: "Si ton corps chauffe trop, c’est dangereux. Alors il produit de la sueur. En séchant sur ta peau, elle emporte la chaleur.",
            8: "C’est le système de climatisation du corps (thermorégulation). L’évaporation de la sueur permet de faire baisser la température corporelle."
        },
        activity: {
            type: "experience",
            prompt: "Cours très vite pendant 2 minutes. Touche ton front : est-il un peu humide ? C’est la transpiration !"
        }
    },
    {
        id: "q054",
        question: "Pourquoi on cligne des yeux ?",
        category: "corps",
        keywords: [
            "yeux",
            "cligner",
            "fermer",
            "poussieres",
            "laver"
        ],
        answers: {
            5: "Tes paupières sont comme des essuie-glaces. Elles nettoient tes yeux et les gardent mouillés.",
            6: "On cligne pour étaler des larmes sur l’œil. Ça le lave et l’empêche de sécher, sans qu’on s’en rende compte.",
            7: "Cela sert à hydrater l’œil et à chasser les poussières. C’est un réflexe, ton cerveau le fait tout seul très souvent.",
            8: "Le clignement lubrifie la cornée avec les larmes et la protège des agressions extérieures (poussière, lumière vive). C’est un réflexe protecteur."
        },
        activity: {
            type: "mini-defi",
            prompt: "Essaie de ne pas cligner des yeux le plus longtemps possible. C’est difficile, ça pique, non ?"
        }
    },
    {
        id: "q055",
        question: "Pourquoi on éternue ?",
        category: "corps",
        keywords: [
            "eternue",
            "atchoum",
            "nez",
            "poussiere",
            "malade"
        ],
        answers: {
            5: "Atchoum ! C’est ton nez qui chasse une poussière ou un microbe qui le chatouille.",
            6: "Quand quelque chose gêne dans ton nez (poussière, poivre), ton corps l’expulse très fort en soufflant : on éternue.",
            7: "C’est un réflexe de nettoyage. L’air sort à toute vitesse pour dégager les voies respiratoires des intrus.",
            8: "L’éternuement est une expulsion réflexe et violente de l’air pour nettoyer les fosses nasales d’un irritant (allergie, virus, poussière)."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine quelqu’un qui fait un énorme ‘ATCHOUM’ avec des postillons (des petites gouttes) partout !"
        }
    },
    {
        id: "q056",
        question: "Pourquoi on bâille ?",
        category: "corps",
        keywords: [
            "baille",
            "fatigue",
            "bouche",
            "dormir",
            "cerveau"
        ],
        answers: {
            5: "On bâille quand on est fatigué ou qu’on s’ennuie. Ça aide à respirer un grand coup.",
            6: "Souvent, c’est pour réveiller un peu notre cerveau en faisant entrer beaucoup d’air frais.",
            7: "Le bâillement apporte de l’oxygène et refroidit le cerveau. C’est aussi contagieux : si tu vois quelqu’un bâiller, tu as envie de le faire !",
            8: "On bâille pour stimuler la vigilance, refroidir le cerveau ou par empathie sociale. C’est un signe de transition (vers le sommeil ou le réveil)."
        },
        activity: {
            type: "experience",
            prompt: "Fais semblant de bâiller très fort devant tes parents. Est-ce qu’ils bâillent aussi ?"
        }
    },
    {
        id: "q057",
        question: "Pourquoi on a faim ?",
        category: "corps",
        keywords: [
            "faim",
            "manger",
            "ventre",
            "gargouille",
            "energie"
        ],
        answers: {
            5: "C’est ton ventre qui envoie un message à ton cerveau pour dire ‘Hé, je suis vide, il faut remettre de l’essence !’.",
            6: "La faim est un signal d’alarme. Ton corps te dit qu’il n’a plus assez d’énergie et qu’il faut manger.",
            7: "Quand ton estomac est vide et que ton sang manque de sucre, ton cerveau déclenche la sensation de faim (et parfois, le ventre gargouille).",
            8: "La faim est déclenchée par la baisse de sucre dans le sang et l’estomac vide. C’est le signal biologique qu’il faut se nourrir pour recharger les réserves."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine ton plat préféré. Celui qui te donne très faim rien qu’en le regardant !"
        }
    },
    {
        id: "q058",
        question: "Pourquoi on a soif ?",
        category: "corps",
        keywords: [
            "soif",
            "boire",
            "eau",
            "bouche",
            "sec"
        ],
        answers: {
            5: "Quand ta bouche est sèche, c’est que ton corps manque d’eau. Vite, un verre !",
            6: "La soif est le signal que ton corps a besoin d’eau pour continuer à fonctionner. Il ne faut pas attendre pour boire.",
            7: "Ton corps surveille toujours son niveau d’eau. S’il baisse un peu trop, le cerveau déclenche la soif pour t’obliger à boire.",
            8: "C’est un mécanisme de survie. Des capteurs dans le corps détectent le manque d’eau et la concentration de sel, et le cerveau commande l’envie de boire."
        },
        activity: {
            type: "discussion",
            prompt: "À quel moment as-tu le plus soif ? Après le sport ? Au réveil ? Explique pourquoi."
        }
    },
    {
        id: "q059",
        question: "Pourquoi on tombe malade ?",
        category: "corps",
        keywords: [
            "malade",
            "rhume",
            "virus",
            "microbes",
            "fievre"
        ],
        answers: {
            5: "Parfois, des minuscules bêtes (les microbes) entrent dans ton corps et l’embêtent. Alors tu es malade.",
            6: "On tombe malade quand des virus ou des bactéries attaquent notre corps. Heureusement, notre corps sait se défendre.",
            7: "C’est une bataille entre ton corps et des intrus (virus/bactéries). La fièvre ou la toux sont des signes que ton corps se bat.",
            8: "Les maladies sont souvent causées par des agents pathogènes (virus, bactéries). L’organisme réagit (système immunitaire) pour les éliminer, ce qui cause les symptômes."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un microbe avec une tête de méchant, et un super-héros (tes défenses) qui le chasse !"
        }
    },
    {
        id: "q060",
        question: "Pourquoi on guérit ?",
        category: "corps",
        keywords: [
            "guerit",
            "defenses",
            "medicament",
            "repos",
            "fort"
        ],
        answers: {
            5: "Ton corps est très fort ! Il a des petits soldats à l’intérieur qui chassent les microbes.",
            6: "Tes défenses naturelles tuent les microbes. Avec du repos (et parfois des médicaments), tu gagnes la bataille.",
            7: "Ton système immunitaire fabrique des armes spéciales (les anticorps) pour détruire la maladie. Une fois fini, tu es guéri.",
            8: "Le corps possède un système immunitaire puissant qui identifie et neutralise les intrus. La guérison signifie que le corps a éliminé l’infection et réparé les dégâts."
        },
        activity: {
            type: "discussion",
            prompt: "Qu’est-ce qui t’aide quand tu es malade ? Un câlin, une soupe, dormir ? Dis ce qui te fait du bien."
        }
    },
    {
        id: "q061",
        question: "Pourquoi on est content ?",
        category: "emotions",
        keywords: [
            "content",
            "joie",
            "heureux",
            "sourire",
            "rire"
        ],
        answers: {
            5: "On est content quand quelque chose de bien arrive : un cadeau, un ami ou un jeu. Ça fait sourire.",
            6: "La joie est une émotion agréable. Ton corps se sent léger et tu as envie de rire parce que tout va bien.",
            7: "C’est ton cerveau qui libère des produits chimiques de ‘bonheur’ quand tu réussis quelque chose ou que tu passes un bon moment.",
            8: "La joie est une réaction positive à un événement satisfaisant. Le cerveau libère de la dopamine et des endorphines, ce qui procure cette sensation de bien-être."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine le visage de quelqu’un de très très content. Fais-lui un immense sourire !"
        }
    },
    {
        id: "q062",
        question: "Pourquoi on est triste ?",
        category: "emotions",
        keywords: [
            "triste",
            "pleurer",
            "chagrin",
            "perdu",
            "calin"
        ],
        answers: {
            5: "On est triste quand on perd quelque chose qu’on aime ou qu’on a mal. C’est normal de pleurer.",
            6: "La tristesse arrive quand on a du chagrin. Ça sert à montrer qu’on a besoin d’être consolé.",
            7: "C’est une émotion utile. Elle nous aide à accepter une chose difficile et signale aux autres qu’on a besoin de soutien.",
            8: "La tristesse est une réponse émotionnelle à la perte ou à la déception. Elle permet de ralentir pour assimiler l’événement et solliciter l’aide de l’entourage."
        },
        activity: {
            type: "discussion",
            prompt: "Quand tu es triste, qu’est-ce qui te console le mieux ? Un doudou, un parent, un livre ?"
        }
    },
    {
        id: "q063",
        question: "Pourquoi on a peur ?",
        category: "emotions",
        keywords: [
            "peur",
            "danger",
            "crier",
            "cache",
            "monstre"
        ],
        answers: {
            5: "La peur sert à te protéger. Elle te dit ‘Attention, danger !’ pour que tu fasses attention.",
            6: "C’est une alarme. Quand tu as peur, ton cœur bat vite pour te préparer à courir ou à te défendre.",
            7: "La peur est un réflexe de survie. Face à un danger (réel ou imaginaire), ton corps se met en alerte maximale pour réagir vite.",
            8: "C’est un mécanisme de défense ancestral. La peur prépare le corps (adrénaline) à fuir ou à combattre face à une menace perçue."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine ce qui te fait peur. Puis, dessine une cage autour pour l’enfermer. Hop, plus peur !"
        }
    },
    {
        id: "q064",
        question: "Pourquoi on se met en colère ?",
        category: "emotions",
        keywords: [
            "colere",
            "enerve",
            "crier",
            "injuste",
            "rouge"
        ],
        answers: {
            5: "On se met en colère quand on n’est pas d’accord ou que quelque chose est injuste. On a envie de crier !",
            6: "La colère est une émotion forte qui sort quand on est frustré ou qu’on nous empêche de faire quelque chose.",
            7: "C’est une réaction face à une injustice ou un obstacle. Elle donne de l’énergie pour dire ‘Non’ ou défendre ses droits.",
            8: "La colère signale que nos limites sont franchies ou nos besoins non satisfaits. Elle mobilise de l’énergie pour affronter le problème (mais il faut apprendre à la gérer)."
        },
        activity: {
            type: "mini-defi",
            prompt: "Quand tu es en colère, inspire fort par le nez en comptant jusqu’à 3, et souffle tout doucement. Essaie 2 fois."
        }
    },
    {
        id: "q065",
        question: "Pourquoi on pleure ?",
        category: "emotions",
        keywords: [
            "pleure",
            "larmes",
            "triste",
            "yeux",
            "soulage"
        ],
        answers: {
            5: "On pleure quand on est triste ou qu’on a mal. Les larmes lavent les yeux et le chagrin.",
            6: "Pleurer permet de faire sortir ses émotions. Souvent, on se sent mieux et plus calme après avoir pleuré.",
            7: "Les larmes de tristesse contiennent des produits qui calment. C’est un moyen naturel pour le corps de se soulager du stress.",
            8: "Pleurer est un mécanisme pour libérer la tension émotionnelle. Les larmes évacuent certaines hormones de stress, ce qui aide à s’apaiser."
        },
        activity: {
            type: "observation",
            prompt: "Regarde tes larmes dans un miroir (la prochaine fois). Elles sont salées comme la mer, tu savais ?"
        }
    },
    {
        id: "q066",
        question: "Pourquoi on rit ?",
        category: "emotions",
        keywords: [
            "rit",
            "drole",
            "amis",
            "blague",
            "content"
        ],
        answers: {
            5: "On rit quand c’est drôle ou qu’on s’amuse. Rire, c’est très bon pour la santé !",
            6: "Le rire est une façon de partager la joie. Quand on rit ensemble, on se sent proches les uns des autres.",
            7: "C’est une réaction physique au plaisir ou à la surprise. Le rire détend les muscles et fabrique du bonheur dans le cerveau.",
            8: "Le rire est un comportement social qui renforce les liens. Il libère des endorphines (hormones du bien-être) et réduit le stress."
        },
        activity: {
            type: "mini-defi",
            prompt: "Essaie de faire rire quelqu’un avec une grimace ou une blague. Le rire, c’est contagieux !"
        }
    },
    {
        id: "q067",
        question: "Pourquoi on aime les câlins ?",
        category: "emotions",
        keywords: [
            "calins",
            "amour",
            "doux",
            "bras",
            "securite"
        ],
        answers: {
            5: "Les câlins, c’est doux et chaud. On se sent aimé et en sécurité dans les bras de quelqu’un.",
            6: "Un câlin nous rassure. Ça fait du bien car on sent l’affection de ses parents ou de ses amis.",
            7: "Le contact physique libère une hormone (l’ocytocine) qui calme et rend heureux. C’est pour ça qu’on aime être pris dans les bras.",
            8: "Le toucher affectif réduit le stress et renforce l’attachement. C’est un besoin biologique fondamental pour se sentir rassuré et connecté."
        },
        activity: {
            type: "experience",
            prompt: "Fais un gros câlin à tes parents ou à ton doudou. Serre fort pendant 5 secondes. Tu te sens bien ?"
        }
    },
    {
        id: "q068",
        question: "Pourquoi on est parfois timide ?",
        category: "emotions",
        keywords: [
            "timide",
            "os",
            "cache",
            "rouge",
            "nouveau"
        ],
        answers: {
            5: "Être timide, c’est quand on n’ose pas parler parce qu’on ne connaît pas. On a envie de se cacher un peu.",
            6: "Ça arrive quand on a peur de se tromper ou d’être regardé. C’est normal, ça passe souvent quand on s’habitue.",
            7: "La timidité est une peur du jugement des autres ou de l’inconnu. On se sent gêné, mais on peut apprendre à la surmonter.",
            8: "C’est une gêne sociale face à l’inconnu ou au regard d’autrui. C’est un trait de caractère fréquent qui diminue souvent avec la confiance en soi."
        },
        activity: {
            type: "mini-defi",
            prompt: "La prochaine fois que tu dis ‘Bonjour’ à la boulangère, essaie de la regarder dans les yeux et de sourire."
        }
    },
    {
        id: "q069",
        question: "Pourquoi on est jaloux ?",
        category: "emotions",
        keywords: [
            "jaloux",
            "envie",
            "jouet",
            "amour",
            "triste"
        ],
        answers: {
            5: "On est jaloux quand on veut le jouet du copain ou faire un câlin à sa place. C’est un vilain sentiment qui rend triste.",
            6: "La jalousie, c’est avoir peur de perdre sa place ou vouloir ce que l’autre a. C’est pas agréable, mais ça arrive à tout le monde.",
            7: "C’est un mélange de colère et de peur. On pense que l’autre a plus de chance ou est plus aimé. Il faut en parler pour se rassurer.",
            8: "La jalousie vient souvent d’un manque de confiance ou de la peur d’être moins aimé. C’est une émotion complexe qui signale un besoin de rassurance."
        },
        activity: {
            type: "discussion",
            prompt: "As-tu déjà été jaloux ? De qui ? De quoi ? Explique ce que tu as ressenti."
        }
    },
    {
        id: "q070",
        question: "Pourquoi on se sent fier ?",
        category: "emotions",
        keywords: [
            "fier",
            "reussi",
            "bravo",
            "content",
            "fort"
        ],
        answers: {
            5: "On est fier quand on a réussi quelque chose de difficile tout seul, comme faire du vélo !",
            6: "C’est quand tu es content de toi. Tu as fait un effort et ça a marché, alors tu peux te dire ‘Bravo’.",
            7: "La fierté est le sentiment positif d’avoir accompli une tâche ou surmonté une difficulté. Ça donne confiance en soi.",
            8: "C’est l’estime de soi qui augmente après une réussite. Se sentir fier motive à continuer d’apprendre et à se dépasser."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine-toi en train de faire quelque chose que tu réussis bien (sport, dessin, école) avec une médaille autour du cou."
        }
    },
    {
        id: "q071",
        question: "Pourquoi on est stressé ?",
        category: "emotions",
        keywords: [
            "stresse",
            "peur",
            "vite",
            "coeur",
            "calme"
        ],
        answers: {
            5: "Le stress, c’est quand tu as trop de choses à faire ou peur de rater. Respire fort !",
            6: "C’est comme une petite alarme dans ta tête qui dit ‘Vite, vite !’ ou ‘Attention !’. Ça fatigue beaucoup.",
            7: "Le stress arrive quand on se sent dépassé. Le corps se prépare à réagir, le cœur bat plus vite, mais ce n’est pas agréable.",
            8: "C’est une réaction du corps face à une pression ou une demande. Un peu de stress aide à être attentif, mais trop de stress fatigue."
        },
        activity: {
            type: "mini-defi",
            prompt: "Si tu es stressé, serre très fort tes poings pendant 3 secondes, puis relâche tout en soufflant. Ça va mieux ?"
        }
    },
    {
        id: "q072",
        question: "Pourquoi on s’ennuie ?",
        category: "emotions",
        keywords: [
            "ennuie",
            "rien",
            "jouer",
            "imagination",
            "attendre"
        ],
        answers: {
            5: "On s’ennuie quand on ne sait pas quoi faire. C’est le moment d’inventer un nouveau jeu !",
            6: "L’ennui, c’est quand ton cerveau attend quelque chose d’amusant. Mais c’est utile pour avoir des idées géniales.",
            7: "Quand tu n’as rien à faire, ton esprit est libre. C’est souvent là que l’imagination se réveille et que tu deviens créatif.",
            8: "L’ennui est un temps de pause pour le cerveau. Il pousse à la créativité et à chercher soi-même des occupations intéressantes."
        },
        activity: {
            type: "dessin",
            prompt: "Prends une feuille blanche et laisse ton crayon faire n’importe quoi. Transforme le gribouillage en un monstre rigolo."
        }
    },
    {
        id: "q073",
        question: "Pourquoi on a honte ?",
        category: "emotions",
        keywords: [
            "honte",
            "rouge",
            "betise",
            "cache",
            "regard"
        ],
        answers: {
            5: "On a honte quand on a fait une bêtise ou qu’on se sent tout nu devant tout le monde. On devient tout rouge.",
            6: "C’est quand on a peur que les autres se moquent de nous. On a envie de disparaître dans un trou de souris.",
            7: "La honte est le sentiment d’avoir fait quelque chose de mal ou de ne pas être comme il faut. Ça arrive à tout le monde !",
            8: "C’est une émotion sociale liée au regard des autres. On se juge soi-même sévèrement. C’est désagréable mais cela nous apprend les règles sociales."
        },
        activity: {
            type: "discussion",
            prompt: "Raconte une petite bêtise qui t’a fait honte. Tu verras, en la racontant, elle devient moins grave."
        }
    },
    {
        id: "q074",
        question: "Pourquoi on aime jouer ?",
        category: "emotions",
        keywords: [
            "jouer",
            "plaisir",
            "amis",
            "apprendre",
            "gagner"
        ],
        answers: {
            5: "Jouer, c’est rigolo ! On s’amuse, on rit et on se fait des amis.",
            6: "En jouant, on apprend plein de choses sans s’en rendre compte : compter, courir, ou respecter les règles.",
            7: "Le jeu est naturel. Il permet de tester ses forces, d’imaginer des histoires et de comprendre comment fonctionnent les autres.",
            8: "Le jeu est fondamental pour le développement. Il permet d’expérimenter, de socialiser et d’apprendre en prenant du plaisir."
        },
        activity: {
            type: "mini-defi",
            prompt: "Demande la permission au maître du chat. invente une nouvelle règle pour ton jeu préféré (par exemple : jouer à chat mais à cloche-pied)."
        }
    },
    {
        id: "q075",
        question: "Pourquoi on aime apprendre ?",
        category: "emotions",
        keywords: [
            "apprendre",
            "curieux",
            "savoir",
            "grandir",
            "comprendre"
        ],
        answers: {
            5: "Apprendre, c’est découvrir des secrets. Plus on sait de choses, plus on peut en faire !",
            6: "C’est super de comprendre comment marche le monde. Ça nous rend plus grands et plus malins.",
            7: "Ton cerveau adore les nouveautés. Quand tu comprends quelque chose de difficile, tu te sens fort et fier.",
            8: "L’être humain est naturellement curieux. Apprendre nourrit le cerveau, donne des outils pour agir et procure une satisfaction personnelle."
        },
        activity: {
            type: "discussion",
            prompt: "Qu’as-tu appris aujourd’hui (à l’école ou à la maison) ? Dis une chose que tu ne savais pas ce matin."
        }
    },
    {
        id: "q076",
        question: "Pourquoi le soleil brille ?",
        category: "univers",
        keywords: [
            "soleil",
            "brille",
            "feu",
            "lumiere",
            "chaleur"
        ],
        answers: {
            5: "Le Soleil est une énorme boule de feu dans le ciel. Il brûle très fort et nous envoie de la lumière.",
            6: "C’est une étoile, comme celles de la nuit, mais tout près de nous. Elle brûle des gaz et ça fait de la lumière.",
            7: "Le Soleil est une gigantesque boule de gaz très chaud. Il fabrique sa propre énergie qui se transforme en lumière et en chaleur.",
            8: "Le Soleil est une étoile où se produisent des réactions nucléaires (fusion). Cela dégage une énergie colossale sous forme de lumière et de chaleur."
        },
        activity: {
            type: "observation",
            prompt: "Ferme les yeux et tourne ton visage vers le soleil (ne le regarde jamais en face !). Sens-tu la chaleur sur ta peau ?"
        }
    },
    {
        id: "q077",
        question: "Pourquoi la lune change de forme ?",
        category: "univers",
        keywords: [
            "lune",
            "forme",
            "croissant",
            "soleil",
            "eclaire"
        ],
        answers: {
            5: "La Lune est toujours ronde, mais le Soleil n’éclaire pas toujours tout le côté qu’on voit.",
            6: "Parfois on la voit en entier, parfois juste un croissant. C’est l’ombre de la Terre ou sa position face au Soleil qui change ça.",
            7: "La Lune tourne autour de la Terre. Selon sa place, le Soleil l’éclaire différemment. On appelle ça les phases de la Lune.",
            8: "C’est un jeu d’ombre et de lumière. La Lune est une sphère éclairée par le Soleil. Selon sa position par rapport à la Terre, on en voit une partie plus ou moins grande."
        },
        activity: {
            type: "observation",
            prompt: "Ce soir, regarde la Lune. Est-elle toute ronde, ou ressemble-t-elle à un croissant (comme une banane) ?"
        }
    },
    {
        id: "q078",
        question: "Pourquoi il fait nuit ?",
        category: "univers",
        keywords: [
            "nuit",
            "soleil",
            "terre",
            "tourne",
            "sombre"
        ],
        answers: {
            5: "La nuit arrive quand le Soleil va se coucher de l’autre côté de la Terre. Il fait tout noir pour qu’on dorme.",
            6: "La Terre tourne sur elle-même. Quand notre pays est dos au Soleil, il fait sombre : c’est la nuit.",
            7: "C’est parce que la Terre tourne. Une moitié est face au Soleil (jour), l’autre est cachée dans l’ombre (nuit). Nous, on change de côté le soir.",
            8: "La rotation de la Terre sur elle-même crée l’alternance jour/nuit. La nuit correspond au moment où notre zone géographique est à l’opposé du Soleil."
        },
        activity: {
            type: "mini-defi",
            prompt: "Prends une orange (Terre) et une lampe (Soleil). Fais tourner l’orange : vois-tu le côté jour et le côté nuit ?"
        }
    },
    {
        id: "q079",
        question: "Pourquoi les étoiles brillent ?",
        category: "univers",
        keywords: [
            "etoiles",
            "brillent",
            "soleil",
            "loin",
            "nuit"
        ],
        answers: {
            5: "Les étoiles sont comme des soleils très très loin. Elles brillent, mais on les voit toutes petites.",
            6: "Ce sont des boules de feu géantes, comme notre Soleil. Mais elles sont si loin qu’elles ressemblent à des petits points.",
            7: "Elles produisent leur propre lumière en brûlant du gaz. Comme elles sont à des milliards de kilomètres, leur lumière est faible pour nous.",
            8: "Les étoiles sont des astres incandescents qui émettent leur propre lumière. Leur scintillement est dû à la traversée de notre atmosphère."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un ciel de nuit avec plein d’étoiles jaunes. Relie-les avec des traits pour faire un dessin (une constellation)."
        }
    },
    {
        id: "q080",
        question: "Pourquoi la terre tourne ?",
        category: "univers",
        keywords: [
            "terre",
            "tourne",
            "espace",
            "toupie",
            "jour"
        ],
        answers: {
            5: "La Terre tourne comme une toupie qui ne s’arrête jamais. Ça nous donne le jour et la nuit.",
            6: "Elle tourne depuis sa naissance, il y a très longtemps. Dans l’espace, rien ne l’arrête, alors elle continue.",
            7: "Elle a gardé l’élan de sa formation. Comme il n’y a pas d’air dans l’espace pour la freiner, elle tourne tout le temps.",
            8: "Ce mouvement date de la formation du système solaire. La Terre a conservé son moment cinétique (son élan) car il n'y a pas de frottement dans le vide spatial pour l'arrêter."
        },
        activity: {
            type: "experience",
            prompt: "Fais tourner une toupie ou une pièce. Regarde comme elle reste debout tant qu’elle tourne vite."
        }
    },
    {
        id: "q081",
        question: "Pourquoi la lune suit la terre ?",
        category: "univers",
        keywords: [
            "lune",
            "terre",
            "aimant",
            "gravite",
            "tourne"
        ],
        answers: {
            5: "La Terre tire la Lune vers elle, comme avec une corde invisible. La Lune tourne autour sans partir.",
            6: "C’est la force de la Terre (la gravité) qui garde la Lune tout près. Elles voyagent ensemble dans l’espace.",
            7: "La Terre est plus grosse et attire la Lune (gravité). La Lune essaie de partir tout droit, mais la Terre la retient, alors elle tourne en rond.",
            8: "La Lune est retenue par l’attraction gravitationnelle de la Terre. Elle est en chute perpétuelle autour de nous (en orbite)."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine la Terre au milieu et la Lune qui tourne autour. Fais des flèches pour montrer qu’elles sont copines."
        }
    },
    {
        id: "q082",
        question: "Pourquoi les fusées vont dans l’espace ?",
        category: "univers",
        keywords: [
            "fusees",
            "espace",
            "decouvrir",
            "voyage",
            "astronautes"
        ],
        answers: {
            5: "Les fusées vont voir les étoiles et la Lune. C’est pour découvrir ce qu’il y a là-haut.",
            6: "Les humains sont curieux. On envoie des fusées pour explorer, prendre des photos de la Terre et comprendre l’univers.",
            7: "Pour étudier l’espace, mettre des satellites (pour le téléphone, la météo) et parfois envoyer des astronautes vivre l’aventure.",
            8: "L’exploration spatiale sert à la recherche scientifique, à l’observation de la Terre (satellites) et à la curiosité humaine de découvrir d’autres mondes."
        },
        activity: {
            type: "mini-defi",
            prompt: "Construis une fusée avec des objets de la maison (bouteille, cartons) et fais le compte à rebours : 3, 2, 1… Décollage !"
        }
    },
    {
        id: "q083",
        question: "Pourquoi les planètes tournent autour du soleil ?",
        category: "univers",
        keywords: [
            "planetes",
            "soleil",
            "tournent",
            "gravite",
            "systeme"
        ],
        answers: {
            5: "Le Soleil est le chef ! Il est très gros et tire toutes les planètes vers lui pour faire une ronde.",
            6: "Le Soleil est énorme. Sa force invisible attire toutes les planètes, qui tournent autour de lui sans jamais s’arrêter.",
            7: "C’est la gravité du Soleil (son attraction) qui dirige tout. Les planètes filent à toute vitesse mais le Soleil les garde sur leur chemin (orbite).",
            8: "La masse gigantesque du Soleil crée une forte gravité qui maintient les planètes en orbite. C’est l’équilibre entre leur vitesse et cette attraction."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine le Soleil au centre et des cercles autour pour les planètes. N’oublie pas la Terre (la 3ème) !"
        }
    },
    {
        id: "q084",
        question: "Pourquoi il n’y a pas d’air dans l’espace ?",
        category: "univers",
        keywords: [
            "espace",
            "air",
            "vide",
            "respirer",
            "scaphandre"
        ],
        answers: {
            5: "L’espace est vide. L’air reste collé autour de la Terre comme une couverture.",
            6: "L’air est attiré par la Terre, alors il reste près de nous. Plus on monte haut, moins il y en a, et après, plus rien !",
            7: "La gravité de la Terre retient l’atmosphère. Dans l’espace, les molécules de gaz s’échappent et se perdent : c’est le vide.",
            8: "L’espace est un vide presque parfait. La gravité des planètes retient les gaz (atmosphère), mais entre les astres, la densité de matière est quasi nulle."
        },
        activity: {
            type: "experience",
            prompt: "Retiens ta respiration 5 secondes. C’est ce que doivent faire les astronautes s’ils n’ont pas leur casque (mais eux, ils le gardent !)."
        }
    },
    {
        id: "q085",
        question: "Pourquoi les astronautes flottent ?",
        category: "univers",
        keywords: [
            "astronautes",
            "flottent",
            "voler",
            "pesanteur",
            "leger"
        ],
        answers: {
            5: "Dans l’espace, ils sont tout légers, comme des plumes. Ils peuvent voler dans leur fusée !",
            6: "Là-haut, la Terre ne les tire plus vers le sol aussi fort. Ils n’ont plus de poids, alors ils flottent.",
            7: "En fait, ils tombent tout le temps autour de la Terre, mais leur vaisseau aussi. Du coup, ils flottent à l’intérieur : c’est l’apesanteur.",
            8: "C’est la microgravité. Comme ils sont en orbite (chute libre permanente), ils ne ressentent plus leur poids et flottent librement."
        },
        activity: {
            type: "mini-defi",
            prompt: "Saute le plus haut possible. Pendant une petite seconde en l’air, tu es presque comme un astronaute !"
        }
    },
    {
        id: "q086",
        question: "Pourquoi la terre ne tombe pas ?",
        category: "univers",
        keywords: [
            "terre",
            "tombe",
            "espace",
            "vide",
            "flotte"
        ],
        answers: {
            5: "Dans l’espace, il n’y a ni haut ni bas. La Terre flotte et tourne autour du Soleil.",
            6: "Elle ne peut pas tomber car il n’y a pas de sol en-dessous ! Elle voyage dans le vide.",
            7: "En réalité, elle tombe vers le Soleil ! Mais comme elle va très vite sur le côté, elle le rate tout le temps et tourne autour.",
            8: "La notion de 'tomber' (vers le bas) n’existe pas dans l’espace. La Terre est en équilibre dynamique sur son orbite autour du Soleil."
        },
        activity: {
            type: "discussion",
            prompt: "Si tu lâches un caillou, il tombe par terre. Mais si tu lâches la Terre… où irait-elle ?"
        }
    },
    {
        id: "q087",
        question: "Pourquoi le soleil ne s’éteint pas ?",
        category: "univers",
        keywords: [
            "soleil",
            "eteint",
            "feu",
            "energie",
            "longtemps"
        ],
        answers: {
            5: "Le Soleil a une réserve de ‘carburant’ géante. Il peut brûler encore très très longtemps.",
            6: "C’est une étoile énorme avec plein de gaz à brûler. Il brillera encore pendant des milliards d’années.",
            7: "Il consomme son gaz (hydrogène) petit à petit. Il en a tellement qu’il est seulement au milieu de sa vie.",
            8: "Le Soleil fonctionne par fusion nucléaire. Il possède une réserve d’hydrogène massive qui lui permet de briller encore 5 milliards d’années."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine une bougie et le Soleil à côté. La bougie fond vite, mais le Soleil, lui, dure toujours !"
        }
    },
    {
        id: "q088",
        question: "Pourquoi les jours n’ont pas tous la même durée ?",
        category: "univers",
        keywords: [
            "jours",
            "duree",
            "ete",
            "hiver",
            "soleil"
        ],
        answers: {
            5: "En été, le Soleil reste longtemps : il fait jour tard. En hiver, il se couche tôt pour dormir plus.",
            6: "C’est parce que la Terre est penchée. Quand elle tourne autour du Soleil, parfois on le voit longtemps (été), parfois moins (hiver).",
            7: "L’axe de la Terre est incliné. Selon la saison, notre côté de la Terre reste plus ou moins longtemps face au Soleil.",
            8: "C’est dû à l’inclinaison de l’axe de rotation de la Terre. Cela fait varier la durée d’ensoleillement selon la position sur l’orbite (saisons)."
        },
        activity: {
            type: "observation",
            prompt: "Demande à tes parents à quelle heure le soleil se couche ce soir. Est-ce l’heure du dîner ou du dodo ?"
        }
    },
    {
        id: "q089",
        question: "Pourquoi il y a des éclipses ?",
        category: "univers",
        keywords: [
            "eclispes",
            "cache",
            "lune",
            "soleil",
            "ombre"
        ],
        answers: {
            5: "Une éclipse, c’est quand la Lune passe pile devant le Soleil et le cache. Il fait noir en plein jour !",
            6: "Parfois, la Lune, la Terre et le Soleil sont bien alignés. Ils se font de l’ombre les uns aux autres.",
            7: "Une éclipse solaire, c’est la Lune qui cache le Soleil. Une éclipse lunaire, c’est la Terre qui cache le Soleil à la Lune.",
            8: "C’est un alignement parfait des astres. L’ombre de la Lune porte sur la Terre (éclipse solaire) ou l’ombre de la Terre porte sur la Lune (éclipse lunaire)."
        },
        activity: {
            type: "experience",
            prompt: "Mets ta main devant une lampe : tu fais une ombre sur le mur. Tu viens de créer une éclipse !"
        }
    },
    {
        id: "q090",
        question: "Pourquoi l’espace est si grand ?",
        category: "univers",
        keywords: [
            "espace",
            "grand",
            "infini",
            "etoiles",
            "loin"
        ],
        answers: {
            5: "L’espace est infini, ça veut dire qu’il ne s’arrête jamais. Il y a de la place pour tout le monde !",
            6: "Il est immense parce qu’il grandit tout le temps. Les étoiles s’éloignent les unes des autres.",
            7: "C’est difficile à imaginer, mais l’Univers n’a pas de murs. Il s’étend de plus en plus vite depuis le début (Big Bang).",
            8: "L’Univers est en expansion. Les galaxies s’éloignent les unes des autres, créant toujours plus d’espace entre elles."
        },
        activity: {
            type: "mini-defi",
            prompt: "Essaie d’imaginer quelque chose qui ne finit jamais. Ça donne le vertige, non ?"
        }
    },
    {
        id: "q091",
        question: "Pourquoi on va à l’école ?",
        category: "societe",
        keywords: [
            "ecole",
            "apprendre",
            "amis",
            "grandir",
            "metier"
        ],
        answers: {
            5: "Pour apprendre à lire, compter et se faire des copains. C’est comme ça qu’on devient grand.",
            6: "L’école sert à découvrir le monde. Tu apprends plein de choses pour pouvoir choisir ton métier plus tard.",
            7: "C’est pour te donner des outils (lire, écrire, réfléchir) qui te serviront toute ta vie. C’est aussi pour apprendre à vivre avec les autres.",
            8: "L’école offre l’instruction (savoirs) et l’éducation (vivre ensemble). Elle prépare à être libre, autonome et à trouver sa place dans la société."
        },
        activity: {
            type: "discussion",
            prompt: "Qu’est-ce que tu préfères à l’école ? La récré, le dessin, les maths ? Dis pourquoi."
        }
    },
    {
        id: "q092",
        question: "Pourquoi on a des règles ?",
        category: "societe",
        keywords: [
            "regles",
            "interdit",
            "securite",
            "respect",
            "vivre"
        ],
        answers: {
            5: "Les règles, c’est comme dans un jeu. Si chacun fait n’importe quoi, on ne peut plus jouer ensemble.",
            6: "Elles servent à nous protéger et à empêcher les bagarres. Comme ‘interdit de taper’, c’est pour que tout le monde aille bien.",
            7: "Les règles organisent la vie. Elles disent ce qu’on peut faire ou pas pour que tout le monde soit respecté et en sécurité.",
            8: "Les règles et les lois permettent la vie en communauté. Elles garantissent la liberté et la sécurité de chacun en posant des limites."
        },
        activity: {
            type: "mini-defi",
            prompt: "Invente une règle rigolote pour la maison (exemple : on doit dire ‘Banane’ avant de s’asseoir)."
        }
    },
    {
        id: "q093",
        question: "Pourquoi on dit bonjour ?",
        category: "societe",
        keywords: [
            "bonjour",
            "politesse",
            "amis",
            "parler",
            "respect"
        ],
        answers: {
            5: "C’est un mot magique pour dire ‘Je t’ai vu et je suis gentil’. Ça fait plaisir.",
            6: "Dire bonjour, c’est montrer qu’on respecte l’autre. C’est la première chose à faire pour commencer une discussion.",
            7: "C’est une marque de politesse. Ça ouvre la porte à la relation et montre qu’on est bien élevé.",
            8: "C’est un code social universel. Saluer quelqu’un, c’est reconnaître son existence et montrer ses intentions pacifiques."
        },
        activity: {
            type: "mini-defi",
            prompt: "Dis ‘Bonjour’ de 3 façons différentes (avec la main, avec un grand sourire, ou dans une autre langue)."
        }
    },
    {
        id: "q094",
        question: "Pourquoi on dit merci ?",
        category: "societe",
        keywords: [
            "merci",
            "politesse",
            "gentil",
            "cadeau",
            "plaisir"
        ],
        answers: {
            5: "On dit merci quand quelqu’un est gentil. Ça lui donne envie d’être encore gentil !",
            6: "C’est pour montrer qu’on est content de ce qu’on a reçu. C’est une façon de rendre un peu de gentillesse.",
            7: "La gratitude fait du bien à celui qui donne et à celui qui reçoit. Dire merci, c’est reconnaître l’effort de l’autre.",
            8: "Remercier renforce les liens sociaux. C’est une forme de reconnaissance qui valorise l’autre et encourage la générosité."
        },
        activity: {
            type: "discussion",
            prompt: "Pense à quelqu’un qui t’a aidé aujourd’hui. Va lui dire merci (ou fais-lui un dessin) !"
        }
    },
    {
        id: "q095",
        question: "Pourquoi on partage ?",
        category: "societe",
        keywords: [
            "partage",
            "amis",
            "preter",
            "heureux",
            "ensemble"
        ],
        answers: {
            5: "C’est plus drôle de jouer à deux que tout seul. Partager, c’est se faire des amis.",
            6: "Quand tu partages ton goûter ou tes jouets, tu rends l’autre heureux. Et souvent, il partage avec toi après.",
            7: "Partager permet à tout le monde d’avoir un peu. C’est important pour vivre ensemble sans jalousie.",
            8: "Le partage est la base de l’entraide et de l’amitié. C’est un acte généreux qui crée de la confiance et de la solidarité."
        },
        activity: {
            type: "experience",
            prompt: "Coupe une pomme ou un gâteau en deux. Donnes-en la moitié à quelqu’un. Tu as vu son sourire ?"
        }
    },
    {
        id: "q096",
        question: "Pourquoi on travaille ?",
        category: "societe",
        keywords: [
            "travail",
            "argent",
            "metier",
            "utile",
            "societe"
        ],
        answers: {
            5: "Les grands travaillent pour gagner des sous, mais aussi pour faire des choses qu’ils aiment (soigner, construire).",
            6: "Le travail sert à fabriquer des choses ou aider les gens. En échange, on reçoit de l’argent pour vivre.",
            7: "Chacun a un métier pour participer à la société. Le boulanger fait le pain, le docteur soigne… on a besoin de tout le monde.",
            8: "Le travail permet de subvenir à ses besoins (gagner sa vie) et de contribuer au fonctionnement de la communauté par ses compétences."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine le métier de tes rêves. Est-ce que tu seras pompier, artiste ou inventeur de robots ?"
        }
    },
    {
        id: "q097",
        question: "Pourquoi on a de l’argent ?",
        category: "societe",
        keywords: [
            "argent",
            "payer",
            "acheter",
            "echange",
            "pieces"
        ],
        answers: {
            5: "L’argent sert à échanger. Avant, on échangeait une poule contre du blé, maintenant on utilise des pièces, c’est plus facile.",
            6: "C’est pour acheter ce dont on a besoin (manger, s’habiller). On gagne de l’argent en travaillant.",
            7: "L’argent est un moyen pratique pour donner une valeur aux choses et les échanger. Sans argent, ce serait compliqué de faire les courses.",
            8: "La monnaie est un outil d’échange universel. Elle permet de mesurer la valeur des biens et des services et facilite le commerce."
        },
        activity: {
            type: "mini-defi",
            prompt: "Regarde les pièces de monnaie de tes parents. Quelle est la plus grosse ? Qu’est-ce qui est dessiné dessus ?"
        }
    },
    {
        id: "q098",
        question: "Pourquoi on fait des lois ?",
        category: "societe",
        keywords: [
            "lois",
            "police",
            "interdit",
            "justice",
            "prison"
        ],
        answers: {
            5: "Les lois sont les grandes règles pour tous les adultes. C’est pour empêcher les méchants de faire du mal.",
            6: "Elles disent ce qui est permis ou interdit dans le pays. Si on ne respecte pas la loi, on peut être puni.",
            7: "Les lois servent à organiser la société et à protéger les gens les plus faibles. C’est la justice qui les fait respecter.",
            8: "Les lois définissent les droits et les devoirs des citoyens. Elles garantissent l’ordre, la justice et la paix sociale."
        },
        activity: {
            type: "discussion",
            prompt: "À ton avis, qu’est-ce qui est le plus interdit ? Voler ou mentir ? Pourquoi ?"
        }
    },
    {
        id: "q099",
        question: "Pourquoi on vit ensemble ?",
        category: "societe",
        keywords: [
            "ensemble",
            "famille",
            "ville",
            "seul",
            "aide"
        ],
        answers: {
            5: "Tout seul, on s’ennuie et c’est difficile. Ensemble, on s’aide et on s’amuse.",
            6: "Les humains ont besoin d’être ensemble pour construire des maisons, se protéger et se raconter des histoires.",
            7: "Vivre en groupe nous rend plus forts. Chacun apporte son talent. Et puis, c’est important d’aimer et d’être aimé.",
            8: "L’homme est un animal social. La vie en communauté permet de partager les tâches, d’assurer la sécurité et de satisfaire nos besoins affectifs."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine ta maison avec tous les gens qui vivent dedans (et les animaux aussi !)."
        }
    },
    {
        id: "q100",
        question: "Pourquoi on apprend toute sa vie ?",
        category: "societe",
        keywords: [
            "apprendre",
            "vieux",
            "savoir",
            "curieux",
            "jamais fini"
        ],
        answers: {
            5: "Parce qu’il y a trop de choses à savoir ! Même les grands-parents apprennent de nouvelles recettes ou jeux.",
            6: "Le monde change tout le temps. On apprend pour s’adapter et parce que c’est intéressant de découvrir.",
            7: "On n’arrête jamais de grandir dans sa tête. Apprendre garde le cerveau jeune et la vie passionnante.",
            8: "L’apprentissage est continu. Il permet de s’adapter aux changements, de s’enrichir personnellement et de garder l’esprit vif, quel que soit l’âge."
        },
        activity: {
            type: "discussion",
            prompt: "Demande à tes grands-parents (ou un adulte) ce qu’ils ont appris récemment. Tu seras surpris !"
        }
    },
    {
        id: "q104",
        question: "Pourquoi il y a du vent ?",
        category: "nature",
        keywords: [
            "vent",
            "air",
            "chaud",
            "froid",
            "bouge"
        ],
        answers: {
            5: "Le vent, c’est de l’air qui court ! Il bouge parce qu’il y a des endroits chauds et des endroits froids.",
            6: "L’air chaud monte et l’air froid descend. Ce mouvement fait bouger l’air partout : c’est ça le vent.",
            7: "C’est le déplacement de l’air. Le soleil chauffe la Terre inégalement, ce qui force l’air à bouger pour équilibrer la température.",
            8: "Le vent est un déplacement d’air causé par des différences de pression et de température atmosphérique."
        },
        activity: {
            type: "experience",
            prompt: "Souffle fort sur ta main. Tu sens l’air ? Tu viens de fabriquer du vent !"
        }
    },
    {
        id: "q105",
        question: "Pourquoi l’herbe est verte ?",
        category: "nature",
        keywords: [
            "herbe",
            "verte",
            "soleil",
            "plante",
            "lumiere"
        ],
        answers: {
            5: "L’herbe contient un colorant vert naturel (la chlorophylle). C’est sa façon de manger la lumière du soleil.",
            6: "C’est grâce à la chlorophylle. C’est un produit dans la plante qui attrape le soleil pour le transformer en nourriture.",
            7: "Les plantes utilisent la lumière rouge et bleue du soleil pour vivre, mais elles rejettent la lumière verte. C’est pour ça qu’on les voit vertes.",
            8: "La couleur verte est due à la chlorophylle, un pigment essentiel à la photosynthèse (la fabrication d’énergie par la plante)."
        },
        activity: {
            type: "observation",
            prompt: "Regarde l’herbe de près. Est-ce qu’elle est toute de la même couleur ou y a-t-il des verts différents ?"
        }
    },
    {
        id: "q107",
        question: "Pourquoi la neige est froide ?",
        category: "nature",
        keywords: [
            "neige",
            "froid",
            "glace",
            "eau",
            "blanc"
        ],
        answers: {
            5: "La neige, c’est de l’eau gelée. Comme un glaçon, elle est très froide parce qu’il faut qu’il gèle pour qu’elle tienne.",
            6: "Ce sont des petits cristaux de glace. Elle se forme quand il fait moins de zéro degré, donc elle est forcément glacée.",
            7: "La neige est une forme solide de l’eau. Elle absorbe la chaleur de ta main quand tu la touches, c’est pour ça que tu as froid.",
            8: "La neige est constituée de cristaux de glace formés à basse température. Sa température est égale ou inférieure à 0°C."
        },
        activity: {
            type: "experience",
            prompt: "Si tu as un glaçon, tiens-le dans ta main. Compte combien de temps tu peux le garder avant d’avoir trop froid !"
        }
    },
    {
        id: "q108",
        question: "Pourquoi le tonnerre fait du bruit ?",
        category: "nature",
        keywords: [
            "tonnerre",
            "bruit",
            "eclair",
            "orage",
            "ciel"
        ],
        answers: {
            5: "L’éclair chauffe l’air très très vite. L’air explose de surprise et ça fait BOUM !",
            6: "C’est le bruit de l’éclair. Il chauffe l’air si fort qu’il craque, comme un ballon qui éclate.",
            7: "L’éclair traverse le ciel et chauffe l’air brutalement. L’air se dilate d’un coup sec, ce qui crée une onde de choc sonore.",
            8: "Le tonnerre est l’onde de choc acoustique provoquée par le réchauffement brutal et l’expansion de l’air sur le passage de l’éclair."
        },
        activity: {
            type: "mini-defi",
            prompt: "Quand tu vois un éclair, compte les secondes jusqu’au bruit. Si tu comptes longtemps, l’orage est loin !"
        }
    },
    {
        id: "q109",
        question: "Pourquoi l’arc-en-ciel a des couleurs ?",
        category: "nature",
        keywords: [
            "couleurs",
            "pluie",
            "soleil",
            "lumiere",
            "ciel"
        ],
        answers: {
            5: "Quand le soleil brille à travers la pluie, la lumière se sépare en plein de couleurs, comme par magie.",
            6: "La lumière du soleil cache toutes les couleurs (rouge, bleu, jaune…). Les gouttes de pluie les séparent et on les voit toutes.",
            7: "Les gouttes d’eau agissent comme des miroirs et des prismes. Elles décomposent la lumière blanche du soleil en 7 couleurs.",
            8: "C’est la réfraction et la réflexion de la lumière solaire dans les gouttes d’eau. Le spectre lumineux est décomposé en ses différentes longueurs d’onde."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un arc-en-ciel avec les 7 couleurs dans l’ordre (rouge, orange, jaune, vert, bleu, indigo, violet) si tu peux !"
        }
    },
    {
        id: "q110",
        question: "Pourquoi les cactus ont des piquants ?",
        category: "nature",
        keywords: [
            "cactus",
            "piquants",
            "eau",
            "proteger",
            "desert"
        ],
        answers: {
            5: "C’est pour se défendre ! Les animaux ne peuvent pas les manger, et ça les aide à garder leur eau.",
            6: "Les piquants empêchent les animaux assoiffés de croquer le cactus. En plus, ils font un peu d’ombre à la plante.",
            7: "Dans le désert, l’eau est rare. Les épines remplacent les feuilles pour ne pas perdre d’eau et protègent des prédateurs.",
            8: "C’est une adaptation au milieu aride. Les épines limitent la transpiration (perte d’eau) et offrent une protection contre les herbivores."
        },
        activity: {
            type: "observation",
            prompt: "Si tu as une plante chez toi, regarde ses feuilles. Sont-elles douces ou piquantes ? Ne touche pas un cactus !"
        }
    },
    {
        id: "q111",
        question: "Pourquoi les poissons ne se noient pas ?",
        category: "animaux",
        keywords: [
            "poissons",
            "eau",
            "branchies",
            "respirer",
            "nage"
        ],
        answers: {
            5: "Ils sont faits pour vivre dans l’eau. Ils respirent grâce à des fentes sur le côté de leur tête (les branchies).",
            6: "Au lieu de poumons, ils ont des branchies. Ils prennent l’oxygène qui est mélangé dans l’eau.",
            7: "Ils filtrent l’eau avec leurs branchies pour récupérer l’oxygène. Mais si on les sort de l’eau, ils ne peuvent plus respirer.",
            8: "Les branchies des poissons extraient l’oxygène dissous dans l’eau et rejettent le dioxyde de carbone, comme nos poumons le font avec l’air."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un poisson et fais trois petits traits derrière sa tête pour montrer ses branchies."
        }
    },
    {
        id: "q113",
        question: "Pourquoi le zèbre a des rayures ?",
        category: "animaux",
        keywords: [
            "zebre",
            "rayures",
            "cache",
            "mouche",
            "lion"
        ],
        answers: {
            5: "C’est pour se cacher ! Quand ils courent tous ensemble, le lion ne sait plus lequel attraper avec toutes ces lignes.",
            6: "Les rayures les aident à se camoufler dans les hautes herbes et troublent la vue des prédateurs. Ça éloigne aussi les mouches !",
            7: "C’est un camouflage optique. De loin, ou quand ils bougent en groupe, c’est dur de distinguer un seul zèbre. Ça protège aussi des piqûres d’insectes.",
            8: "Les rayures créent une illusion d’optique qui perturbe les prédateurs et repousse les insectes parasites (comme les taons) qui n’aiment pas ces motifs."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un cheval et ajoute-lui plein de rayures noires. Voilà, tu as fait un zèbre !"
        }
    },
    {
        id: "q114",
        question: "Pourquoi le girafon a un long cou ?",
        category: "animaux",
        keywords: [
            "girafe",
            "cou",
            "arbres",
            "manger",
            "haut"
        ],
        answers: {
            5: "C’est pour manger les feuilles tout en haut des arbres, là où les autres animaux ne peuvent pas aller.",
            6: "Sa maman la girafe a un long cou pour attraper les meilleures feuilles. Le girafon est pareil pour grandir fort.",
            7: "Cela lui permet d’atteindre la nourriture inaccessible aux autres herbivores. C’est aussi pratique pour voir le danger de loin.",
            8: "C’est une adaptation évolutive pour éviter la concurrence alimentaire et se nourrir de la canopée (haut des arbres). Ça sert aussi aux combats entre mâles."
        },
        activity: {
            type: "mini-defi",
            prompt: "Essaie d’attraper un objet posé en haut d’une étagère sans monter sur une chaise. Tu aimerais avoir un cou de girafe ?"
        }
    },
    {
        id: "q115",
        question: "Pourquoi les chiens remuent la queue ?",
        category: "animaux",
        keywords: [
            "chien",
            "queue",
            "content",
            "parler",
            "ami"
        ],
        answers: {
            5: "C’est parce qu’ils sont contents ! Quand tu rentres à la maison, le chien te dit ‘Coucou !’ avec sa queue.",
            6: "Le chien parle avec son corps. Si sa queue bouge fort, c’est qu’il est joyeux ou excité.",
            7: "C’est un moyen de communication. Queue qui remue vite = joie. Queue basse ou raide = peur ou attention.",
            8: "C’est un signal social. Le balancement diffuse aussi l’odeur du chien (phéromones) pour communiquer avec les autres animaux."
        },
        activity: {
            type: "observation",
            prompt: "Ne caresse jamais un chien sans demander à l'adulte. si tu vois un chien (demande d’abord au maître), regarde sa queue. Que fait-elle ? Est-il content ?"
        }
    },
    {
        id: "q116",
        question: "Pourquoi les chats voient la nuit ?",
        category: "animaux",
        keywords: [
            "chat",
            "nuit",
            "yeux",
            "chasser",
            "voir"
        ],
        answers: {
            5: "Leurs yeux sont magiques ! Ils s’ouvrent très grand pour attraper le moindre petit rayon de lune.",
            6: "Au fond de leurs yeux, ils ont comme un miroir qui réfléchit la lumière. Ça leur permet de chasser quand il fait sombre.",
            7: "Leur pupille (le noir de l’œil) peut devenir toute ronde pour laisser entrer un maximum de lumière. Ils voient bien mieux que nous dans le noir.",
            8: "Leur rétine possède une couche réfléchissante (tapetum lucidum) qui amplifie la lumière. Ils ont aussi beaucoup de cellules sensibles à la pénombre."
        },
        activity: {
            type: "experience",
            prompt: "Demande la permission au maître du chat. eteins la lumière de ta chambre et attends un peu. Au début c’est tout noir, puis tu commences à voir un peu. Le chat fait ça très vite !"
        }
    },
    {
        id: "q117",
        question: "Pourquoi les tortues ont une carapace ?",
        category: "animaux",
        keywords: [
            "tortue",
            "carapace",
            "maison",
            "proteger",
            "dur"
        ],
        answers: {
            5: "C’est leur maison sur le dos ! Si un méchant arrive, hop, elles rentrent dedans et elles sont à l’abri.",
            6: "C’est une armure très solide. Elle protège leur corps mou des dents des animaux qui voudraient les manger.",
            7: "La carapace est faite d’os, elle fait partie de son squelette. La tortue ne peut pas en sortir, mais elle peut s’y cacher.",
            8: "La carapace est une structure osseuse fusionnée avec la colonne vertébrale. C’est une protection efficace contre la prédation et l’environnement."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine une tortue qui rentre la tête. On ne voit plus que sa carapace et ses pattes !"
        }
    },
    {
        id: "q118",
        question: "Pourquoi les lucioles brillent ?",
        category: "animaux",
        keywords: [
            "lucioles",
            "lumiere",
            "nuit",
            "insecte",
            "lampe"
        ],
        answers: {
            5: "Elles ont une petite lampe dans leur ventre pour se retrouver la nuit et se faire des coucous.",
            6: "C’est pour attirer un amoureux ou une amoureuse. Elles clignotent dans le noir pour se signaler.",
            7: "Elles fabriquent de la lumière froide par une réaction chimique. C’est un langage codé pour communiquer entre elles.",
            8: "C’est de la bioluminescence. Cette lumière sert à la reproduction (attirer le partenaire) ou parfois à effrayer les prédateurs."
        },
        activity: {
            type: "dessin",
            prompt: "Avec un adulte dans le jardin, dessine un jardin la nuit et fais plein de petits points jaunes fluo pour les lucioles."
        }
    },
    {
        id: "q119",
        question: "Pourquoi les escargots bavent ?",
        category: "animaux",
        keywords: [
            "escargot",
            "bave",
            "glisser",
            "proteger",
            "marcher"
        ],
        answers: {
            5: "Pour avancer ! La bave fait comme un toboggan, ça l’aide à glisser sans se faire mal au ventre.",
            6: "L’escargot n’a pas de pattes. Il fabrique un liquide gluant (le mucus) pour ramper plus facilement sur le sol.",
            7: "Le mucus (la bave) lubrifie le chemin. Ça lui permet de glisser et de ne pas se blesser, même s’il marche sur un cactus !",
            8: "Le mucus facilite la locomotion par reptation et protège le corps mou de la déshydratation et des aspérités du sol."
        },
        activity: {
            type: "experience",
            prompt: "Mouille ton doigt et passe-le sur la table. Ça glisse mieux que si c’est sec, hein ? L’escargot fait pareil."
        }
    },
    {
        id: "q120",
        question: "Pourquoi les poules ne volent pas haut ?",
        category: "animaux",
        keywords: [
            "poule",
            "voler",
            "lourd",
            "ailes",
            "oiseau"
        ],
        answers: {
            5: "Elles sont un peu trop lourdes pour leurs petites ailes. Elles préfèrent courir et gratter la terre.",
            6: "Les poules sont des oiseaux, mais elles volent mal. Elles peuvent juste sauter très haut pour aller sur un perchoir.",
            7: "Leurs muscles sont faits pour marcher longtemps, pas pour voler longtemps. Et on les a élevées pour rester au sol.",
            8: "C’est dû à leur anatomie (poids/taille des ailes) et à la domestication. Elles ont perdu la capacité de vol soutenu, mais peuvent voler sur de courtes distances pour fuir."
        },
        activity: {
            type: "discussion",
            prompt: "As-tu déjà vu une poule courir ? C’est rigolo, elle bouge la tête d’avant en arrière !"
        }
    },
    {
        id: "q121",
        question: "Pourquoi on a des empreintes digitales ?",
        category: "corps",
        keywords: [
            "doigts",
            "empreintes",
            "police",
            "unique",
            "toucher"
        ],
        answers: {
            5: "Les petits dessins sur tes doigts t’aident à agripper les objets sans qu’ils glissent.",
            6: "Regarde le bout de tes doigts : il y a des lignes. Personne au monde n’a les mêmes que toi, c’est ta signature !",
            7: "Ces reliefs améliorent le toucher et la prise des objets. Ils sont uniques : ils permettent de t’identifier à coup sûr.",
            8: "Les crêtes papillaires (empreintes) augmentent la sensibilité tactile et l’adhérence. Elles sont uniques à chaque individu, même chez les jumeaux."
        },
        activity: {
            type: "experience",
            prompt: "Appuie ton doigt sur un scotch transparent puis colle-le sur une feuille blanche. Regarde tes empreintes à la loupe !"
        }
    },
    {
        id: "q122",
        question: "Pourquoi on a le hoquet ?",
        category: "corps",
        keywords: [
            "hoquet",
            "manger",
            "vite",
            "respirer",
            "bruit"
        ],
        answers: {
            5: "C’est quand tu as mangé trop vite ! Un muscle dans ton ventre fait des petits bonds et ça fait ‘hic’.",
            6: "Le muscle qui t’aide à respirer (le diaphragme) se dérègle un peu. Il se contracte tout seul et ça bloque l’air.",
            7: "C’est un spasme du diaphragme. L’air arrive trop vite et tes cordes vocales se ferment d’un coup, ce qui fait le bruit du hoquet.",
            8: "C’est une contraction involontaire du diaphragme suivie de la fermeture brutale de la glotte. C’est souvent causé par une distension de l’estomac ou le stress."
        },
        activity: {
            type: "mini-defi",
            prompt: "Essaie d’arrêter ton hoquet (ou fais semblant). Retiens ta respiration, bois un verre d’eau… qu’est-ce qui marche ?"
        }
    },
    {
        id: "q123",
        question: "Pourquoi on a des ongles ?",
        category: "corps",
        keywords: [
            "ongles",
            "gratter",
            "proteger",
            "doigts",
            "dur"
        ],
        answers: {
            5: "Pour gratter quand ça te démange ! Et pour protéger le bout de tes doigts qui est fragile.",
            6: "Les ongles sont comme des petits boucliers durs. Ils protègent tes doigts et t’aident à attraper des choses très fines.",
            7: "Ils servent à protéger les terminaisons nerveuses du bout des doigts et sont utiles pour saisir, pincer ou gratter.",
            8: "Les ongles sont des plaques de kératine qui protègent les phalanges distales et améliorent la précision de la préhension et la sensibilité tactile."
        },
        activity: {
            type: "observation",
            prompt: "Regarde tes ongles. Vois-tu la petite lune blanche à la base ? C’est la lunule."
        }
    },
    {
        id: "q124",
        question: "Pourquoi on rougit ?",
        category: "corps",
        keywords: [
            "rougit",
            "timide",
            "sang",
            "chaud",
            "visage"
        ],
        answers: {
            5: "Quand tu es gêné, ton sang monte à tes joues. C’est comme si une petite lumière rouge s’allumait.",
            6: "Si tu as une émotion forte (honte, plaisir), ton cœur bat plus vite et envoie du sang dans ton visage. Ça chauffe !",
            7: "C’est une réaction du système nerveux. Les petits vaisseaux sanguins du visage s’ouvrent et le sang afflue, ce qui donne la couleur rouge.",
            8: "Le rougissement est une réponse physiologique involontaire au stress social ou à l’émotion, causée par la dilatation des capillaires sanguins du visage."
        },
        activity: {
            type: "discussion",
            prompt: "Est-ce que tu as déjà rougi ? Quand ? Quand on te fait un compliment ou quand tu fais une bêtise ?"
        }
    },
    {
        id: "q125",
        question: "Pourquoi on a des cils ?",
        category: "corps",
        keywords: [
            "cils",
            "yeux",
            "proteger",
            "poussiere",
            "poils"
        ],
        answers: {
            5: "Les cils sont les gardiens de tes yeux. Ils empêchent la poussière d’entrer dedans.",
            6: "Ces petits poils autour des yeux servent de barrière. Si une mouche ou une poussière approche, ils la bloquent et l’œil se ferme.",
            7: "Ils protègent l’œil des corps étrangers et de la transpiration. Ils détectent aussi ce qui approche grâce à leur sensibilité.",
            8: "Les cils jouent un rôle protecteur en filtrant la poussière et en déclenchant le réflexe de clignement dès qu’ils sont touchés."
        },
        activity: {
            type: "observation",
            prompt: "Regarde les yeux de maman ou papa de très près. Ils ont des cils en haut et en bas, tu as vu ?"
        }
    },
    {
        id: "q126",
        question: "Pourquoi on a un nombril ?",
        category: "corps",
        keywords: [
            "nombril",
            "ventre",
            "bebe",
            "cordon",
            "cicatrice"
        ],
        answers: {
            5: "C’est la marque de quand tu étais dans le ventre de maman. Tu étais attaché par là pour manger.",
            6: "C’est une petite cicatrice. Avant ta naissance, un cordon te reliait à ta maman pour te nourrir. À la naissance, on l’a coupé.",
            7: "Le nombril est la cicatrice du cordon ombilical. C’est par ce tuyau que tu recevais l’oxygène et la nourriture quand tu étais un fœtus.",
            8: "C’est la cicatrice laissée par la chute du cordon ombilical après la naissance. Le cordon assurait les échanges vitaux entre la mère et le fœtus."
        },
        activity: {
            type: "observation",
            prompt: "Regarde ton nombril. Est-il rentré (un creux) ou sorti (une bosse) ? Chaque nombril est différent."
        }
    },
    {
        id: "q127",
        question: "Pourquoi on a des sourcils ?",
        category: "corps",
        keywords: [
            "sourcils",
            "yeux",
            "sueur",
            "visage",
            "emotion"
        ],
        answers: {
            5: "Ils empêchent la sueur de ton front de couler dans tes yeux. Et ils servent à faire des grimaces !",
            6: "Leur forme empêche la pluie ou la transpiration de tomber dans les yeux. Ils aident aussi à montrer si tu es fâché ou étonné.",
            7: "Ils détournent les liquides (sueur) vers les côtés du visage pour protéger la vue. Ils sont aussi essentiels pour l’expression du visage.",
            8: "Leur fonction principale est de protéger l’œil de l’humidité (sueur, pluie). Ils jouent aussi un rôle crucial dans la communication non verbale."
        },
        activity: {
            type: "mini-defi",
            prompt: "Mets-toi devant un miroir. Fais les sourcils froncés (colère) puis les sourcils levés (surprise)."
        }
    },
    {
        id: "q128",
        question: "Pourquoi on a la chaire de poule ?",
        category: "corps",
        keywords: [
            "poule",
            "froid",
            "peur",
            "poils",
            "peau"
        ],
        answers: {
            5: "Quand tu as froid, ta peau fait des petits boutons pour essayer de garder la chaleur. Comme une poule sans plumes !",
            6: "C’est quand tes poils se dressent. Ça arrive quand tu as froid ou que tu as peur (comme un chat qui hérisse son poil).",
            7: "C’est un vieux réflexe. De petits muscles tirent sur tes poils pour les redresser et créer une couche de chaleur (même si on n’a plus assez de poils !).",
            8: "C’est le réflexe pilo-moteur. Les muscles horripilateurs contractent la peau pour dresser les poils, réaction vestigiale de protection contre le froid ou intimidation."
        },
        activity: {
            type: "experience",
            prompt: "Passe un glaçon sur ton bras ou écoute une musique que tu adores. Regarde, les poils se lèvent !"
        }
    },
    {
        id: "q129",
        question: "Pourquoi on a deux oreilles ?",
        category: "corps",
        keywords: [
            "oreilles",
            "entendre",
            "bruit",
            "direction",
            "son"
        ],
        answers: {
            5: "C’est pour mieux entendre ! Une de chaque côté, ça permet de savoir d’où vient le bruit.",
            6: "Avoir deux oreilles permet de savoir si un son vient de gauche ou de droite. C’est très pratique pour traverser la rue.",
            7: "C’est pour localiser les sons (stéréophonie). Le cerveau compare ce que chaque oreille entend pour deviner la position de la source sonore.",
            8: "L’audition binaurale (deux oreilles) permet au cerveau de spatialiser le son en analysant le décalage temporel et d’intensité entre les deux oreilles."
        },
        activity: {
            type: "experience",
            prompt: "Ferme les yeux. Demande à quelqu’un de taper dans ses mains quelque part dans la pièce. Peux-tu montrer où il est ?"
        }
    },
    {
        id: "q130",
        question: "Pourquoi on a le vertige ?",
        category: "corps",
        keywords: [
            "vertige",
            "haut",
            "peur",
            "yeux",
            "tomber"
        ],
        answers: {
            5: "Quand tu es très haut, tes yeux et tes pieds ne sont pas d’accord. Ça tourne dans ta tête !",
            6: "C’est quand ton cerveau est perdu. Tes yeux voient le vide mais tes oreilles (qui gèrent l’équilibre) ne comprennent pas.",
            7: "C’est un conflit entre tes sens. La vue dit ‘on est haut’, mais l’oreille interne dit ‘on ne bouge pas’. Le cerveau panique et crée ce malaise.",
            8: "Le vertige est une discordance sensorielle entre la vision, le système vestibulaire (oreille interne) et la proprioception. Le cerveau a du mal à situer le corps dans l’espace."
        },
        activity: {
            type: "mini-defi",
            prompt: "Tourne 5 fois sur toi-même très vite puis essaie de marcher droit. C’est ça, le vertige (étourdissement) !"
        }
    },
    {
        id: "q131",
        question: "Pourquoi les feux tricolores existent ?",
        category: "divers",
        keywords: [
            "voiture",
            "feu",
            "rouge",
            "vert",
            "route"
        ],
        answers: {
            5: "C’est pour que les voitures ne se cognent pas. Rouge on s’arrête, vert on passe !",
            6: "Ils dirigent la circulation. Chacun son tour : une fois les voitures, une fois les piétons. C’est pour la sécurité.",
            7: "C’est un système pour organiser le trafic routier. Sans eux, ce serait le désordre et il y aura beaucoup d’accidents aux carrefours.",
            8: "La signalisation lumineuse régule les flux de circulation, prévient les collisions et sécurise les traversées pour les piétons."
        },
        activity: {
            type: "mini-defi",
            prompt: "Joue à 1, 2, 3 Soleil. C’est pareil : quand le meneur se retourne (feu rouge), on ne bouge plus !"
        }
    },
    {
        id: "q132",
        question: "Pourquoi le chocolat fond ?",
        category: "divers",
        keywords: [
            "chocolat",
            "fond",
            "chaud",
            "main",
            "manger"
        ],
        answers: {
            5: "Le chocolat est dur quand il est froid, mais il devient liquide quand il a chaud (dans ta main ou ta bouche).",
            6: "Il contient du beurre de cacao qui fond à la chaleur de ton corps. C’est pour ça qu’il est si bon !",
            7: "Le point de fusion du chocolat est proche de 30°C. Ta bouche et ta main sont à 37°C, donc il fond dès qu’il les touche.",
            8: "Le beurre de cacao change d’état (de solide à liquide) à une température proche de celle du corps humain, ce qui donne cette sensation fondante."
        },
        activity: {
            type: "experience",
            prompt: "Mets un carré de chocolat dans ta main fermée. Compte jusqu’à 20. Ouvre : il a commencé à fondre !"
        }
    },
    {
        id: "q133",
        question: "Pourquoi le savon lave ?",
        category: "divers",
        keywords: [
            "savon",
            "laver",
            "sale",
            "mousse",
            "eau"
        ],
        answers: {
            5: "Le savon attrape la saleté et les microbes, et l’eau les emporte. Hop, tout propre !",
            6: "L’eau toute seule n’aime pas le gras. Le savon, lui, s’accroche au gras et à l’eau en même temps pour tout enlever.",
            7: "Les molécules de savon ont deux mains : une qui tient l’eau, une qui tient la graisse (la saleté). En rinçant, tout part ensemble.",
            8: "Le savon est un tensioactif. Il permet de mélanger l’eau et les corps gras (émulsion), ce qui détache la saleté de la peau pour l’évacuer avec l’eau."
        },
        activity: {
            type: "experience",
            prompt: "Mets de l’huile sur tes mains, puis passe-les sous l’eau : ça reste gras. Ajoute du savon : ça part !"
        }
    },
    {
        id: "q134",
        question: "Pourquoi les ballons volent ?",
        category: "divers",
        keywords: [
            "ballon",
            "voler",
            "air",
            "helium",
            "leger"
        ],
        answers: {
            5: "Si tu mets de l’hélium dedans, c’est un gaz plus léger que l’air. Alors le ballon monte comme une bulle !",
            6: "Les ballons de fête sont remplis d’hélium. Ce gaz veut monter au ciel parce qu’il est moins lourd que l’air autour.",
            7: "C’est la poussée d’Archimède. L’hélium est plus léger que l’air. L’air pousse le ballon vers le haut, comme l’eau pousse un ballon de plage.",
            8: "Le gaz à l’intérieur (hélium) a une densité plus faible que l’air environnant. La force qui le pousse vers le haut est plus forte que son poids."
        },
        activity: {
            type: "experience",
            prompt: "Gonfle un ballon avec ta bouche. Lâche-le : il tombe (car ton air est lourd). Seul l’hélium le fait monter."
        }
    },
    {
        id: "q135",
        question: "Pourquoi on met des chaussures ?",
        category: "divers",
        keywords: [
            "chaussures",
            "pieds",
            "marcher",
            "proteger",
            "froid"
        ],
        answers: {
            5: "Pour ne pas se piquer les pieds sur les cailloux et pour ne pas avoir froid l’hiver.",
            6: "Les chaussures sont comme des pneus pour tes pieds. Elles adhèrent au sol et te protègent des blessures.",
            7: "Elles protègent la plante des pieds contre le froid, le chaud et les objets coupants. Elles aident aussi à mieux marcher et courir.",
            8: "La chaussure offre une protection mécanique et thermique. Elle soutient aussi le pied et amortit les chocs lors de la marche."
        },
        activity: {
            type: "mini-defi",
            prompt: "Marche pieds nus sur le carrelage froid puis sur un tapis doux. C’est différent, non ?"
        }
    },
    {
        id: "q136",
        question: "Pourquoi les planètes sont rondes ?",
        category: "univers",
        keywords: [
            "planetes",
            "rondes",
            "boule",
            "gravite",
            "tourne"
        ],
        answers: {
            5: "La planète tire tout vers le milieu, comme un aimant très fort. Ça fait une boule bien ronde.",
            6: "Une force invisible attire tout vers le centre de la planète. La seule forme possible, c’est la boule.",
            7: "Lorsqu’une planète se forme, la gravité attire la matière (gaz, roches) vers le centre de manière égale dans toutes les directions, créant une sphère.",
            8: "La gravité agit de manière uniforme dans toutes les directions, attirant la matière vers le centre de masse pour former une sphère (équilibre hydrostatique)."
        },
        activity: {
            type: "experience",
            prompt: "Fais une boule avec de la pâte à modeler. C’est la forme la plus facile à faire en roulant, non ?"
        }
    },
    {
        id: "q137",
        question: "Pourquoi on ne sent pas la Terre tourner ?",
        category: "univers",
        keywords: [
            "terre",
            "tourne",
            "vitesse",
            "bouge",
            "avion"
        ],
        answers: {
            5: "Parce qu’elle tourne très doucement et régulièrement, sans secousses. Et tout bouge avec nous (l’air, les maisons).",
            6: "C’est comme dans un train ou un avion. Si ça va toujours à la même vitesse sans tourner ni freiner, tu ne sens pas que tu bouges.",
            7: "On ne sent pas le mouvement car la vitesse de rotation est constante. Comme l’atmosphère tourne avec nous, on n’a pas de vent de face.",
            8: "Nous sommes entraînés par le mouvement de la Terre (inertie) à une vitesse constante. En l’absence d’accélération ou de décélération, le mouvement est imperceptible."
        },
        activity: {
            type: "experience",
            prompt: "Monte dans une voiture ou un bus. Si ça roule doucement sur une route lisse, ferme les yeux : on dirait qu’on est arrêté !"
        }
    },
    {
        id: "q138",
        question: "Pourquoi le ciel est noir la nuit ?",
        category: "univers",
        keywords: [
            "nuit",
            "ciel",
            "noir",
            "soleil",
            "etoiles"
        ],
        answers: {
            5: "Parce que le Soleil est caché de l’autre côté de la Terre. Sans sa lumière, l’espace est tout noir.",
            6: "La nuit, nous ne sommes plus face au Soleil. Comme l’espace est vide, il n’y a rien pour allumer le ciel, sauf les étoiles.",
            7: "C’est le paradoxe de la nuit noire. L’univers est immense mais les étoiles sont très loin et pas assez nombreuses pour tout éclairer comme le Soleil.",
            8: "La nuit, nous regardons vers l’espace profond. L’absence de diffusion de la lumière solaire par l’atmosphère révèle le noir du vide spatial."
        },
        activity: {
            type: "observation",
            prompt: "Regarde par la fenêtre ce soir. Arrives-tu à compter les étoiles brillent ?"
        }
    },
    {
        id: "q139",
        question: "Pourquoi il y a des marées ?",
        category: "nature",
        keywords: [
            "marees",
            "mer",
            "lune",
            "eau",
            "haut"
        ],
        answers: {
            5: "C’est la Lune qui fait ça ! Elle tire l’eau de la mer vers elle comme un aimant.",
            6: "La Lune attire l’eau des océans. Quand elle passe au-dessus, l’eau monte (marée haute). Quand elle part, l’eau redescend.",
            7: "C’est l’attraction gravitationnelle de la Lune (et un peu du Soleil) qui soulève les océans. La Terre tourne, donc l’eau monte et descend.",
            8: "Les marées sont dues à la force d’attraction de la Lune et du Soleil sur la masse d’eau des océans, combinée à la rotation de la Terre."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine la plage à marée basse (beaucoup de sable) et à marée haute (l’eau touche les rochers)."
        }
    },
    {
        id: "q141",
        question: "Pourquoi on a peur du noir ?",
        category: "emotions",
        keywords: [
            "peur",
            "noir",
            "voir",
            "imagination",
            "monstre"
        ],
        answers: {
            5: "Dans le noir, on ne voit rien, alors on imagine des choses qui n’existent pas. C’est notre cerveau qui nous joue des tours.",
            6: "C’est normal d’avoir peur quand on ne voit pas ce qu’il y a autour. C’est un vieux réflexe pour se protéger du danger.",
            7: "La peur du noir vient de l’époque des cavernes, où le danger pouvait se cacher la nuit. Aujourd’hui, ton imagination remplit le vide.",
            8: "C’est une peur ancestrale (nyctophobie). L’absence d’informations visuelles met le cerveau en alerte et stimule l’imagination, créant un sentiment d’insécurité."
        },
        activity: {
            type: "experience",
            prompt: "Allume une petite veilleuse. Regarde comme les ombres changent quand tu la bouges. Ce n’est que de la lumière qui manque !"
        }
    },
    {
        id: "q142",
        question: "Pourquoi on doit se laver ?",
        category: "corps",
        keywords: [
            "laver",
            "propre",
            "microbes",
            "malade",
            "sentir"
        ],
        answers: {
            5: "Pour enlever la saleté et les microbes qui pourraient te rendre malade. Et pour sentir bon !",
            6: "On se lave pour chasser les bactéries et la transpiration. Si on ne le fait pas, ça gratte et ça sent mauvais.",
            7: "L’hygiène sert à éliminer les germes, les peaux mortes et la sueur. C’est important pour la santé et pour vivre avec les autres.",
            8: "Le lavage élimine les agents pathogènes (bactéries, virus), les sécrétions (sueur, sébum) et les polluants, prévenant ainsi les infections et les mauvaises odeurs."
        },
        activity: {
            type: "mini-defi",
            prompt: "Lave-toi les mains en chantant ‘Joyeux Anniversaire’ deux fois. C’est le temps qu’il faut pour bien tuer les microbes."
        }
    },
    {
        id: "q143",
        question: "Pourquoi on ne peut pas respirer sous l’eau ?",
        category: "corps",
        keywords: [
            "eau",
            "respirer",
            "poumons",
            "air",
            "poisson"
        ],
        answers: {
            5: "Nos poumons sont faits pour respirer de l’air, pas de l’eau. Si l’eau rentre, on s’étouffe.",
            6: "L’homme ne sait pas attraper l’air caché dans l’eau comme les poissons. Si on essaie, on se noie.",
            7: "Nos poumons ne peuvent pas extraire l’oxygène de l’eau. Ils ont besoin d’air gazeux pour fonctionner.",
            8: "Notre système respiratoire est aérien. Les poumons ne sont pas équipés pour filtrer l’oxygène dissous dans un liquide, contrairement aux branchies."
        },
        activity: {
            type: "experience",
            prompt: "Prends une paille et souffle dans un verre d’eau. Tu fais des bulles : c’est l’air qui sort de tes poumons !"
        }
    },
    {
        id: "q144",
        question: "Pourquoi on a chaud quand on court ?",
        category: "corps",
        keywords: [
            "chaud",
            "sport",
            "courir",
            "energie",
            "muscles"
        ],
        answers: {
            5: "Tes muscles travaillent très fort, comme un moteur. Ça fabrique de la chaleur à l’intérieur de toi.",
            6: "Quand tu bouges, ton corps brûle de l’énergie pour faire marcher tes muscles. Cette énergie se transforme en chaleur.",
            7: "L’activité musculaire produit beaucoup de chaleur. Ton corps chauffe, alors tu transpires pour te refroidir.",
            8: "La contraction musculaire consomme de l’énergie. Une grande partie de cette énergie est libérée sous forme de chaleur thermique, ce qui augmente la température corporelle."
        },
        activity: {
            type: "experience",
            prompt: "Touche tes cuisses après avoir couru un peu. Elles sont chaudes, ce sont tes muscles qui ont chauffé."
        }
    },
    {
        id: "q145",
        question: "Pourquoi il y a des guerres ?",
        category: "societe",
        keywords: [
            "guerre",
            "dispute",
            "pays",
            "chef",
            "paix"
        ],
        answers: {
            5: "C’est comme une grosse bagarre entre des pays. C’est très triste et les gens essaient de faire la paix.",
            6: "Les guerres arrivent quand les chefs de pays ne sont pas d’accord et n’arrivent pas à discuter. Ils se battent pour avoir raison.",
            7: "C’est souvent pour avoir plus de territoire, de richesses ou de pouvoir. Heureusement, il y a des lois internationales pour les éviter.",
            8: "Les conflits armés naissent de désaccords politiques, économiques ou territoriaux que la diplomatie n’a pas réussi à résoudre pacifiquement."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine le drapeau de la Paix (une colombe blanche ou un arc-en-ciel) et accroche-le dans ta chambre."
        },
        isSensitive: true,
        parentAnswer: "Sujet délicat qui peut angoisser. Rassurez l'enfant sur sa propre sécurité (ici, on est en paix). Expliquez que les adultes font tout pour éviter ça. Privilégiez l'idée de mésentente qui tourne mal plutôt que la violence."
    },
    {
        id: "q146",
        question: "Pourquoi on vote ?",
        category: "societe",
        keywords: [
            "vote",
            "choisir",
            "chef",
            "avis",
            "majorite"
        ],
        answers: {
            5: "Voter, c’est donner son avis. On compte les voix et c’est celui qui en a le plus qui gagne.",
            6: "C’est pour choisir nos chefs (comme le président ou le maire) tous ensemble. Chacun met un papier dans la boîte.",
            7: "Dans une démocratie, c’est le peuple qui décide. Voter permet de choisir les personnes qui vont faire les lois et diriger le pays.",
            8: "Le vote est l’expression de la citoyenneté. Il permet d’élire des représentants et de participer aux décisions collectives (démocratie)."
        },
        activity: {
            type: "experience",
            prompt: "Organise un vote en famille pour le dessert de ce soir : Yaourt ou Fruit ? Compte les mains levées !"
        }
    },
    {
        id: "q147",
        question: "Pourquoi on a des noms de famille ?",
        category: "societe",
        keywords: [
            "nom",
            "famille",
            "parents",
            "appeler",
            "histoire"
        ],
        answers: {
            5: "Pour savoir à quelle famille tu appartiens. C’est le même nom que ton papa ou ta maman.",
            6: "Avant, les gens n’avaient qu’un prénom. Mais quand il y a eu trop de ‘Pierre’, on a ajouté un nom pour les reconnaître.",
            7: "Le nom de famille se transmet de parents à enfants. Il raconte un peu l’histoire de tes ancêtres (leur métier ou d’où ils venaient).",
            8: "Le patronyme permet d’identifier les individus et leur filiation. C’est un repère social et administratif indispensable pour l’état civil."
        },
        activity: {
            type: "discussion",
            prompt: "Sais-tu d’où vient ton nom de famille ? Demande à tes parents s’ils connaissent l’histoire."
        }
    },
    {
        id: "q148",
        question: "Pourquoi on ne peut pas tout acheter ?",
        category: "societe",
        keywords: [
            "acheter",
            "argent",
            "interdit",
            "loi",
            "bonheur"
        ],
        answers: {
            5: "Parce qu’on n’a pas des sous infinis ! Et certaines choses, comme les câlins ou l’amitié, ne s’achètent pas.",
            6: "Il faut de l’argent pour acheter. Et puis, on ne peut pas acheter les gens ou les animaux protégés, c’est interdit.",
            7: "L’argent est limité. Et les choses les plus importantes (l’amour, la santé, le temps) n’ont pas de prix, elles ne sont pas à vendre.",
            8: "Les ressources financières sont limitées. De plus, il existe des limites éthiques et légales : on ne peut pas acheter ce qui relève de l’humain ou du bien commun."
        },
        activity: {
            type: "discussion",
            prompt: "Si tu avais tout l’or du monde, qu’est-ce que tu ne pourrais quand même pas acheter ? (Rép : un dinosaure vivant !)"
        }
    },
    {
        id: "q149",
        question: "Pourquoi on doit être poli ?",
        category: "societe",
        keywords: [
            "poli",
            "gentil",
            "respect",
            "amis",
            "bonjour"
        ],
        answers: {
            5: "Être poli, c’est dire ‘s’il te plaît’ et ‘merci’. Ça rend les gens contents et gentils avec toi.",
            6: "C’est une façon de respecter les autres. Si tout le monde est poli, la vie est plus douce et on se dispute moins.",
            7: "La politesse aide à vivre ensemble sans se heurter. C’est comme mettre de l’huile dans les rouages des relations entre les gens.",
            8: "La politesse est un ensemble de règles sociales (savoir-vivre) qui facilitent les interactions et témoignent du respect envers autrui."
        },
        activity: {
            type: "mini-defi",
            prompt: "Aujourd’hui, essaie de tenir la porte à quelqu’un en lui souriant. Tu verras, il te sourira aussi !"
        }
    },
    {
        id: "q150",
        question: "Pourquoi on crie quand on a mal ?",
        category: "corps",
        keywords: [
            "mal",
            "crier",
            "aide",
            "bobo",
            "pleurer"
        ],
        answers: {
            5: "C’est pour appeler à l’aide ! ‘Aïe’, ça veut dire ‘Maman, viens me soigner !’.",
            6: "Crier permet de faire sortir la douleur et de prévenir les autres qu’on est blessé.",
            7: "C’est un réflexe. Le cri alerte l’entourage qu’il y a un danger ou une blessure. Ça aide aussi un peu à supporter la douleur.",
            8: "Le cri de douleur est une réaction réflexe de signalement. Il a une fonction d’alerte pour obtenir de l’aide et évacuer le stress soudain."
        },
        activity: {
            type: "discussion",
            prompt: "Quel est le petit mot que tu dis quand tu te cognes ? Aïe ? Ouille ? En anglais, on dit ‘Ouch’ !"
        }
    },
    {
        id: "q151",
        question: "Pourquoi on ne voit pas l’air ?",
        category: "divers",
        keywords: [
            "air",
            "invisible",
            "gaz",
            "voir",
            "transparent"
        ],
        answers: {
            5: "L’air est comme une vitre invisible. Tu peux regarder à travers sans le voir, mais il est bien là quand le vent souffle.",
            6: "L’air est fait de petits grains tout petits, trop petits pour être vus. Et ils sont transparents, comme du verre.",
            7: "Les molécules qui font l’air sont trop petites et trop éloignées pour arrêter la lumière. C’est pour ça qu’il est invisible.",
            8: "L’air est un mélange de gaz incolorés et transparents. Il n’absorbe ni ne réfléchit la lumière visible, ce qui le rend invisible à l’œil nu."
        },
        activity: {
            type: "experience",
            prompt: "Avec l'aide d'un adulte, regarde au-dessus d’un radiateur très chaud ou d’une route en été. Tu vois l’air qui tremble ? Là, on le voit un peu !"
        }
    },
    {
        id: "q152",
        question: "Pourquoi l’eau éteint le feu ?",
        category: "divers",
        keywords: [
            "feu",
            "eau",
            "eteint",
            "froid",
            "pompier"
        ],
        answers: {
            5: "Le feu a besoin d’air et de chaleur. L’eau refroidit tout et étouffe le feu.",
            6: "L’eau mouille le bois qui brûle et l’empêche de continuer. En plus, elle enlève la chaleur du feu.",
            7: "L’eau prive le feu d’oxygène (en le recouvrant) et refroidit le combustible. Sans chaleur ni air, le feu meurt.",
            8: "L’eau agit par refroidissement (baisse de température) et par étouffement (la vapeur d’eau chasse l’oxygène nécessaire à la combustion)."
        },
        activity: {
            type: "discussion",
            prompt: "Si une bougie brûle, ne mets jamais d’eau dessus toi-même ! Appelle un adulte. C’est le travail des pompiers."
        }
    },
    {
        id: "q153",
        question: "Pourquoi le fer rouille ?",
        category: "divers",
        keywords: [
            "rouille",
            "fer",
            "eau",
            "orange",
            "metal"
        ],
        answers: {
            5: "Si tu laisses ton vélo sous la pluie, il devient orange : c’est la rouille. L’eau abîme le métal.",
            6: "C’est une maladie du fer quand il est mouillé. L’air et l’eau attaquent le métal et le transforment en poussière orange.",
            7: "C’est une réaction chimique. Le fer, l’oxygène de l’air et l’eau se mélangent pour faire de l’oxyde de fer (la rouille).",
            8: "La rouille est le résultat de l’oxydation du fer. Au contact de l’eau et du dioxygène, le fer se corrode et se désagrège."
        },
        activity: {
            type: "observation",
            prompt: "Demande à un adulte de t'aider à chercher cherche un vieux portail ou un outil dans le jardin avec des taches oranges. Frotte avec un mouchoir : c’est de la rouille."
        }
    },
    {
        id: "q154",
        question: "Pourquoi les aimants collent ?",
        category: "divers",
        keywords: [
            "aimant",
            "colle",
            "metal",
            "invisible",
            "magique"
        ],
        answers: {
            5: "Les aimants sont des pierres magiques qui adorent le métal. Ils s’attrapent très fort !",
            6: "Ils ont une force invisible qui attire le fer. On peut coller des dessins sur le frigo grâce à eux.",
            7: "Un aimant crée un champ magnétique. Il attire les objets qui contiennent du fer. Il a un pôle Nord et un pôle Sud.",
            8: "C’est le magnétisme. L’aimant génère un champ de force qui aligne les électrons des matériaux ferromagnétiques, créant une attraction."
        },
        activity: {
            type: "experience",
            prompt: "Prends un magnet du frigo. Essaie de le coller sur la table en bois, sur la fenêtre… ça marche ? Non, que sur le métal !"
        }
    },
    {
        id: "q155",
        question: "Pourquoi les médicaments soignent ?",
        category: "corps",
        keywords: [
            "medicament",
            "malade",
            "docteur",
            "guerir",
            "aide"
        ],
        answers: {
            5: "Les médicaments sont des aides pour ton corps. Ils l’aident à chasser les vilains microbes.",
            6: "C’est des produits spéciaux qui aident ton corps à gagner la bagarre contre la maladie.",
            7: "Chaque médicament a une mission : tuer les bactéries (antibiotique), baisser la fièvre ou calmer la douleur. Il aide ton corps à guérir.",
            8: "Les principes actifs des médicaments agissent sur les cellules ou les agents pathogènes pour rétablir le fonctionnement normal de l’organisme."
        },
        activity: {
            type: "discussion",
            prompt: "Quand tu prends du sirop, c’est pour ta toux. Il ne faut jamais prendre de médicaments sans tes parents, c’est dangereux !"
        }
    },
    {
        id: "q156",
        question: "Pourquoi on aime la musique ?",
        category: "emotions",
        keywords: [
            "musique",
            "chanson",
            "danser",
            "joie",
            "entendre"
        ],
        answers: {
            5: "La musique fait danser et rêver. Ça rend joyeux ou ça calme quand on est énervé.",
            6: "C’est joli à entendre. Le rythme donne envie de bouger et la mélodie fait ressentir des émotions.",
            7: "La musique parle directement à notre cerveau et à notre cœur. Elle peut nous faire pleurer ou nous donner plein d’énergie.",
            8: "La musique stimule les zones du plaisir dans le cerveau (dopamine). Elle a un pouvoir puissant sur nos émotions et notre humeur."
        },
        activity: {
            type: "experience",
            prompt: "Mets ta chanson préférée et ferme les yeux. Est-ce qu’elle te rend joyeux, triste ou calme ?"
        }
    },
    {
        id: "q157",
        question: "Pourquoi on fait des cadeaux ?",
        category: "societe",
        keywords: [
            "cadeau",
            "plaisir",
            "anniversaire",
            "amis",
            "fete"
        ],
        answers: {
            5: "Pour faire plaisir ! Quand on aime quelqu’un, on lui offre quelque chose pour le voir sourire.",
            6: "C’est pour fêter un moment spécial (anniversaire, Noël) et montrer aux gens qu’on pense à eux.",
            7: "Offrir un cadeau, c’est un signe d’affection. Ça renforce l’amitié et ça fait autant plaisir à celui qui donne qu’à celui qui reçoit.",
            8: "Le don est un acte social qui entretient les liens. Il symbolise l’attachement, la gratitude ou la célébration d’un événement."
        },
        activity: {
            type: "dessin",
            prompt: "Avec un adulte, dessine le plus beau cadeau que tu aimerais recevoir. Un vélo ? Un animal ? Une fusée ?"
        }
    },
    {
        id: "q158",
        question: "Pourquoi on décore le sapin de Noël ?",
        category: "societe",
        keywords: [
            "noel",
            "sapin",
            "fete",
            "hiver",
            "lumiere"
        ],
        answers: {
            5: "Le sapin reste vert même en hiver, c’est magique. On le décore pour faire une jolie lumière dans la maison.",
            6: "C’est une vieille tradition pour fêter l’hiver. On met des boules et des guirlandes pour attendre le Père Noël.",
            7: "Autrefois, on décorait un arbre pour célébrer le retour du soleil. Aujourd’hui, c’est le symbole de la fête de Noël en famille.",
            8: "C’est une tradition d’origine païenne et chrétienne. L’arbre à feuilles persistantes symbolise la vie au cœur de l’hiver et la lumière."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un grand sapin vert et colorie plein de boules de toutes les couleurs dedans !"
        }
    },
    {
        id: "q159",
        question: "Pourquoi on se déguise ?",
        category: "societe",
        keywords: [
            "deguise",
            "carnaval",
            "autre",
            "jouer",
            "fete"
        ],
        answers: {
            5: "Pour jouer à être quelqu’un d’autre ! Un pirate, une fée… c’est rigolo de changer de tête.",
            6: "C’est pour s’amuser pendant le Carnaval ou Halloween. On peut devenir un super-héros pour une journée.",
            7: "Se déguiser permet de jouer un rôle et de sortir de son quotidien. On fait la fête incognito derrière un masque.",
            8: "Le déguisement est un jeu de rôle social. Il permet de transgresser les règles habituelles de manière ludique lors de fêtes traditionnelles."
        },
        activity: {
            type: "mini-defi",
            prompt: "Fabrique un masque avec une assiette en carton ou du papier. Fais des trous pour les yeux et colorie-le !"
        }
    },
    {
        id: "q160",
        question: "Pourquoi on a des vacances ?",
        category: "societe",
        keywords: [
            "vacances",
            "repos",
            "ecole",
            "jouer",
            "famille"
        ],
        answers: {
            5: "Pour se reposer après l’école et le travail. On peut jouer toute la journée !",
            6: "Le cerveau et le corps ont besoin de faire une pause pour mieux travailler après. C’est le moment de profiter de la famille.",
            7: "Les vacances servent à couper le rythme de l’année. On découvre de nouveaux endroits ou on se repose pour récupérer de la fatigue.",
            8: "Les congés permettent le repos physique et psychologique nécessaire à l’équilibre. C’est un droit social pour les travailleurs et les élèves."
        },
        activity: {
            type: "discussion",
            prompt: "Quel est ton meilleur souvenir de vacances ? La mer ? La montagne ? Ou rester à la maison ?"
        }
    },
    {
        id: "q161",
        question: "Pourquoi on a des copains ?",
        category: "emotions",
        keywords: [
            "copains",
            "amis",
            "jouer",
            "confiance",
            "aimer"
        ],
        answers: {
            5: "Pour jouer et rire ensemble. Avec un copain, on n’est jamais tout seul.",
            6: "Les amis sont là pour partager les bons moments et t’aider quand tu es triste. On peut tout leur raconter.",
            7: "L’amitié est très importante. C’est une relation de confiance choisie. Les amis nous soutiennent et nous aident à grandir.",
            8: "L’amitié répond au besoin d’appartenance et d’affection. Elle permet le partage, le soutien émotionnel et la socialisation."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine ton meilleur ami (ou ton amie). Écris son prénom à côté."
        }
    },
    {
        id: "q162",
        question: "Pourquoi on dit des mensonges ?",
        category: "emotions",
        keywords: [
            "mensonge",
            "verite",
            "peur",
            "punition",
            "inventer"
        ],
        answers: {
            5: "Parfois on ment parce qu’on a peur de se faire gronder. Mais après, on se sent mal.",
            6: "On invente des choses pour se rendre intéressant ou pour cacher une bêtise. Mais dire la vérité, c’est plus courageux.",
            7: "Le mensonge sert souvent à éviter une punition ou à ne pas faire de la peine. Mais la vérité finit toujours par se savoir.",
            8: "On ment par peur des conséquences, par honte ou pour protéger son image. C’est une stratégie sociale, mais qui abîme la confiance."
        },
        activity: {
            type: "discussion",
            prompt: "Raconte l’histoire de ‘Pierre et le Loup’ (ou demande à tes parents). Si on ment trop, plus personne ne nous croit !"
        }
    },
    {
        id: "q163",
        question: "Pourquoi il y a des riches et des pauvres ?",
        category: "societe",
        keywords: [
            "argent",
            "pauvres",
            "injuste",
            "chance",
            "partage"
        ],
        answers: {
            5: "Certains ont beaucoup de sous, d’autres très peu. C’est triste et ce n’est pas toujours juste.",
            6: "La vie n’est pas pareille pour tout le monde. Certains ont de la chance, de bons métiers, et d’autres ont des difficultés.",
            7: "L’argent est mal partagé dans le monde. Des gens gagnent beaucoup, et d’autres n’arrivent pas à trouver de travail ou vivent dans des pays difficiles.",
            8: "Les inégalités économiques viennent de l’histoire, de la politique et de la chance. La société essaie de les réduire (solidarité), mais elles existent toujours."
        },
        activity: {
            type: "discussion",
            prompt: "Si tu avais beaucoup d’argent, est-ce que tu le garderais tout pour toi ou tu en donnerais un peu ? À qui ?"
        },
        isSensitive: true,
        parentAnswer: "Abordez l'injustice sociale avec des mots simples (chance, histoire, métier). Insistez sur la solidarité et le fait que l'argent ne fait pas la valeur d'une personne."
    },
    {
        id: "q164",
        question: "Pourquoi on va chez le coiffeur ?",
        category: "societe",
        keywords: [
            "coiffeur",
            "cheveux",
            "couper",
            "beau",
            "pousser"
        ],
        answers: {
            5: "Pour couper les cheveux quand ils sont trop longs et qu’ils vont dans les yeux. Et pour être tout beau !",
            6: "Les cheveux poussent tout le temps. Le coiffeur sait les couper droit pour faire une jolie coupe.",
            7: "C’est pour l’hygiène et l’esthétique. On entretient ses cheveux pour qu’ils soient en bonne santé et pour avoir du style.",
            8: "Aller chez le coiffeur est un soin corporel et esthétique. Cela permet de contrôler la pousse des cheveux et de soigner son apparence."
        },
        activity: {
            type: "mini-defi",
            prompt: "Fais-toi une coiffure rigolote avec tes mains devant le miroir (cheveux en pétard, raie au milieu…)."
        }
    },
    {
        id: "q165",
        question: "Pourquoi les bébés pleurent ?",
        category: "corps",
        keywords: [
            "bebe",
            "pleure",
            "parler",
            "faim",
            "couche"
        ],
        answers: {
            5: "Ils ne savent pas parler ! Alors pour dire ‘J’ai faim’ ou ‘J’ai fait pipi’, ils pleurent.",
            6: "C’est leur seule façon de s’exprimer. S’ils pleurent, c’est qu’ils ont besoin de quelque chose (manger, dormir, un câlin).",
            7: "Le cri du bébé est un signal d’alarme pour les parents. Comme il est sans défense, il pleure pour qu’on vienne s’occuper de lui.",
            8: "Les pleurs sont le moyen de communication inné du nourrisson pour exprimer ses besoins physiologiques ou émotionnels."
        },
        activity: {
            type: "mini-defi",
            prompt: "Fais semblant d’être un bébé qui veut son biberon sans parler (juste en faisant des bruits et des gestes)."
        }
    },
    {
        id: "q166",
        question: "Pourquoi on a des poubelles ?",
        category: "societe",
        keywords: [
            "poubelle",
            "jeter",
            "propre",
            "recycler",
            "nature"
        ],
        answers: {
            5: "Pour ne pas jeter les papiers par terre. Si tout le monde jetait dans la rue, ce serait tout sale !",
            6: "On met les déchets à la poubelle pour garder la maison et la ville propres. Après, le camion vient les chercher.",
            7: "C’est pour gérer nos déchets. On trie (plastique, verre) pour recycler et protéger la planète. La poubelle évite la pollution.",
            8: "La gestion des déchets est essentielle pour l’hygiène publique et l’environnement. Les poubelles permettent de collecter et traiter les ordures."
        },
        activity: {
            type: "mini-defi",
            prompt: "Avec un adulte, vérifie la poubelle de recyclage (la jaune ou la verte). As-tu bien mis le carton dedans ?"
        }
    },
    {
        id: "q167",
        question: "Pourquoi on dort la nuit ?",
        category: "corps",
        keywords: [
            "nuit",
            "dormir",
            "noir",
            "rythme",
            "lumiere"
        ],
        answers: {
            5: "Quand il fait noir, ton corps comprend qu’il est l’heure de se reposer. La nuit aide à bien dormir.",
            6: "Notre corps est réglé sur le soleil. Quand la lumière s’éteint, le cerveau sait que c’est le moment de dormir.",
            7: "Nous sommes des animaux diurnes (qui vivent le jour). La nuit, notre horloge interne fabrique une hormone pour dormir (la mélatonine).",
            8: "Notre rythme biologique (circadien) est calé sur l’alternance jour/nuit. L’obscurité déclenche la sécrétion de mélatonine qui provoque le sommeil."
        },
        activity: {
            type: "observation",
            prompt: "Essaie de dormir 5 minutes en plein jour. C’est plus dur que la nuit, non ?"
        }
    },
    {
        id: "q168",
        question: "Pourquoi les avions ont des ailes ?",
        category: "divers",
        keywords: [
            "avion",
            "ailes",
            "voler",
            "air",
            "oiseau"
        ],
        answers: {
            5: "Pour faire comme les oiseaux ! L’air passe sous les ailes et porte l’avion.",
            6: "Les ailes servent à s’appuyer sur l’air. Quand l’avion va vite, l’air le soulève grâce à ses ailes.",
            7: "C’est la portance. La forme de l’aile fait que l’air passe plus vite dessus que dessous, ce qui aspire l’avion vers le haut.",
            8: "Les ailes génèrent la portance aérodynamique nécessaire pour compenser le poids de l’avion et le maintenir en vol."
        },
        activity: {
            type: "experience",
            prompt: "Fais un avion en papier. Lance-le. S’il n’avait pas d’ailes (juste une boule de papier), il tomberait tout de suite !"
        }
    },
    {
        id: "q169",
        question: "Pourquoi on met de la crème solaire ?",
        category: "corps",
        keywords: [
            "creme",
            "soleil",
            "peau",
            "brulure",
            "proteger"
        ],
        answers: {
            5: "Pour ne pas devenir rouge écrevisse ! Le soleil tape fort et peut brûler ta peau.",
            6: "La crème fait un bouclier sur ta peau. Elle empêche les rayons méchants du soleil de te faire mal.",
            7: "Les rayons UV du soleil sont dangereux. Ils peuvent causer des coups de soleil douloureux. La crème les filtre.",
            8: "La crème solaire contient des filtres anti-UV qui protègent l’épiderme des brûlures et des dommages causés par le rayonnement solaire."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un bonhomme sur la plage avec un chapeau, des lunettes et plein de crème blanche sur le nez !"
        }
    },
    {
        id: "q170",
        question: "Pourquoi on a des dents de sagesse ?",
        category: "corps",
        keywords: [
            "dents",
            "sagesse",
            "bouche",
            "grandir",
            "inutile"
        ],
        answers: {
            5: "Ce sont des dents qui poussent quand on est très grand (adulte). Parfois elles nous embêtent.",
            6: "C’est un souvenir de nos ancêtres qui avaient de plus grandes mâchoires pour manger de la viande crue.",
            7: "Elles arrivent vers 18 ans. Aujourd’hui, nos mâchoires sont plus petites, alors elles n’ont plus trop de place et on les enlève souvent.",
            8: "Ce sont des vestiges évolutifs. Nos ancêtres en avaient besoin pour mastiquer des aliments durs. Aujourd’hui, elles sont souvent inutiles voire gênantes."
        },
        activity: {
            type: "discussion",
            prompt: "Demande à tes parents s’ils ont encore leurs dents de sagesse ou si la petite souris les a prises (chez le dentiste) !"
        }
    },
    {
        id: "q173",
        question: "Pourquoi les moustiques nous piquent ?",
        category: "animaux",
        keywords: [
            "moustique",
            "piqure",
            "sang",
            "gratte",
            "bebe"
        ],
        answers: {
            5: "C’est la maman moustique qui pique. Elle a besoin d’un peu de sang pour nourrir ses œufs.",
            6: "Seules les mamans piquent. Elles prennent une petite goutte de sang pour donner des forces à leurs bébés moustiques.",
            7: "Le sang contient des protéines nécessaires pour les œufs du moustique. Quand elle pique, elle met un peu de salive, et c’est ça qui gratte.",
            8: "La femelle moustique est hématophage (mangeuse de sang). Elle a besoin des nutriments du sang pour le développement de ses œufs."
        },
        activity: {
            type: "discussion",
            prompt: "Promène-toi au parc avec un adulte et pourquoi ça gratte ? C’est parce que ton corps réagit à la salive du moustique. Il ne faut pas gratter sinon ça s’infecte !"
        }
    },
    {
        id: "q174",
        question: "Pourquoi on doit trier les déchets ?",
        category: "societe",
        keywords: [
            "trier",
            "dechets",
            "poubelle",
            "recycler",
            "nature"
        ],
        answers: {
            5: "Pour donner une nouvelle vie aux objets. Avec des bouteilles en plastique, on peut fabriquer des pulls !",
            6: "Si on mélange tout, on ne peut rien réutiliser. En triant, on peut transformer les vieux objets en nouveaux objets.",
            7: "Le recyclage permet d’économiser les ressources de la Terre (comme le bois ou le pétrole) et de moins polluer la nature.",
            8: "Le tri sélectif permet de valoriser les déchets en les recyclant. Cela réduit le volume d’ordures et préserve les matières premières naturelles."
        },
        activity: {
            type: "mini-defi",
            prompt: "Regarde dans la cuisine : as-tu une poubelle spéciale pour le verre et le plastique ? C’est ça le tri !"
        }
    },
    {
        id: "q175",
        question: "Pourquoi l’eau de la mer monte et descend ?",
        category: "nature",
        keywords: [
            "maree",
            "lune",
            "mer",
            "monter",
            "descendre"
        ],
        answers: {
            5: "La Lune est un peu magique : elle tire l’eau de la mer vers elle, comme un aimant.",
            6: "La Lune attire l’eau des océans comme un gros aimant. Quand elle passe, l’eau se soulève un peu.",
            7: "C’est l’attraction de la Lune qui crée les marées. Quand la Lune passe au-dessus de l’océan, elle ‘souleve’ l’eau.",
            8: "Ce phénomène s’appelle la marée. Il est causé principalement par la force gravitationnelle exercée par la Lune (et un peu le Soleil) sur les océans."
        },
        activity: {
            type: "discussion",
            prompt: "As-tu déjà fait un château de sable ? Si la marée monte, la mer va venir le détruire !"
        }
    },
    {
        id: "q177",
        question: "Pourquoi les feux d’artifice sont colorés ?",
        category: "divers",
        keywords: [
            "feu",
            "artifice",
            "couleur",
            "poudre",
            "ciel"
        ],
        answers: {
            5: "C’est de la poudre magique ! En brûlant, différentes poudres font différentes couleurs (rouge, vert, bleu).",
            6: "On mélange de la poudre à canon avec des métaux spéciaux. Quand ça explose, chaque métal fait une couleur différente.",
            7: "C’est de la chimie. Le cuivre fait du bleu, le sodium fait du jaune… En brûlant dans le ciel, ils libèrent ces belles lumières.",
            8: "Les couleurs proviennent de la combustion de sels métalliques. Chaque élément chimique émet une lumière d’une couleur spécifique lorsqu’il est chauffé à haute température."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un grand feu d’artifice avec plein de traits de couleurs qui explosent dans le ciel noir."
        }
    },
    {
        id: "q178",
        question: "Pourquoi les fourmis marchent à la queue leu leu ?",
        category: "animaux",
        keywords: [
            "fourmis",
            "ligne",
            "odeur",
            "suivre",
            "chemin"
        ],
        answers: {
            5: "Elles suivent l’odeur de la copine de devant pour ne pas se perdre et trouver le chemin de la nourriture.",
            6: "La première fourmi laisse une trace invisible (une odeur). Les autres la sentent et suivent le chemin exact.",
            7: "Elles déposent des phéromones (des parfums chimiques) sur le sol. C’est comme un GPS pour dire ‘La nourriture est par là !’.",
            8: "Les fourmis suivent une piste olfactive de phéromones laissée par les éclaireuses. Cela leur permet de créer une route efficace vers une ressource."
        },
        activity: {
            type: "observation",
            prompt: "Demande à un adulte de t'accompagner dehors. si tu vois des fourmis dehors, regarde bien. Elles se touchent les antennes quand elles se croisent pour se parler !"
        }
    },
    {
        id: "q179",
        question: "Pourquoi on a des lunettes ?",
        category: "corps",
        keywords: [
            "lunettes",
            "yeux",
            "voir",
            "flou",
            "corriger"
        ],
        answers: {
            5: "C’est pour aider les yeux fatigués ou qui ne voient pas bien. Avec des lunettes, tout redevient net !",
            6: "Parfois, l’œil n’est pas parfait. Les lunettes sont des loupes qui corrigent la vue pour qu’on voie bien au tableau ou dans un livre.",
            7: "Les verres des lunettes corrigent les défauts de la vision (comme la myopie). Ils remettent l’image bien nette au fond de l’œil.",
            8: "Les lunettes (verres correcteurs) compensent les anomalies optiques de l'œil (myopie, astigmatisme...) en modifiant le trajet de la lumière vers la rétine."
        },
        activity: {
            type: "experience",
            prompt: "Si quelqu’un a des lunettes (demande la permission), regarde à travers (sans les mettre). Tout a l’air bizarre, non ?"
        }
    },
    {
        id: "q180",
        question: "Pourquoi les camions de pompiers sont rouges ?",
        category: "societe",
        keywords: [
            "pompier",
            "rouge",
            "voir",
            "urgence",
            "danger"
        ],
        answers: {
            5: "Parce que le rouge, ça se voit très bien ! Comme ça, tout le monde les laisse passer.",
            6: "Le rouge est une couleur qui attire l’œil et signale le danger ou l’urgence. Les voitures doivent les laisser passer.",
            7: "C’est pour être visibles de loin et signaler une urgence. Le rouge est la couleur symbolique du feu et du danger.",
            8: "La couleur rouge a été choisie pour sa haute visibilité et sa signification universelle d’alerte et de danger, facilitant la priorité sur la route."
        },
        activity: {
            type: "mini-defi",
            prompt: "Donne la main à un adulte dans la rue. compte combien de voitures rouges tu vois dans la rue ou sur un parking. Est-ce qu’il y en a beaucoup ?"
        }
    },
    {
        id: "q181",
        question: "Pourquoi on baille ?",
        category: "corps",
        keywords: [
            "baillem",
            "fatigue",
            "dormir",
            "bouche",
            "cerveau"
        ],
        answers: {
            5: "C’est parce que tu as sommeil. Ton corps ouvre grand la bouche pour prendre de l’air et se réveiller un peu.",
            6: "Bâiller aide à rafraîchir ton cerveau quand il a chaud ou qu’il est fatigué. C’est comme ouvrir la fenêtre.",
            7: "On baille pour refroidir le cerveau et rester éveillé. C’est aussi contagieux : si tu vois quelqu’un bailler, tu as envie de le faire !",
            8: "Le bâillement serait un mécanisme de thermorégulation du cerveau (le refroidir) et de stimulation de la vigilance. C’est une réaction physiologique involontaire."
        },
        activity: {
            type: "experience",
            prompt: "Essaie de bailler très fort devant ta famille. Regarde si quelqu’un d’autre baille juste après toi !"
        }
    },
    {
        id: "q182",
        question: "Pourquoi les arbres perdent leurs feuilles ?",
        category: "nature",
        keywords: [
            "arbre",
            "feuilles",
            "automne",
            "froid",
            "hiver"
        ],
        answers: {
            5: "En hiver, il fait trop froid. L’arbre dort et ne peut plus nourrir ses feuilles, alors elles tombent.",
            6: "L’arbre se protège du froid. Garder ses feuilles lui demanderait trop d’énergie, alors il les laisse tomber et attend le printemps.",
            7: "C’est une stratégie de survie. En automne, il y a moins de lumière. L’arbre arrête la circulation de la sève vers les feuilles pour s’économiser.",
            8: "L’abscission (chute des feuilles) permet à l’arbre de réduire ses besoins en eau et en énergie durant la période hivernale défavorable."
        },
        activity: {
            type: "observation",
            prompt: "Ramasse des feuilles mortes en automne. Elles sont craquantes et marron. Au printemps, elles seront toutes vertes !"
        }
    },
    {
        id: "q183",
        question: "Pourquoi on a peur des araignées ?",
        category: "emotions",
        keywords: [
            "peur",
            "araignee",
            "bites",
            "poils",
            "pattes"
        ],
        answers: {
            5: "Elles ont beaucoup de pattes et courent vite, ça surprend ! Mais la plupart sont gentilles.",
            6: "Souvent, on a peur parce qu’on ne les connaît pas. On pense qu’elles vont piquer, mais les petites araignées de maison sont inoffensives.",
            7: "C’est parfois une phobie apprise (on voit les autres avoir peur). Pourtant, les araignées sont très utiles pour manger les moustiques.",
            8: "L’arachnophobie peut être un réflexe évolutif de protection, ou un comportement culturellement acquis. En réalité, peu d’araignées sont dangereuses pour l’homme."
        },
        activity: {
            type: "dessin",
            prompt: "Ne touche pas, mais observe avec un adulte. dessine une araignée rigolote avec un chapeau et des chaussures à ses 8 pattes. Elle fait moins peur comme ça !"
        }
    },
    {
        id: "q184",
        question: "Pourquoi la glace fond ?",
        category: "divers",
        keywords: [
            "glace",
            "fond",
            "chaud",
            "eau",
            "soleil"
        ],
        answers: {
            5: "La glace, c’est de l’eau qui a très froid. Si tu la réchauffes, elle redevient de l’eau liquide.",
            6: "La chaleur fait bouger les petits morceaux d’eau qui étaient collés. Ils se détachent et la glace devient de l’eau.",
            7: "C’est le changement d’état. Au-dessus de 0°C, la glace (solide) ne peut plus tenir et se transforme en eau (liquide).",
            8: "La fusion est le passage de l’état solide à liquide. L’apport de chaleur (énergie) brise les liaisons entre les molécules d’eau qui formaient la glace."
        },
        activity: {
            type: "experience",
            prompt: "Mets un glaçon dans un verre et attends. Regarde, il devient tout petit et il y a de l’eau au fond !"
        }
    },
    {
        id: "q185",
        question: "Pourquoi on doit aller à l’école ?",
        category: "societe",
        keywords: [
            "ecole",
            "apprendre",
            "lire",
            "compter",
            "amis"
        ],
        answers: {
            5: "Pour apprendre à lire, à compter et à se faire des copains. C’est pour devenir grand !",
            6: "L’école sert à découvrir plein de choses sur le monde. C’est important pour choisir ce que tu voudras faire plus tard.",
            7: "C’est un droit et une obligation. On y apprend les bases (français, maths) mais aussi à vivre avec les autres et à réfléchir par soi-même.",
            8: "L’instruction est obligatoire pour garantir l’égalité des chances, acquérir des connaissances fondamentales et se sociabiliser."
        },
        activity: {
            type: "discussion",
            prompt: "Qu’est-ce que tu préfères à l’école ? La récré ? Le dessin ? Ou apprendre à lire ?"
        }
    },
    {
        id: "q186",
        question: "Pourquoi les bananes sont courbées ?",
        category: "nature",
        keywords: [
            "banane",
            "courbe",
            "soleil",
            "pousser",
            "fruit"
        ],
        answers: {
            5: "Parce qu’elles poussent vers le soleil ! Elles se tordent pour attraper la lumière.",
            6: "Les bananes grandissent en essayant de monter vers le ciel et le soleil, alors que la tige les tient vers le bas. Ça les fait courber.",
            7: "C’est un phénomène naturel (géotropisme négatif). Le fruit pousse vers le haut, contre la gravité, pour chercher la lumière du soleil.",
            8: "La courbure est due à la croissance du fruit qui cherche à s’orienter vers la lumière, s’opposant à la gravité qui tire la grappe vers le bas."
        },
        activity: {
            type: "observation",
            prompt: "Regarde une banane. Essaie de la poser à plat sur la table. Elle fait un petit pont !"
        }
    },
    {
        id: "q187",
        question: "Pourquoi on a des rêves ?",
        category: "corps",
        keywords: [
            "reve",
            "dormir",
            "nuit",
            "cerveau",
            "histoire"
        ],
        answers: {
            5: "C’est ton cerveau qui se raconte des histoires pendant que tu dors. Parfois c’est rigolo, parfois non.",
            6: "Pendant la nuit, ton cerveau trie tout ce que tu as appris le jour. Il mélange les images et ça fait des rêves bizarres.",
            7: "Le rêve aide à ranger les souvenirs dans ta mémoire. C’est comme un film que ton cerveau fabrique avec tes émotions et tes pensées.",
            8: "Les rêves surviennent surtout pendant le sommeil paradoxal. Ils participent à la consolidation de la mémoire et à la régulation des émotions."
        },
        activity: {
            type: "discussion",
            prompt: "Raconte ton rêve le plus drôle à tes parents. Est-ce que tu volais comme un oiseau ?"
        }
    },
    {
        id: "q189",
        question: "Pourquoi on met une ceinture en voiture ?",
        category: "societe",
        keywords: [
            "ceinture",
            "voiture",
            "proteger",
            "accident",
            "securite"
        ],
        answers: {
            5: "Pour ne pas tomber si la voiture s’arrête d’un coup ! C’est pour ta sécurité.",
            6: "Si la voiture freine fort, la ceinture te retient sur ton siège. Sans elle, tu pourrais te cogner et te faire très mal.",
            7: "C’est la loi et c’est vital. En cas d’accident, la ceinture t’empêche d’être projeté en avant. Elle sauve des vies.",
            8: "La ceinture de sécurité retient le corps en cas de choc ou de freinage brusque, utilisant l’inertie pour bloquer le passager et éviter l’éjection."
        },
        activity: {
            type: "mini-defi",
            prompt: "La prochaine fois que tu montes en voiture, essaie d’être le premier à attacher ta ceinture. Clic !"
        }
    },
    {
        id: "q190",
        question: "Pourquoi il y a des éclairs ?",
        category: "nature",
        keywords: [
            "eclair",
            "orage",
            "electricite",
            "ciel",
            "lumiere"
        ],
        answers: {
            5: "C’est de l’électricité dans le ciel ! Les nuages se frottent et CRAC, ça fait une étincelle géante.",
            6: "Les nuages d’orage sont chargés d’électricité. Quand il y en a trop, elle saute vers la terre : c’est l’éclair.",
            7: "C’est une décharge électrique. De petites glaces dans le nuage se cognent et créent de l’électricité statique, qui finit par faire une étincelle.",
            8: "La foudre est une décharge électrostatique disruptive qui rétablit l’équilibre électrique entre le nuage et le sol ou entre deux nuages."
        },
        activity: {
            type: "observation",
            prompt: "Pendant un orage (reste bien à l’abri), regarde le ciel. L’éclair arrive toujours avant le tonnerre !"
        }
    },
    {
        id: "q191",
        question: "Pourquoi on a chaud au soleil ?",
        category: "nature",
        keywords: [
            "soleil",
            "chaud",
            "rayon",
            "bruler",
            "ete"
        ],
        answers: {
            5: "Le soleil est une énorme boule de feu. Ses rayons voyagent jusqu’à nous et nous chauffent.",
            6: "La lumière du soleil transporte de l’énergie. Quand elle touche ta peau, cette énergie se transforme en chaleur.",
            7: "Le Soleil envoie des rayonnements (infrarouges) qui traversent l’espace. Quand ils frappent la Terre ou notre corps, ça chauffe.",
            8: "Le rayonnement solaire (notamment les infrarouges) transmet de l’énergie thermique qui est absorbée par les corps, augmentant leur température."
        },
        activity: {
            type: "experience",
            prompt: "Mets ta main au soleil puis à l’ombre. Tu sens la différence de chaleur tout de suite !"
        }
    },
    {
        id: "q192",
        question: "Pourquoi les oignons font pleurer ?",
        category: "divers",
        keywords: [
            "oignon",
            "pleurer",
            "yeux",
            "pic",
            "cuisine"
        ],
        answers: {
            5: "L’oignon a un gaz piquant caché dedans. Quand on le coupe, le gaz sort et pique les yeux.",
            6: "Quand tu coupes un oignon, il libère un petit gaz invisible qui attaque les yeux. Tes yeux font des larmes pour se laver.",
            7: "C’est une défense de la plante. Le gaz libéré se transforme en un acide léger au contact de l’eau des yeux, ce qui irrite et fait pleurer.",
            8: "La coupe de l’oignon libère une molécule volatile (oxyde de propanethial) qui, au contact du liquide lacrymal, se transforme en acide sulfurique irritant."
        },
        activity: {
            type: "experience",
            prompt: "Demande à un adulte de couper un oignon. Reste un peu loin. Est-ce que tes yeux picotent un peu ?"
        }
    },
    {
        id: "q193",
        question: "Pourquoi on a des boutons ?",
        category: "corps",
        keywords: [
            "bouton",
            "peau",
            "sale",
            "moustique",
            "maladie"
        ],
        answers: {
            5: "Ça peut être une piqûre de moustique ou un petit trou de la peau qui s’est bouché.",
            6: "Parfois la peau est irritée ou un peu sale, alors elle fait un petit bouton rouge. C’est pour guérir.",
            7: "Les boutons d’acné arrivent souvent quand on grandit. C’est la peau qui change et qui produit trop de gras (sébum).",
            8: "Les boutons sont souvent une réaction inflammatoire (suite à une bactérie ou un pore bouché par le sébum) ou allergique (piqûres)."
        },
        activity: {
            type: "discussion",
            prompt: "Si tu as un bouton de moustique, ne gratte pas ! Mets un peu de crème apaisante."
        }
    },
    {
        id: "q194",
        question: "Pourquoi les girafes ont la langue bleue ?",
        category: "animaux",
        keywords: [
            "girafe",
            "langue",
            "bleue",
            "soleil",
            "manger"
        ],
        answers: {
            5: "C’est pour ne pas avoir de coup de soleil sur la langue quand elles mangent toute la journée !",
            6: "Leur langue sort tout le temps pour attraper les feuilles. La couleur foncée (bleu-noir) la protège des brûlures du soleil.",
            7: "C’est une protection solaire naturelle. La mélanine (le pigment foncé) empêche les UV de brûler leur langue très longue.",
            8: "La forte pigmentation (couleur sombre) de la langue de la girafe la protège des rayonnements ultraviolets intenses lors de son alimentation."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine une tête de girafe qui tire la langue, et colorie la langue en bleu foncé ou violet."
        }
    },
    {
        id: "q197",
        question: "Pourquoi on a des empreintes de pieds ?",
        category: "divers",
        keywords: [
            "pieds",
            "trace",
            "sable",
            "neige",
            "marcher"
        ],
        answers: {
            5: "Parce que tu es lourd ! Ton poids appuie sur le sol mou (sable ou neige) et laisse une marque.",
            6: "Quand tu marches sur quelque chose de mou, ton pied écrase la matière. Ça fait comme un moule de ta chaussure.",
            7: "C’est l’effet de la pression. Ton corps pèse sur la surface. Si la surface est molle, elle se déforme sous ton poids.",
            8: "L’empreinte est une déformation plastique du sol causée par la pression exercée par le poids du corps lors de la marche."
        },
        activity: {
            type: "experience",
            prompt: "Marche dans le sable ou la boue (avec des bottes !). Regarde derrière toi : tu as laissé une piste."
        }
    },
    {
        id: "q199",
        question: "Pourquoi on a des jours et des nuits ?",
        category: "univers",
        keywords: [
            "jour",
            "nuit",
            "terre",
            "soleil",
            "tourne"
        ],
        answers: {
            5: "La Terre tourne comme une toupie devant le Soleil. Quand tu es face au Soleil, c’est le jour. Quand tu es caché, c’est la nuit.",
            6: "La Terre tourne sur elle-même. Pendant quelques heures, notre pays est au soleil (jour), puis il tourne vers le noir (nuit).",
            7: "C’est dû à la rotation de la Terre. Elle met 24 heures pour faire un tour complet, exposant tour à tour ses faces au Soleil.",
            8: "L’alternance jour/nuit est causée par la rotation de la Terre sur son axe. Une moitié de la planète est éclairée pendant que l’autre est dans l’ombre."
        },
        activity: {
            type: "experience",
            prompt: "Prends une orange (Terre) et une lampe (Soleil). Fais tourner l’orange : un côté est éclairé, l’autre est sombre."
        }
    },

    {
        id: "q202",
        question: "Pourquoi on rougit quand on a honte ?",
        category: "corps",
        keywords: [
            "rougir",
            "honte",
            "timide",
            "sang",
            "joues"
        ],
        answers: {
            5: "Quand tu es gêné, ton cœur bat plus fort. Il envoie du sang dans tes joues et hop, elles deviennent rouges !",
            6: "L’émotion fait battre ton cœur plus vite. Le sang monte à ton visage et ça chauffe un peu.",
            7: "C’est une réaction du système nerveux. L’émotion dilate les petits vaisseaux sanguins du visage et le sang afflue.",
            8: "Le rougissement est une réponse physiologique involontaire au stress social ou à la gêne, provoqué par l’adrénaline."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un bonhomme tout rouge qui a fait une bêtise."
        }
    },
    {
        id: "q203",
        question: "Pourquoi il y a des embouteillages ?",
        category: "societe",
        keywords: [
            "voiture",
            "route",
            "bouchon",
            "patience",
            "trop"
        ],
        answers: {
            5: "Parce qu’il y a trop de voitures en même temps sur la route. C’est comme quand tout le monde veut sortir de la classe en même temps !",
            6: "Quand beaucoup de gens vont au travail ou partent en vacances au même moment, ça coince. Les voitures doivent avancer doucement.",
            7: "C’est un problème de circulation. Il y a plus de voitures que de place sur la route, alors ça ralentit ou ça s’arrête.",
            8: "La saturation du trafic routier se produit lorsque la demande (nombre de véhicules) dépasse la capacité de la voie, causant des ralentissements."
        },
        activity: {
            type: "mini-defi",
            prompt: "Fais un embouteillage avec tes petites voitures. Tut tut ! Personne n’avance !"
        }
    },
    {
        id: "q204",
        question: "Pourquoi il faut être poli ?",
        category: "societe",
        keywords: [
            "poli",
            "bonjour",
            "merci",
            "gentil",
            "respect"
        ],
        answers: {
            5: "Dire bonjour et merci, ça rend les gens gentils avec toi. C’est comme un mot magique !",
            6: "La politesse, c’est pour montrer aux autres qu’on les respecte. Ça aide à bien vivre tous ensemble sans se fâcher.",
            7: "C’est un code de la société. Être poli facilite les relations avec les autres et évite les conflits.",
            8: "La politesse est un ensemble de règles sociales (savoir-vivre) qui marquent le respect d’autrui et facilitent la vie en communauté."
        },
        activity: {
            type: "mini-defi",
            prompt: "Pendant 5 minutes, dis ‘Merci’ à chaque fois que quelqu’un te parle ou te donne quelque chose."
        }
    },
    {
        id: "q205",
        question: "Pourquoi les astronautes ont une combinaison ?",
        category: "univers",
        keywords: [
            "espace",
            "combinaison",
            "air",
            "froid",
            "proteger"
        ],
        answers: {
            5: "Pour pouvoir respirer et ne pas avoir froid. Dans l’espace, il n’y a pas d’air, alors ils emportent le leur.",
            6: "C’est comme une petite maison qu’ils portent sur eux. Ça leur donne de l’air et les protège du vide de l’espace.",
            7: "La combinaison leur fournit de l’oxygène, régule la température et les protège des rayonnements du soleil et des petites poussières.",
            8: "Le scaphandre est un système de survie autonome qui maintient la pression, fournit l’oxygène et protège des températures extrêmes et du vide spatial."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine un astronaute avec son gros casque et son sac à dos (c’est là qu’il y a l’air !)."
        }
    },
    {
        id: "q206",
        question: "Pourquoi il y a des lois ?",
        category: "societe",
        keywords: [
            "loi",
            "regle",
            "police",
            "interdit",
            "droit"
        ],
        answers: {
            5: "Pour qu’on ne se bagarre pas. C’est comme la règle du jeu, mais pour la vie de tous les jours.",
            6: "Les lois disent ce qu’on a le droit de faire ou pas. Sans lois, ce serait la pagaille et les plus forts feraient n’importe quoi.",
            7: "La loi sert à protéger les gens et à organiser la société. Elle est la même pour tout le monde.",
            8: "Les lois définissent les droits et devoirs de chacun pour garantir l’ordre, la sécurité et la justice au sein de la société."
        },
        activity: {
            type: "discussion",
            prompt: "Invente une nouvelle loi pour la maison. Par exemple : ‘Interdit de crier avant midi’."
        }
    },
    {
        id: "q207",
        question: "Pourquoi la Terre est bleue ?",
        category: "univers",
        keywords: [
            "terre",
            "bleue",
            "eau",
            "ocean",
            "espace"
        ],
        answers: {
            5: "Parce qu’il y a beaucoup, beaucoup d’eau ! Vu de très loin, les océans font tout bleu.",
            6: "La plus grande partie de la Terre est recouverte par les océans. Depuis l’espace, on ne voit que ça !",
            7: "Les océans recouvrent 70% de la surface. L’eau reflète le bleu du ciel, ce qui donne cette couleur à notre planète.",
            8: "La Terre est surnommée la ‘planète bleue’ car les océans couvrent la majorité de sa surface et diffusent la lumière bleue du spectre solaire."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine la Terre vue de l’espace : un rond bleu avec des taches vertes et marron pour la terre."
        }
    },
    {
        id: "q208",
        question: "Pourquoi le Soleil se couche ?",
        category: "univers",
        keywords: [
            "soleil",
            "coucher",
            "dormir",
            "terre",
            "tourne"
        ],
        answers: {
            5: "Il ne va pas se coucher ! C’est la Terre qui tourne. Quand tu ne le vois plus, c’est qu’il éclaire l’autre côté.",
            6: "Le Soleil ne bouge pas. C’est nous qui tournons le dos au Soleil le soir, alors il disparaît.",
            7: "C’est une illusion. La Terre tourne sur elle-même. Quand notre côté n’est plus face au Soleil, il fait nuit.",
            8: "Le coucher du Soleil est dû à la rotation de la Terre. Lorsque notre position sur le globe bascule dans l’ombre, le Soleil disparaît de l’horizon."
        },
        activity: {
            type: "experience",
            prompt: "Avec l'aide d'un adulte, fais tourner doucement un ballon devant une lampe. Regarde comment l’ombre arrive."
        }
    },
    {
        id: "q209",
        question: "Pourquoi on fait des bisous ?",
        category: "emotions",
        keywords: [
            "bisou",
            "amour",
            "bouche",
            "aimer",
            "bonjour"
        ],
        answers: {
            5: "C’est pour dire ‘Je t’aime’ ou ‘Bonjour’ avec sa bouche. Ça fait du bien aux deux personnes.",
            6: "Le bisou est un geste tendre pour montrer son affection. On en fait à ses parents, ses amis ou sa famille.",
            7: "C’est un signe d’attachement. Sur la joue ou sur la bouche, c’est une façon de dire qu’on tient à quelqu’un.",
            8: "Le baiser est un rituel social et affectif universel (bien que variable selon les cultures) exprimant l’amour, l’amitié ou le respect."
        },
        activity: {
            type: "mini-defi",
            prompt: "Va faire un bisou surprise à tes parents pour leur dire que tu les aimes."
        }
    },
    {
        id: "q210",
        question: "Pourquoi la Lune a des trous ?",
        category: "univers",
        keywords: [
            "lune",
            "trous",
            "cratere",
            "pierre",
            "cailloux"
        ],
        answers: {
            5: "Ce sont des cratères. Des gros cailloux de l’espace sont tombés dessus il y a très longtemps et ont fait des trous.",
            6: "La Lune s’est fait bombarder par des météorites (des pierres qui volent). Comme il n’y a pas de vent pour effacer, les trous restent.",
            7: "Ce sont des impacts de météorites. Sur Terre, la pluie et le vent effacent les traces, mais sur la Lune, ça reste pour toujours.",
            8: "Les cratères lunaires sont les cicatrices d’impacts de météorites et d’astéroïdes survenus sur des milliards d’années."
        },
        activity: {
            type: "experience",
            prompt: "Lâche une bille dans de la farine. Regarde le trou (cratère) qu’elle a fait !"
        }
    },
    {
        id: "q211",
        question: "Pourquoi on est timide ?",
        category: "emotions",
        keywords: [
            "timide",
            "osé",
            "parler",
            "rougir",
            "courage"
        ],
        answers: {
            5: "Ça fait du bien ! C’est doux et ça rassure quand on est un peu triste ou fatigué.",
            6: "Un câlin nous remplit de bonheur. On se sent protégé et aimé, et tout le corps se détend.",
            7: "La timidité, c’est la peur du jugement des autres. On a peur de dire une bêtise. Mais ça se soigne en essayant !",
            8: "La timidité est un sentiment d’insécurité ou de gêne dans les situations sociales, lié à la peur d’être mal jugé par autrui."
        },
        activity: {
            type: "discussion",
            prompt: "Est-ce que ça t’arrive d’être timide ? Quand ? À la nouvelle école ?"
        }
    },
    {
        id: "q212",
        question: "Pourquoi on fête les anniversaires ?",
        category: "societe",
        keywords: [
            "anniversaire",
            "fete",
            "gateau",
            "grandir",
            "an"
        ],
        answers: {
            5: "Pour faire la fête le jour où tu es né ! Ça montre que tu as grandi d’un an de plus.",
            6: "C’est un jour spécial pour te célébrer. On marque le temps qui passe avec un gâteau et des bougies.",
            7: "C’est une tradition pour célébrer le jour de la naissance. Ça permet de se réunir en famille et entre amis.",
            8: "L’anniversaire est un rituel social marquant chaque année écoulée depuis la naissance, symbolisant la croissance et l’existence de la personne."
        },
        activity: {
            type: "dessin",
            prompt: "Dessine ton gâteau d’anniversaire de rêve, avec autant d’étages que tu veux !"
        }
    },
    {
        id: "q213",
        question: "Pourquoi on est fier ?",
        category: "emotions",
        keywords: [
            "fier",
            "reussir",
            "fort",
            "content",
            "bravo"
        ],
        answers: {
            5: "C’est quand tu as réussi quelque chose de difficile. Tu te sens grand et fort à l’intérieur !",
            6: "Quand tu fais un effort et que ça marche, tu es content de toi. C’est ça la fierté.",
            7: "C’est le sentiment positif d’avoir accompli quelque chose. Ça donne confiance en soi.",
            8: "La fierté est une émotion positive liée à l’estime de soi, ressentie après une réussite personnelle ou une action valorisante."
        },
        activity: {
            type: "discussion",
            prompt: "Raconte quelque chose que tu as réussi tout seul (faire tes lacets, du vélo...)."
        }
    },
    {
        id: "q214",
        question: "Pourquoi faut-il dormir ?",
        category: "corps",
        keywords: [
            "dormir",
            "fatigue",
            "grandir",
            "reparer",
            "cerveau"
        ],
        answers: {
            5: "Pour grandir et reprendre des forces ! C’est la nuit que tu grandis le plus.",
            6: "Ton corps profite du sommeil pour grandir et réparer tout ce qui est fatigué. Et ton cerveau range tes souvenirs.",
            7: "Le sommeil est vital. Il permet au corps de récupérer de l’énergie et au cerveau de mémoriser les leçons de la journée.",
            8: "Le sommeil est essentiel pour la récupération physique, la croissance (hormone de croissance) et la consolidation de la mémoire."
        },
        activity: {
            type: "discussion",
            prompt: "À quelle heure tu te couches ? Est-ce que tu fais de beaux rêves ?"
        }
    },
    {
        id: "q215",
        question: "Pourquoi le soleil est jaune ?",
        category: "nature",
        keywords: [
            "soleil",
            "jaune",
            "couleur",
            "lumiere",
            "atmosphere"
        ],
        answers: {
            5: "Le Soleil est comme une énorme boule de feu. Sa lumière traverse le ciel et nos yeux la voient jaune.",
            6: "La lumière du Soleil est blanche, mais quand elle traverse l'air, elle change un peu et nous paraît jaune.",
            7: "La lumière du Soleil contient toutes les couleurs. En traversant l'atmosphère, le bleu s'éparpille (c'est le ciel), et il reste surtout du jaune-orange qui arrive à nos yeux.",
            8: "C'est l'atmosphère de la Terre qui filtre la lumière blanche du Soleil. Elle disperse le bleu (ce qui colore le ciel) et laisse passer le jaune et le rouge, d'où la couleur du soleil."
        },
        activity: {
            type: "observation",
            prompt: "Ne regarde jamais le soleil directement, ça brûle les yeux ! Regarde plutôt la couleur de la lumière sur un mur blanc le matin et le soir."
        }
    },
    {
        id: "q216",
        question: "Pourquoi le cœur bat ?",
        category: "corps",
        keywords: [
            "cœur",
            "bat",
            "sang",
            "boum",
            "vie"
        ],
        answers: {
            5: "Ton cœur est comme une pompe. Il fait 'boum-boum' pour envoyer ton sang partout dans ton corps.",
            6: "Il bat pour pousser le sang jusqu'au bout de tes pieds et de tes doigts. C'est le moteur de ton corps.",
            7: "Le cœur est un muscle qui se contracte sans arrêt. En battant, il fait circuler le sang qui apporte de l'oxygène à tout ton corps.",
            8: "Le cœur agit comme une pompe vitale. Ses battements réguliers propulsent le sang oxygéné vers les organes et les muscles pour qu'ils fonctionnent."
        },
        activity: {
            type: "experience",
            prompt: "Saute sur place pendant 1 minute. Mets ta main sur ta poitrine : sens-tu que ton cœur bat plus vite ?"
        }
    }
];