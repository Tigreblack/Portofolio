/* ════════════════════════════════════════════════════════
   ANALYSES DE LEVEL DESIGN — données
   Une entrée = une fiche (analyse.html?id=<clé>).
   Une section sans texte n'est pas affichée : on peut la remplir plus tard.
   Images : captures et concept arts officiels SEGA / Sonic Team (via Sonic Wiki Zone).
   ════════════════════════════════════════════════════════ */
const WIKI = p => `https://static.wikia.nocookie.net/sonic/images/${p}/revision/latest`;
const BF   = p => `https://static.wikia.nocookie.net/battlefield/images/${p}/revision/latest`;
const IRIS = p => `https://static.wikia.nocookie.net/theirisnetwork/images/${p}/revision/latest`;
// image extraite automatiquement par YouTube d'une vidéo de gameplay (n = 1, 2 ou 3 : début, milieu, fin) — 1280x720
const YT = (id, n) => `https://i.ytimg.com/vi/${id}/maxres${n}.jpg`;
const STEAM = p => `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${p}`;

const ANALYSES = {
    'planet-wisp': {
        theme:   'planete',                      // jungle + rouge industriel (voir analyse.css)
        level:   'Planet Wisp',
        game:    'Sonic Colors',
        gameKey: 'Sonic Colors (Wii)',          // titre exact dans la bibliothèque → bouton sur la fiche du jeu
        year:    '2010',
        platform:'Wii',
        hook:    "Pourquoi Planet Wisp reste un chef-d'œuvre",
        cover:   WIKI('c/cb/Planet_Wisp_-_Opening.png'),
        verdict: "Mon coup de cœur de Sonic Colors, devant Aquarium Park : un niveau qui raconte une histoire sans un mot, équilibre la 3D et la 2D et ne laisse jamais le joueur attendre.",
        facts: [
            ['Jeu',             'Sonic Colors (Wii)'],
            ['Année',           '2010'],
            ['Découpage',       '6 actes — les actes 1 et 4 formaient un seul niveau'],
            ['Mécaniques clés', 'Wisps Spike et Rocket'],
            ['Caméra',          'Équilibre 3D / 2D'],
            ['Mon classement',  'N°1 du jeu, devant Aquarium Park'],
        ],
        sections: [
            {
                title: 'Un seul niveau, découpé en actes',
                text: [
                    "À la base, Planet Wisp est un seul grand niveau qui a été coupé en plusieurs actes. Les actes 1 et 4 ne font qu'un : à la fin de l'acte 1, on aperçoit même le début de l'acte 4. Seuls les actes 5 et 6 sont pensés à part.",
                    "Fun fact : c'est le cas de beaucoup de niveaux de Colors. Là où les épisodes principaux de Sonic proposent un grand niveau d'un seul tenant, Colors a découpé les siens en plusieurs actes.",
                ],
                images: [
                    { src: WIKI('6/61/Wii_pla_act4_16.jpg'), caption: "Acte 4 — la suite directe de l'acte 1, au pied des usines." },
                ],
            },
            {
                title: "L'équilibre entre 3D et 2D",
                text: [
                    "Planet Wisp équilibre très bien les passages en 3D et en 2D. Ça évite l'écueil de certains niveaux de Colors, trop centrés sur la 2D : ici, on alterne entre la vitesse en vue de derrière et les phases de plateforme en vue de côté, et aucune des deux ne prend le dessus.",
                ],
                images: [
                    { src: WIKI('5/5b/Wii_pla_act1_05.jpg'),   caption: 'Acte 1 — une section en 3D, dans l’herbe.' },
                    { src: WIKI('4/40/Wii_pla_act_00.jpg'),     caption: 'Une section en 2D, au cœur des structures d’Eggman.' },
                ],
            },
            {
                title: "Raconter l'industrialisation par le décor",
                text: [
                    "La direction artistique est folle, et chaque détail raconte comment une planète a été industrialisée. Les panneaux d'Eggman, par exemple, ne sont pas là pour décorer : ils marquent son emprise sur la planète.",
                    "Le parcours lui-même raconte l'histoire. On démarre dans l'herbe à l'acte 1, puis on finit par infiltrer l'usine. Le joueur vit l'invasion de la planète en avançant, sans qu'on ait besoin de la lui expliquer.",
                ],
                images: [
                    { src: WIKI('c/cb/Planet_Wisp_-_Opening.png'),        caption: 'Le point de départ : une planète vivante, peuplée de Wisps.' },
                    { src: WIKI('b/bc/Planet_Wisp_Act_4_Screenshot_1.png'), caption: "Plus loin : l'intérieur de l'usine." },
                    { src: WIKI('9/9e/PlanetWispConcept5.png'),           caption: "Concept art officiel — les panneaux d'Eggman.", concept: true },
                ],
            },
            {
                title: "Un environnement pensé jusqu'à la fleur",
                text: [
                    "Chaque petite fleur, chaque élément du décor a été pensé rigoureusement pour rendre l'environnement vivant et fun à traverser. Les concept arts montrent ce travail : la flore de la planète a été dessinée et déclinée avant même de construire le niveau.",
                ],
                images: [
                    { src: WIKI('8/8d/PlanetWispConcept3.png'), caption: 'Concept art officiel — la flore de Planet Wisp.', concept: true },
                    { src: WIKI('4/40/PlanetWispConcept4.png'), caption: 'Concept art officiel — plantes et couleurs.',      concept: true },
                ],
            },
            {
                title: "Le rouge comme fil conducteur",
                text: [
                    "Le rouge sert de guidage pur au joueur. Les structures rouges d'Eggman tracent le chemin et aident à se repérer dans le niveau, accompagnées parfois du jaune industriel des zones de danger et de signalisation.",
                ],
                images: [
                    { src: WIKI('4/40/Wii_pla_act_00.jpg'),   caption: 'Les structures rouges dessinent le parcours.' },
                    { src: WIKI('6/61/Wii_pla_act4_16.jpg'),  caption: 'Le jaune industriel en renfort, au sol.' },
                ],
            },
            {
                title: 'Spike et Rocket, au service du rythme',
                text: [
                    "Les Wisps Spike et Rocket sont très utilisés dans ce niveau. Et le level design reste rapide : il évite de faire attendre le joueur sur des plateformes. On enchaîne, on ne patiente jamais.",
                ],
                images: [
                    { src: WIKI('8/87/Planet_Wisp%2C_Sonic_Colors.jpg'), caption: 'Le Wisp Rocket propulse Sonic vers le haut, sans temps mort.' },
                ],
            },
            {
                title: 'Ce que je changerais',
                text: [],   // à écrire
            },
            {
                title: "Ce que j'en retiens pour mes jeux",
                text: [],   // à écrire
            },
        ],
        credits: 'Images : SEGA / Sonic Team — captures et concept arts via Sonic Wiki Zone.',
    },

    'city-escape': {
        theme:   'ville',                        // ciel de San Francisco + jaune de la route
        level:   'City Escape',
        game:    'Sonic Adventure 2',
        gameKey: 'Sonic Adventure 2',
        year:    '2001',
        platform:'Dreamcast',
        hook:    'Le niveau qui apprend ses mécaniques au joueur… et le récompense de les maîtriser',
        cover:   WIKI('f/f3/CEDC8.PNG'),
        verdict: "Un niveau simple, mais un classique : l'un des meilleurs exemples de tutoriel qui fonctionne, sans jamais en avoir l'air.",
        facts: [
            ['Jeu',             'Sonic Adventure 2'],
            ['Année',           '2001'],
            ['Inspiration',     'San Francisco'],
            ['Mécaniques clés', 'Skateboard, tricks, rails'],
            ['Rôle',            'Tutoriel déguisé'],
            ['À comparer avec', 'Apotos (Sonic Unleashed)'],
        ],
        sections: [
            {
                title: 'Une ville pensée comme San Francisco',
                text: [
                    "City Escape est pensé directement comme San Francisco. La Sonic Team est d'ailleurs partie en voyage là-bas pour prendre des notes et étudier tout ce qui fait San Francisco.",
                    "Ça se voit dans chaque rue : les pentes raides, les rails du tramway, les maisons alignées, la baie en arrière-plan.",
                ],
                images: [
                    { src: WIKI('e/e6/CEDC3.PNG'),  caption: 'Les rues en pente et la baie à l’horizon.' },
                    { src: WIKI('f/f9/CEDC19.PNG'), caption: 'Les rails du tramway, signature de San Francisco.' },
                ],
            },
            {
                title: 'Apprendre sans niveau tutoriel',
                text: [
                    "Le level design est conçu pour laisser le joueur apprendre, sans forcément le mettre dans un niveau tuto. Dès le départ, on descend la route en skateboard : on apprend à le contrôler et à faire des tricks en jouant, pas en lisant des consignes.",
                ],
                images: [
                    { src: WIKI('6/6c/CEDC10.PNG'), caption: 'La descente en skateboard : on apprend en jouant.' },
                    { src: WIKI('6/61/CEDC2.PNG'),  caption: 'La route sert de terrain d’apprentissage, au milieu du trafic.' },
                ],
            },
            {
                title: "Récompenser la maîtrise, punir l'erreur",
                text: [
                    "City Escape récompense le joueur qui apprend à faire du skateboard et des tricks. À l'inverse, si tu te loupes, tu es puni : tu perds du temps, et donc tu n'as pas le rang A.",
                    "Le niveau ne bloque jamais le débutant, mais il fait clairement sentir la différence entre jouer et bien jouer.",
                ],
                images: [
                    { src: WIKI('1/18/CEDC29.PNG'), caption: 'Un trick réussi : le jeu le salue immédiatement.' },
                ],
            },
            {
                title: 'Des rails et des décisions rapides',
                text: [
                    "Le niveau repose entièrement sur les rails et sur la prise de décision rapide. Le joueur doit choisir vite son chemin et réagir dans l'instant.",
                ],
                images: [
                    { src: WIKI('5/58/CEDC27.PNG'), caption: 'Les rampes d’escalier deviennent des rails.' },
                    { src: WIKI('b/b8/CEDC44.PNG'), caption: 'Le grind, au cœur du parcours.' },
                ],
            },
            {
                title: 'Une musique qui est la cool attitude de Sonic',
                text: [
                    "La musique est magistrale et fait penser directement à la cool attitude de Sonic. Elle donne le ton du niveau, et de tout le jeu, dès les premières secondes.",
                    "Fun fact : les Soap Shoes de Sonic sont une décision de dernière minute, prise par SEGA et la marque Soap.",
                ],
            },
            {
                title: 'Un tutoriel qui fonctionne, comme Apotos',
                text: [
                    "City Escape est un bon exemple de tutoriel qui fonctionne, au même niveau qu'Apotos dans Sonic Unleashed : un niveau qui permet aux joueurs vétérans comme aux débutants de kiffer.",
                ],
            },
            {
                title: 'Ce que je changerais',
                text: [],   // à écrire
            },
            {
                title: "Ce que j'en retiens pour mes jeux",
                text: [],   // à écrire
            },
        ],
        credits: 'Images : SEGA / Sonic Team — captures via Sonic Wiki Zone.',
    },

    'strike-at-karkand': {
        theme:   'desert',                       // sable, poussière, kaki
        level:   'Strike at Karkand',
        game:    'Battlefield 2',
        gameKey: 'Battlefield 2',
        year:    '2005',
        platform:'PC',
        hook:    'Toute la violence de la guerre urbaine, dans une map simple',
        cover:   BF('b/bf/BF2_Strike_at_Karkand.png'),
        verdict: "Pas forcément la meilleure map de Battlefield, mais l'une des plus nostalgiques et des plus aimées de la communauté : elle résume à elle seule l'esprit de Battlefield 2.",
        facts: [
            ['Jeu',             'Battlefield 2'],
            ['Année',           '2005'],
            ['Studio',          'DICE / EA'],
            ['Cadre',           'Une ville déserte en pleine guerre'],
            ['Taille',          'Variable : 16, 32 ou 64 joueurs'],
            ['Petit frère',     'Wake Island'],
        ],
        sections: [
            {
                title: 'Retranscrire la violence de la guerre',
                text: [
                    "Vous êtes-vous déjà demandé à quoi ressemblerait un niveau qui retranscrit toute la violence des guerres modernes ? Strike at Karkand, c'est exactement ça.",
                    "Un classique, mais un niveau simple, qui donne la sensation d'être au milieu d'une ville déserte.",
                ],
                images: [
                    { src: BF('3/3d/BF2.Strike_at_Karkand_16_Hotel_1.png'),  caption: 'Rues vides et façades éventrées : la ville a été abandonnée.' },
                    { src: BF('7/7d/BF2.Strike_at_Karkand_32_Motel_2.png'),  caption: 'La fumée des combats au-dessus des toits.' },
                ],
            },
            {
                title: 'Des espaces pensés pour chaque façon de jouer',
                text: [
                    "Des spots de tireur d'élite, une avenue ouverte pour la guerre, les tanks et les fights, des points stratégiques à tenir… et la sensation permanente d'être dans un champ de mines.",
                    "Chaque type de joueur trouve sa place : le sniper en hauteur, le tankiste sur l'avenue, le fantassin dans les ruelles.",
                ],
                images: [
                    { src: BF('d/da/BF2.Strike_at_Karkand_16_Hotel_4.png'),  caption: 'Les immeubles offrent des postes de tir en hauteur.' },
                    { src: BF('9/94/BF2.Strike_at_Karkand_16_Market_2.png'), caption: 'Les grandes artères, terrain des tanks.' },
                    { src: BF('0/00/BF2.Strike_at_Karkand_16_Square_1.png'), caption: 'Une place ouverte : un point stratégique à découvert.' },
                ],
            },
            {
                title: "Une map qui s'adapte au nombre de joueurs",
                text: [
                    "La map s'adapte au nombre de joueurs : plus il y en a, plus elle est grande. C'est le cas sur toutes les maps de Battlefield 2.",
                    "Résultat : la partie reste rythmée, qu'on soit 16 ou 64. Jamais de map vide, jamais de map étouffante.",
                ],
                images: [
                    { src: BF('3/30/BF2_Strike_at_Karkand_16.png'), caption: '16 joueurs : une zone de jeu resserrée.',   map: true },
                    { src: BF('2/28/BF2_Strike_at_Karkand_32.png'), caption: '32 joueurs : la ville s’ouvre.',          map: true },
                    { src: BF('2/2b/BF2_Strike_at_Karkand_64.png'), caption: '64 joueurs : toute la ville est en jeu.',      map: true },
                ],
            },
            {
                title: "L'esprit de Battlefield 2 sur une seule map",
                text: [
                    "Strike at Karkand transcrit l'esprit de Battlefield 2 sur sa map. Tout est pensé, et chaque détail frappe l'œil.",
                    "Ce n'est pas forcément le meilleur niveau, mais cette perle d'EA reste l'une des maps les plus nostalgiques et les plus aimées de la communauté Battlefield.",
                    "Sans parler de son petit frère, Wake Island, map très connue de la série, reprise dans plusieurs Battlefield.",
                ],
            },
            {
                title: 'Ce que je changerais',
                text: [],   // à écrire
            },
            {
                title: "Ce que j'en retiens pour mes jeux",
                text: [],   // à écrire
            },
        ],
        credits: 'Images : DICE / Electronic Arts — captures et cartes via Battlefield Wiki.',
    },

    'la-fabrique': {
        theme:   'noir',                         // page plus sombre, accent vert (voir analyse.css)
        level:   'La Fabrique',
        game:    'Beyond Good & Evil',
        gameKey: 'Beyond Good and Evil',
        year:    '2003',
        platform:'PS2 · GameCube · Xbox · PC',
        hook:    "Et si on infligeait la terreur au joueur pour lui donner envie de fuir les lieux ?",
        cover:   IRIS('0/08/Nutripils_Factory_exterior.jpg'),
        verdict: "Le niveau le plus simple du jeu, et pourtant l'un des plus pesants : il apprend l'infiltration au joueur en le plongeant, seul, dans la peur.",
        facts: [
            ['Jeu',             'Beyond Good & Evil'],
            ['Année',           '2003'],
            ['Studio',          'Ubisoft Montpellier'],
            ['Ambiance',        'Oppressante, horrifique'],
            ['Mécanique clé',   'Infiltration (sneak)'],
            ['Ennemis',         'Les sections Alpha'],
        ],
        sections: [
            {
                title: "De loin, un bâtiment banal",
                text: [
                    "De loin, la Fabrique paraît banale, inoffensive. Mais l'histoire nous a déjà prévenus : un rapport de mission nous a teasé l'image du dévoreur d'esprit, le « Mangeur d'esprit ».",
                    "Résultat : avant même d'entrer, le joueur est déjà sur ses gardes. Il a peur de ce qu'il va trouver.",
                ],
                images: [
                    { src: IRIS('0/08/Nutripils_Factory_exterior.jpg'), caption: 'La Fabrique vue de l’extérieur : rien d’alarmant en apparence.' },
                    { src: './an_bge_rapport.png', caption: 'Le rapport de mission qui teasait le « Mangeur d’esprit » avant d’entrer.', contain: true },
                    { src: './analyses/la-fabrique/steam_2556990_ss_0155b257c6feb12bc1c23aac9535f18a906c692f.1920x1080.jpg', caption: 'L’approche de nuit, en hovercraft : la tour se dresse, silencieuse.' },
                ],
            },
            {
                title: 'Une direction artistique qui te dit de fuir',
                text: [
                    "Une fois à l'intérieur, l'ambiance est lourde. La musique d'ambiance intensifie dix fois ce qui se passe là-dedans, et la direction artistique te dit de fuir l'endroit.",
                    "Les marques de griffes vertes, les gouttes d'eau, les monstres… bref, ce n'est pas très accueillant. Mais ça te prépare pour la suite de Beyond Good & Evil.",
                ],
                images: [
                    { src: './an_bge_griffes.webp', caption: 'Les griffures vertes sur les murs : quelque chose rôde ici.' },
                    { src: IRIS('1/1e/Nutripils_factory_cow.jpg'), caption: 'L’intérieur de la Fabrique : froid, sombre, inquiétant.' },
                    { src: './analyses/la-fabrique/steam_2556990_ss_715c179932c5785df1ee8d755be9b9b0d0acbab4.1920x1080.jpg', caption: 'Jade et Peyj s’enfoncent dans la pénombre verte.' },
                ],
            },
            {
                title: 'Seul pour la première fois',
                text: [
                    "Le kidnapping de Peyj ne facilite pas les choses. Pour la première fois, le joueur se retrouve seul, dans un décor dont il ne peut pas sortir, face aux sections Alpha.",
                    "Il n'a pas le choix : il doit finir ce niveau avant de sortir, dans l'espoir de retrouver Peyj. Et les sections Alpha sont conçues pour inspirer la peur et l'agressivité, surtout dans ce type d'atmosphère.",
                ],
                images: [
                    { src: './analyses/la-fabrique/steam_2556990_ss_d4f804b13f2564c6b7d57e93d44e03b0fa1d6eef.1920x1080.jpg', caption: 'Les sections Alpha : massives, armées, conçues pour intimider.' },
                    { src: './analyses/la-fabrique/steam_2556990_ss_426c4435d321226b68ab6f02c059c0c97959b293.1920x1080.jpg', caption: 'Lasers et patrouilles : chaque erreur se paie.' },
                ],
            },
            {
                title: "Apprendre l'infiltration dans la tension",
                text: [
                    "Et pourtant, c'est le niveau le plus simple du jeu. Il apprend au joueur le système d'infiltration, et comment avancer sous tension.",
                    "C'est ce que l'Île Noire ne faisait pas : le danger y était présent, mais c'était surtout du combat, pas de l'infiltration intensive. Essayez d'affronter trois sections Alpha à la fois, et vous verrez : c'est game over.",
                    "Le joueur est récompensé pour sa discrétion et sa prise de décision rapide.",
                ],
                images: [
                    { src: './analyses/la-fabrique/steam_15130_0000004059.1920x1080.jpg', caption: 'Se cacher, observer, attendre le bon moment : l’infiltration face aux sections Alpha.' },
                    { src: './analyses/la-fabrique/steam_15130_0000004064.1920x1080.jpg', caption: 'Une section Alpha au combat : mieux vaut éviter l’affrontement direct.' },
                ],
            },
            {
                title: 'Un niveau clé pour le storytelling',
                text: [
                    "Sans parler du fait que la Fabrique est un niveau important pour le storytelling du jeu. Je vous conseille réellement de jouer à Beyond Good & Evil.",
                    "Fun fact : la Fabrique devait avoir une partie supplémentaire pour y entrer et en sortir en hovercraft, « le tuyau de la fabrique ». Elle a été coupée pendant la phase alpha du développement.",
                    "Ces découvertes, on les doit à BGE Myth : une légende de la communauté, le fan le plus passionné qui soit, et une véritable encyclopédie du jeu. Mon petit site, BGEWIK, n'est qu'un humble hommage à son travail, réalisé pour un projet de BTS SIO.",
                ],
                video: { youtube: 'eH8rVEVZxJk', caption: 'Secret Level — Le tuyau de la fabrique, par BGE Myth.' },
                images: [
                    { src: './analyses/la-fabrique/secret_level_-_le_tuyau_de_la_fabrique_26_evil29-7.webp', caption: 'Le tuyau de la fabrique, la section coupée — image tirée de mon article sur BGEWIK.', small: true },
                ],
            },
            {
                title: 'Ce que je changerais',
                text: [],   // à écrire
            },
            {
                title: "Ce que j'en retiens pour mes jeux",
                text: [],   // à écrire
            },
        ],
        links: [
            { label: 'BGE Myth', url: 'https://www.bgemyth.net/', featured: true,
              note: "La référence absolue sur Beyond Good & Evil. Une légende de la communauté et une véritable encyclopédie du jeu : secrets, contenus coupés, histoire du développement… tout est sur son site et sa chaîne YouTube." },
            { label: 'BGEWIK', url: 'https://bgewik.wordpress.com/', note: 'mon petit site hommage, réalisé en son honneur pour un projet de BTS SIO' },
        ],
        credits: 'Images : Ubisoft — captures via IRIS Network (Beyond Good & Evil Wiki), Steam, Push Square et BGEWIK.',
    },

    'sonic-unleashed': {
        theme:   'monde',                        // bleu ciel et bleu nuit, comme l'interface du jeu (voir analyse.css)
        level:   'Les niveaux d’Unleashed',
        cta:     'Lire mon analyse des niveaux d’Unleashed',   // texte du bouton dans la bibliothèque
        game:    'Sonic Unleashed',
        gameKey: 'Sonic Unleashed',
        year:    '2008',
        platform:'Xbox 360 · PS3',
        hook:    'Plus de 1 000 runs, et toujours la même claque. Une expérience, une prouesse de la série Sonic.',
        cover:   './analyses/sonic-unleashed/ap_rings.jpg',   // image de partage / carte du portfolio
        covers:  ['./analyses/sonic-unleashed/wi2_2.jpg', './analyses/sonic-unleashed/sh_town.jpg', './analyses/sonic-unleashed/jj_1.jpg', './analyses/sonic-unleashed/wi2_1.jpg'],   // header en bandes verticales
        verdict: "Sonic Unleashed n'est pas un simple jeu parmi tant d'autres : c'est une expérience, une prouesse de la série Sonic. Des niveaux qui apprennent, qui poussent et qui récompensent, dans une direction artistique poussée à bout. Une vraie world adventure.",
        facts: [
            ['Jeu',                 'Sonic Unleashed (Xbox 360 / PS3)'],
            ['Année',               '2008'],
            ['Nom japonais',        'Sonic World Adventure'],
            ['Le jour',             'Sonic : vitesse, boost, 3D / 2D'],
            ['La nuit',             'Le Werehog : combat, plateforme, puzzle'],
            ['Mon préféré',         'Arid Sands (jour)'],
            ['Meilleure DA',        'Windmill Isle Act 2 (Apotos)'],
            ['Mes runs',            'Plus de 1 000. Et ce n’est pas fini.'],
        ],
        sections: [
            {
                title: 'Windmill Isle Act 1 : la première claque',
                text: [
                    "Premier niveau. Première seconde. Et déjà, le joueur est lâché dans l'immensité de Sonic Unleashed. Pas de long tutoriel, pas d'écran d'explication : on avance, on boost… et on ressent la vibe.",
                    "Le soleil se couche sur les collines autour d'Apotos, et l'Act 1 a un look totalement différent de l'Act 2. On est encore à l'extérieur de la ville, et c'est là que le jeu apprend à jouer, sans jamais le dire.",
                    "Puis, à force d'avancer, la ville se rapproche. Exactement comme dans Planet Wisp, où plus on avance, plus le décor s'industrialise : le niveau raconte un voyage, et on fonce vers la destination.",
                ],
                images: [
                    { src: './analyses/sonic-unleashed/wi1_2.jpg', caption: 'Windmill Isle Act 1 : Apotos à la tombée du jour.' },
                    { src: './analyses/sonic-unleashed/wi2_1.jpg', caption: 'Ready… et c’est parti pour le tour du monde.' },
                ],
            },
            {
                title: 'Windmill Isle Act 2 : la vitesse, la vraie',
                text: [
                    "L'Act 2, c'est la promesse d'Unleashed tenue dès le début. Un stage super bien fait, pensé pour faire ressentir la vitesse, les sensations, le vent… tout en continuant à apprendre les bases au joueur.",
                    "Et il est généreux : facile, straight forward, il est difficile d'y mourir ou de tomber dans un gouffre. Le jeu laisse goûter à la vitesse avant de demander de la maîtriser.",
                    "Il vaut mieux en profiter. Parce que les stages suivants, eux, ne font pas de cadeau : des passages plus lents, plus d'ennemis, et la moindre erreur se paie.",
                ],
                images: [
                    { src: './analyses/sonic-unleashed/ap_rings.jpg', caption: 'Apotos : les anneaux, la mer et les maisons blanches.' },
                    { src: './analyses/sonic-unleashed/ap_hill.jpg',  caption: 'La colline d’Apotos vue d’en haut : tout le niveau se voit d’un coup d’œil.' },
                    { src: './analyses/sonic-unleashed/wi2_3.jpg',   caption: 'Les moulins d’Apotos, la mer à l’horizon.' },
                ],
            },
            {
                title: 'Un niveau, une leçon',
                text: [
                    "Arrive Rooftop Run, qui apprend la 3D plus que la 2D. Et à partir de là, chaque stage devient plus dur que le précédent.",
                    "Mais le jeu ne jette jamais le joueur dans le vide : chaque niveau apporte une nouvelle arme. Le Lightspeed Dash pour filer le long des anneaux, le Stomp, l'Air Boost… ou parfois rien de nouveau, juste Sonic qui va encore plus vite. On grandit avec le jeu, niveau après niveau.",
                ],
                images: [
                    { src: './analyses/sonic-unleashed/sp_street.jpg', caption: 'Rooftop Run (Spagonia) : une rue en 3D, un Egg Fighter à éviter.' },
                    { src: './analyses/sonic-unleashed/cn_road.jpg',   caption: 'Dragon Road (Chun-nan) : la route qui serpente au-dessus du vide.' },
                ],
            },
            {
                title: "Adabat : l'examen final",
                text: [
                    "Et puis il y a Adabat. Là, le jeu arrête de tenir la main.",
                    "Adabat réunit tout ce que le joueur a appris et le met à rude épreuve, pendant 7 à 8 minutes. Énormément de punitions… mais aussi des chemins différents, des passages rapides, des raccourcis pour ceux qui ont tout compris.",
                    "C'est là que le level design d'Unleashed montre tout son génie : il récompense le joueur pour tout ce qu'on lui a appris, et il punit celui qui se contente de rester appuyé sur boost. On n'avance pas parce qu'on va vite. On avance parce qu'on sait jouer.",
                ],
                images: [
                    { src: './analyses/sonic-unleashed/jj_1.jpg',     caption: 'Adabat : le calme avant la tempête.' },
                    { src: './analyses/sonic-unleashed/ad_ruins.jpg', caption: 'Rail au-dessus des ruines et de la cascade.' },
                    { src: './analyses/sonic-unleashed/jj2_3.jpg',    caption: 'Pièges de feu dans les temples : ici, le boost ne suffit plus.' },
                ],
            },
            {
                title: 'Un vrai tour du monde',
                text: [
                    "Chaque niveau d'Unleashed a ses petits détails, sa façon à lui de guider le joueur. Et chaque environnement s'inspire de vrais endroits du monde : Apotos pour la Grèce, Spagonia pour l'Europe du Sud, Chun-nan pour la Chine, Holoska pour le pôle Nord, Shamar pour le désert…",
                    "La DA est phénoménale. Tout est pensé : le travail de caméra, le placement des lumières, la caméra qui s'étire puis se resserre, le bloom, le placement des ennemis, les objets typiques de chaque pays. Rien n'est là par hasard.",
                    "On vit une vraie world adventure, comme le dit si bien le nom japonais du jeu, Sonic World Adventure. Jusqu'aux cinématiques de l'intro, signées Marza Animation. C'est ça, l'expérience Unleashed.",
                ],
                images: [
                    { src: './analyses/sonic-unleashed/sp_roofs.jpg',   caption: 'Spagonia : les toits de tuiles à perte de vue.' },
                    { src: './analyses/sonic-unleashed/cn_dragon.jpg',  caption: 'Chun-nan : courir sur le corps d’un dragon.' },
                    { src: './analyses/sonic-unleashed/ma_citadel.jpg', caption: 'Mazuri : la citadelle de terre de Savannah Citadel.' },
                    { src: './analyses/sonic-unleashed/ho_ice.jpg',     caption: 'Holoska : Cool Edge, le pôle Nord version Sonic.' },
                    { src: './analyses/sonic-unleashed/sh_town.jpg',    caption: 'Shamar : Arid Sands, palmiers et pierre ocre.' },
                    { src: './analyses/sonic-unleashed/ap_rail.jpg',    caption: 'Apotos : un rail au-dessus des maisons grecques.' },
                ],
            },
            {
                title: 'Quand la nuit tombe',
                text: [
                    "La nuit, tout change. Le rythme ralentit, le Werehog prend le relais, et le jeu devient une affaire de combat. Le level design, lui, passe à la plateforme et aux puzzles.",
                    "Et le jeu prévient : quand une grande place s'ouvre devant le joueur, c'est qu'un combat approche.",
                    "Les villes restent superbes, même dans le noir. La nuit permet à la Sonic Team de glisser encore plus de détails, mais les niveaux de jour n'ont rien à leur envier. C'est un jeu complet, et beau à en tomber.",
                ],
                images: [
                    { src: './analyses/sonic-unleashed/cen_2.jpg',    caption: 'Holoska de nuit : le Werehog en plein combat sur une grande place.' },
                    { src: './analyses/sonic-unleashed/sp_night.jpg', caption: 'Spagonia de nuit : combat dans une cave à tonneaux.' },
                    { src: './analyses/sonic-unleashed/sh_night.jpg', caption: 'Shamar de nuit : torches, portes et puzzles.' },
                ],
            },
            {
                title: 'Mes niveaux préférés',
                text: [
                    "Mon préféré de tous ? Arid Sands, de jour. Sans hésiter. Pour son game feel ultra rapide, et pour ses passages qui récompensent le joueur qui ose.",
                    "Mais s'il fallait n'en garder qu'un pour sa direction artistique, ce serait Windmill Isle Act 2. Apotos. Une DA poussée à bout, des couloirs étroits qui défilent à toute allure, un niveau de détail hors du commun. Et le travail sur la lumière… franchement, c'est dingue.",
                ],
                images: [
                    { src: './analyses/sonic-unleashed/sh_spikes.jpg', caption: 'Arid Sands : un saut au-dessus des pics, l’anneau rouge en ligne de mire.' },
                    { src: './analyses/sonic-unleashed/wi2_2.jpg',     caption: 'Apotos : les maisons blanches et les balcons rouges.' },
                ],
            },
            {
                title: 'Pourquoi j’y rejoue encore',
                text: [
                    "Unleashed n'a que des perles. Des niveaux parmi les plus rejouables et les plus fun de toute la série, parce qu'ils combinent ce qui est le plus dur à combiner : la difficulté et la sensation.",
                    "J'ai rejoué ces niveaux plus de 1 000 fois. Et j'y retourne encore, pour le feel, pour la vitesse, pour ce frisson à chaque run. Même quand on connaît tous les chemins, c'est la vitesse d'exécution qui fait tout. Et il reste toujours un passage à découvrir.",
                    "Parfois, on ne prend pas le chemin le plus rapide. On prend celui qui fait kiffer.",
                    "Sonic Unleashed, ce n'est pas un simple jeu parmi tant d'autres. C'est une expérience. Une prouesse de la série Sonic. C'est ça, Sonic Unleashed.",
                ],
            },
            {
                title: 'Et sur Wii ?',
                text: [
                    "La version Wii fait un autre choix : des niveaux très droits, plus straight forward, moins détaillés. Mais la sensation de paysage, elle, est toujours là.",
                ],
                images: [
                    { src: './analyses/sonic-unleashed/wii_2.jpg', caption: 'Windmill Isle sur Wii : un tracé plus droit, le même horizon.' },
                ],
            },
            {
                title: "Ce que j'en retiens pour mes jeux",
                text: [],   // à écrire
            },
        ],
        links: [
            { label: 'Ajakes — analyses des niveaux de Sonic Unleashed', url: 'https://www.youtube.com/@Ajakes', cta: 'Voir sa chaîne →',
              note: "Un fan de Sonic aussi passionné que moi, qui décortique les niveaux d'Unleashed un par un. J'ai l'habitude de regarder ce type de vidéo, et lui analyse tout. Si vous voulez, allez le voir : voici une de ses vidéos pour vous faire une idée.",
              youtube: 'uUUv2zJ3ZKQ', start: 1866, featured: true },
            { label: 'Mon analyse d’Eggmanland', url: './analyse.html?id=eggmanland', note: 'Le dernier niveau du jeu, à part : le plus dur de la série.' },
        ],
        credits: 'Images : SEGA / Sonic Team — images de vidéos de gameplay YouTube (Xbox 360 / PS3, Unleashed Recompiled sur PC, Wii), dont certaines référencées par Sonic Wiki Zone.',
    },

    'eggmanland': {
        theme:   'neon',                         // néons rouges et roses du parc d'Eggman (voir analyse.css)
        level:   'Eggmanland',
        game:    'Sonic Unleashed',
        gameKey: 'Sonic Unleashed',
        year:    '2008',
        platform:'Xbox 360 · PS3',
        hook:    '« Welcome to Eggmanland, the brainchild of my heart and soul! » Le niveau le plus dur de la série Sonic.',
        cover:   WIKI('0/0a/Gates_of_Eggmanland.png'),
        verdict: "Un niveau d'une difficulté redoutable, mais au level design passionnant : une prouesse de direction artistique qui montre ce que serait le monde si Eggman gagnait… sans oublier que c'est un parc d'attractions.",
        facts: [
            ['Jeu',               'Sonic Unleashed (Xbox 360 / PS3)'],
            ['Année',             '2008'],
            ['Réputation',        'Le niveau le plus dur de la série'],
            ['Durée (vétéran)',   '25 à 30 min'],
            ['Durée (casual)',    '1 h ou plus'],
            ['Durée (speedrun)',  '5 à 10 min'],
            ['Gameplay',          'Sonic 3D / 2D + Werehog'],
            ['Défi ultime',       'Missions du marchand de chili dogs : 75, 65 puis 45 min'],
        ],
        sections: [
            {
                title: 'Un niveau teasé, une entrée qui prévient',
                text: [
                    "« Welcome to Eggmanland, the brainchild of my heart and soul! » Tout est dit dans le titre.",
                    "Ce niveau est teasé plusieurs fois dans le jeu, et la cinématique d'entrée vous prépare réellement à affronter quelque chose de surdimensionné et de difficile.",
                ],
                images: [
                    { src: WIKI('0/0a/Gates_of_Eggmanland.png'), caption: 'Les portes d’Eggmanland : l’entrée annonce la couleur.' },
                ],
            },
            {
                title: 'Le niveau le plus dur de la série',
                text: [
                    "Sonic Unleashed est connu pour être un jeu difficile pour les joueurs casual. Mais là, vous allez galérer, je vous le dis.",
                    "Eggmanland est considéré comme le niveau le plus dur de la série Sonic. On estime 25 à 30 minutes pour un joueur vétéran, et une heure ou plus pour un joueur casual. Et même un speedrunner y passe encore 5 à 10 minutes.",
                    "Accrochez-vous bien, car à la moindre erreur, c'est retour en arrière. Et si vous n'avez plus de vie, c'est retour à la case départ.",
                ],
            },
            {
                title: "Tout Eggman dans un seul niveau",
                text: [
                    "Eggmanland, c'est un concept fou : on prend tout ce qui fait Eggman et on le met dans un seul niveau. Lasers, robots, obstacles, gouffres, rampes, tapis roulants, statues démesurées…",
                    "C'est une prouesse de direction artistique. La Sonic Team est allée à fond dans le concept art et la direction de ce niveau : il représente ce que ça donnerait si Eggman gagnait, sans oublier que c'est, après tout, un parc d'attractions.",
                ],
                images: [
                    { src: WIKI('f/f7/Eggmanland_hub_2.png'), caption: 'Statue démesurée et néons : le monde selon Eggman.' },
                    { src: WIKI('8/8d/Eggmanland_hub_1.png'), caption: 'Une fête foraine à la gloire de son créateur.' },
                    { src: './analyses/eggmanland/yt_jPnTLt0TE7Y_2.jpg', caption: 'Sonic file entre deux statues géantes d’Eggman (version HD).' },
                    { src: './analyses/eggmanland/yt_sM-UzOI4biU_3.jpg', caption: 'Des hélices géantes en guise d’obstacle (version HD).' },
                    { src: './analyses/eggmanland/yt_cET7afZKT-w_2.jpg', caption: 'Même les caisses portent le visage d’Eggman (version HD).' },
                ],
            },
            {
                title: 'Le level design le plus complexe du jeu',
                text: [
                    "Son level design est le plus complexe du jeu. Il mélange les sessions du Werehog et les sessions de Sonic, en 3D comme en 2D, et les deux poussent le jeu à son maximum en termes de difficulté.",
                    "Les sessions de Sonic utilisent toutes les mécaniques que vous avez vues jusqu'ici dans le jeu.",
                    "Les sessions du Werehog sont réputées très longues et très lentes. Mais ça fait partie du concept du jeu, et elles sont souvent plus dénigrées qu'elles ne le méritent.",
                ],
                images: [
                    { src: './analyses/eggmanland/yt_POG8jJndnuA_2.jpg', caption: 'Sonic lancé à pleine vitesse dans un tube (version PS3).' },
                    { src: './analyses/eggmanland/yt_0-9GEx191dk_2.jpg', caption: 'Le Werehog entre les lasers et les robots (version PS3).' },
                    { src: './analyses/eggmanland/yt_sM-UzOI4biU_1.jpg', caption: 'Une arène de combat du Werehog (version HD).' },
                ],
            },
            {
                title: 'Le marchand de chili dogs, le vrai boss final',
                text: [
                    "Un détail qui a traumatisé toute la communauté Sonic : le marchand de chili dogs d'Eggmanland. Une fois le jeu terminé, il propose des missions pour maîtriser Eggmanland… et ce sont des contre-la-montre sur le niveau entier.",
                    "Trois missions, de plus en plus exigeantes : terminer Eggmanland en 75 minutes, puis en 65, puis en 45. Ce sont de loin les missions les plus dures des stands de hot-dogs du jeu, et les réussir toutes débloque le trophée « Hard Boiled ».",
                    "La récompense ? Des chili dogs. Pour avoir survécu à Eggmanland.",
                ],
                images: [
                    { src: WIKI('7/72/Hotdogeggmanlandhub.png'),         caption: 'Le stand de chili dogs, en plein cœur d’Eggmanland.' },
                    { src: WIKI('d/da/Eggmanlandhotdogps3profile.png'), caption: 'Le marchand et ses missions : l’épreuve ultime.' },
                    { src: WIKI('8/89/HardBoiled.png'),                 caption: 'Le trophée « Hard Boiled » : toutes les missions du stand d’Eggmanland.', small: true, contain: true },
                ],
            },
            {
                title: 'La version Wii : la même idée, pour tout le monde',
                text: [
                    "À noter : la version Wii est largement plus facile et beaucoup moins longue. Elle propose des stages séparés pour le Werehog et pour Sonic, et s'adresse à tout le monde tout en gardant la difficulté.",
                ],
                images: [
                    { src: WIKI('5/50/Eggmanland_%28Wii%29_Screenshot_6.png'), caption: 'Un stage de Sonic dans la version Wii.' },
                    { src: WIKI('7/7e/Eggmanland_%28Wii%29_Screenshot_18.png'), caption: 'Un stage du Werehog dans la version Wii.' },
                ],
            },
            {
                title: 'Ce que je changerais',
                text: [
                    "Bien que le niveau soit difficile, son level design reste intéressant. La seule chose que j'améliorerais, en rigolant quand même : penser au joueur casual. SEGA, vous avez traumatisé une génération !",
                ],
            },
            {
                title: "Ce que j'en retiens pour mes jeux",
                text: [],   // à écrire
            },
        ],
        credits: 'Images : SEGA / Sonic Team — captures via Sonic Wiki Zone et images de vidéos de gameplay YouTube (PS3 / Xbox 360).',
    },
};
