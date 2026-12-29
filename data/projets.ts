export interface Projet {
    id: number;
    slug: string;
    titre: string;
    description: string;
    categorie: string;
    longDescription?: string;
    tech: string[];
    image: string;
    gallery?: string[];
    demo?: string | null;
    status?: string;
    github?: string;
    features?: string[];
}

export const projets: Projet[] = [
    {
        id: 14,
        slug: "elise-moreau",
        titre: "Élise Moreau",
        categorie: "Landing page",
        description: "Site romantique et animé pour une photographe de mariages, de naissances et d’événements.",
        longDescription: "Élise Moreau est un projet de démonstration imaginé pour une photographe de mariages, de naissances et d’événements. La page se lit comme un album de souvenirs : une vidéo ouvre le récit, les photos se posent comme des tirages, puis restent suspendues à un fil d’or qui suit le défilement. Un formulaire guide la demande de réservation selon le type de séance.",
        tech: ["JavaScript", "GSAP", "HTML", "CSS"],
        image: "/images/projects/elise-moreau-accueil.jpg",
        gallery: [
            "/images/projects/elise-moreau-accueil.jpg",
            "/images/projects/elise-moreau-seances.jpg",
            "/images/projects/elise-moreau-fil-dore.jpg"
        ],
        demo: "https://elise-moreau.vercel.app/",
        features: [
            "Accueil en vidéo et mots écrits à la main qui se tracent à l’écran",
            "Galerie horizontale suspendue à un fil d’or, avec agrandissement des photos",
            "Formulaire de réservation adapté au mariage, à la naissance ou à l’événement",
            "Mise en page mobile et animations réduites selon les préférences du visiteur"
        ]
    },
    {
        id: 15,
        slug: "alexandra-roche",
        titre: "Alexandra Roche",
        categorie: "Landing page",
        description: "Site immersif pour une cheffe privée et traiteure, où l’assiette se compose au défilement.",
        longDescription: "Alexandra Roche est un projet de démonstration imaginé pour une cheffe privée et traiteure. Dès l’ouverture, ses plats défilent à l’intérieur des lettres de son nom. L’assiette se dresse ensuite ingrédient par ingrédient au défilement, puis la vapeur écrit son prénom. Avant la réservation, une table dressée remplit l’écran et ses chandelles s’allument une à une.",
        tech: ["JavaScript", "GSAP", "HTML", "CSS"],
        image: "/images/projects/alexandra-roche-accueil.jpg",
        gallery: [
            "/images/projects/alexandra-roche-accueil.jpg",
            "/images/projects/alexandra-roche-cheffe.jpg"
        ],
        demo: "https://alex-chef-prive.vercel.app/",
        features: [
            "Écran d’ouverture à la première visite, avec les plats dans les lettres et un décompte",
            "Assiette composée ingrédient par ingrédient au fil du défilement",
            "Carte interactive dont la photo change au survol de chaque plat",
            "Mise en page mobile et animations réduites selon les préférences du visiteur"
        ]
    },
    {
        id: 13,
        slug: "mosaique",
        titre: "Mosaïque",
        categorie: "Landing page",
        description: "Le site de mon studio web indépendant, où je présente mes réalisations et ma façon de créer des sites sur mesure.",
        longDescription: "J’ai conçu Mosaïque pour que les visiteurs puissent explorer mes projets avant de me confier le leur. Depuis la galerie, ils peuvent agrandir chaque capture pour examiner les détails. Un formulaire permet de décrire une idée ou une refonte, et un appel découverte peut être réservé directement en ligne.",
        tech: ["JavaScript", "GSAP", "HTML", "CSS"],
        image: "/images/projects/mosaique.jpg",
        gallery: [
            "/images/projects/mosaique.jpg",
            "/images/projects/mosaique-travaux.jpg"
        ],
        demo: "https://mosaique-murex.vercel.app/",
        github: "https://github.com/claudinesite/mosaique",
        features: [
            "Galerie défilante avec agrandissement des captures et navigation au clavier",
            "Animations au défilement qui tiennent compte des préférences de mouvement",
            "Réservation d’un appel découverte avec Calendly",
            "Réception des demandes de projet par courriel via Web3Forms"
        ]
    },
    {
        id: 1,
        slug: "doc-emploi",
        titre: "DocEmploi",
        categorie: "Plateforme web",
        description: "Plateforme de recherche d’emploi dans le domaine de la santé.",
        longDescription: "DocEmploi est un job board dédié à la santé au Togo. Les visiteurs trouvent une offre par poste, ville, spécialité ou type de contrat, consultent les détails et la partagent. Un espace d’administration sécurisé permet de gérer les offres et les spécialités.",
        tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
        image: "/images/projects/docemploi-accueil.jpg",
        gallery: ["/images/projects/docemploi-galerie.jpg", "/images/projects/docadmin.png"],
        demo: "https://docemploi.com",
        features: [
            "Recherche et filtres par spécialité, ville et type de contrat",
            "Page de détails et partage sur WhatsApp, Facebook et LinkedIn",
            "Espace d’administration pour gérer les offres et les spécialités",
            "Accès protégé et règles de sécurité dans la base Supabase"
        ]
    },
    {
        id: 2,
        slug: "claudine-dev",
        titre: "Claudine.Dev",
        categorie: "Portfolio",
        description: "Portfolio développeur présentant mes compétences full-stack et mes projets SaaS.",
        longDescription: "Mon portfolio personnel conçu avec Next.js pour une performance optimale. Il met en avant mes réalisations avec des animations fluides grâce à Framer Motion et un design épuré.",
        tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
        image: "/images/projects/porto.png",
        gallery: ["/images/projects/proj1.png", "/images/projects/proj2.png"],
        demo: "https://claudiadev.vercel.app/",
        features: [
            "Design responsive et mode sombre",
            "Animations interactives",
            "Optimisation SEO et performance (Core Web Vitals)",
            "Architecture moderne avec App Router"
        ]
    },
    {
        id: 3,
        slug: "stockpilote",
        titre: "StockPilote",
        categorie: "SaaS",
        description: "Solution SaaS de gestion de stock et POS avec Laravel/FilamentPHP et application mobile React Native.",
        longDescription: "StockPilote est un écosystème moderne de gestion de stock et de point de vente (POS). Il combine une application web puissante sous Laravel et FilamentPHP, un site SaaS d'acquisition clients, et une application mobile en React Native conçue spécifiquement pour le scan rapide des produits via l'appareil photo.",
        tech: ["Laravel", "FilamentPHP", "React Native", "MySQL", "Tailwind CSS"],
        image: "/images/projects/stockpilote.png",
        gallery: [
            "/images/projects/stockpilote.png",
            "/images/projects/stockpilote_login.png"
        ],
        demo: "https://www.stockpilote.shop/",
        features: [
            "Gestion de stock centralisée et point de vente (POS) complet",
            "Application mobile compagnon React Native pour le scan de codes-barres",
            "Interface d'administration intuitive développée avec FilamentPHP",
            "Site vitrine et plateforme SaaS pour la gestion des abonnements",
            "Suivi des ventes, rapports financiers et alertes de stock bas en temps réel"
        ]
    },
    {
        id: 4,
        slug: "portfolio-data-analyst",
        titre: "Portfolio Data Analyst",
        categorie: "Portfolio",
        description: "Portfolio moderne pour un analyste BI & Data avec présentation de projets et dashboards.",
        longDescription: "Un vitrine élégante pour les experts en données, mettant l'accent sur la visualisation et l'interprétation des informations. Intègre des sections pour les études de cas et les visualisations interactives.",
        tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Recharts", "Claude Opus 4.6", "Gemini 3.5"],
        image: "/images/projects/portofolio-data.png",
        gallery: ["/images/projects/portofolio-data.png", "/images/projects/porto.png"],
        demo: "https://claudeportofolio.vercel.app/",
        features: [
            "Visualisations de données interactives",
            "Présentation de cas d'études",
            "Layout fluide et moderne",
            "Navigation optimisée"
        ]
    },
    {
        id: 5,
        slug: "maya",
        titre: "Maya",
        categorie: "SDK",
        description: "Application de prise de rendez-vous médicaux via assistant IA conversationnel.",
        longDescription: "Maya est une application intelligente qui révolutionne la prise de rendez-vous médicaux. Grâce à un assistant IA conversationnel propulsé par Gemini, les patients peuvent réserver, modifier ou annuler leurs rendez-vous en langage naturel, simplifiant ainsi la gestion des plannings médicaux.",
        tech: ["Laravel 13", "Vue 3", "Inertia v3", "Tailwind CSS v4", "Laravel AI SDK", "Gemini 3.6", "DeepSeek V4 Flash"],
        image: "/images/projects/maya.png",
        gallery: ["/images/projects/maya.png", "/images/projects/chat.png"],
        demo: null,
        features: [
            "Prise de rendez-vous via assistant IA conversationnel",
            "Reconnaissance du langage naturel avec Gemini",
            "Gestion des disponibilités et plannings médicaux",
            "Notifications et rappels automatiques"
        ]
    },
    {
        id: 6,
        slug: "axion",
        titre: "Axion",
        categorie: "SaaS",
        description: "Application de gestion de projet et de timesheet pour équipes.",
        longDescription: "Axion est une solution complète de gestion de projet et de suivi du temps. Elle permet aux équipes de planifier leurs tâches, suivre le temps passé, générer des rapports et collaborer efficacement. L'interface moderne et réactive offre une expérience utilisateur fluide.",
        tech: ["Laravel", "Vue.js", "Inertia", "Tailwind CSS", "DeepSeek V4 Flash", "GLM 5-2"],
        image: "/images/projects/project.png",
        gallery: ["/images/projects/tasks.png", "/images/projects/timeentry.png"],
        status: "",
        demo: null,
        features: [
            "Gestion de projets, tâches et jalons",
            "Saisie et validation de timesheet",
            "Rapports et tableaux de bord",
            "Gestion des utilisateurs et rôles"
        ]
    },
    {
        id: 7,
        slug: "descake-bakery",
        titre: "Descake Bakery",
        categorie: "Landing page",
        description: "Landing page gourmande pour une boulangerie afro-canadienne et sa sélection de produits maison.",
        longDescription: "Descake Bakery présente une collection de saveurs préparées au Canada, du Chin-Chin aux Meat Pies en passant par les douceurs et le Shawarma. La landing page structure l'offre, valorise les produits et guide les visiteurs vers la commande, le devis ou le contact WhatsApp.",
        tech: ["Next.js", "React", "Responsive Design", "Animations", "GPT-5.6"],
        image: "/images/projects/descakes.png",
        gallery: [
            "/images/projects/descakes.png",
            "/images/projects/descakes-detail.png"
        ],
        demo: "https://descakes.vercel.app/",
        features: [
            "Catalogue organisé entre produits signatures, douceurs et repas",
            "Parcours de commande avec prise de contact directe",
            "Demandes de devis pour buffets, événements et groupes",
            "Mise en avant des points de service au Nouveau-Brunswick"
        ]
    },
    {
        id: 8,
        slug: "lecorce",
        titre: "L'Écorce",
        categorie: "Landing page",
        description: "Site vitrine premium pour un atelier d'ébénisterie d'art et de mobilier sur mesure.",
        longDescription: "L'Écorce est une expérience éditoriale dédiée au mobilier d'art, aux agencements d'exception et aux pièces uniques en bois noble. Le site présente les prestations, le savoir-faire de l'atelier, son processus de création et une sélection de réalisations signatures.",
        tech: ["Next.js", "React", "Responsive Design", "Internationalisation", "GPT-5.6", "Gemini 3.7"],
        image: "/images/projects/ecorce-lac.png",
        gallery: [
            "/images/projects/ecorce-lac.png",
            "/images/projects/ecorce-lac-detail.png"
        ],
        demo: "https://ecorce-lac.vercel.app/",
        features: [
            "Présentation des services résidentiels, professionnels et hôteliers",
            "Processus de création expliqué de la rencontre à l'installation",
            "Galerie de pièces signatures et collections permanentes",
            "Navigation bilingue en français et en anglais"
        ]
    },
    {
        id: 10,
        slug: "dupliclean",
        titre: "DupliClean",
        categorie: "Landing page",
        description: "Site de présentation de DupliClean, une application Android pour repérer les doublons et libérer de l’espace.",
        longDescription: "DupliClean aide à repérer les doublons exacts, les photos similaires, les fichiers volumineux et les captures d’écran sur Android, OneDrive et Google Drive. Le site présente les fonctionnalités, les étapes d’analyse et la gestion des données dans un univers visuel chaleureux. L’utilisateur choisit les fichiers et confirme chaque suppression.",
        tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "Decap CMS"],
        image: "/images/projects/dupliclean.png",
        gallery: ["/images/projects/dupliclean.png"],
        demo: "https://dupliclean.ca/",
        features: [
            "Présentation des doublons, photos similaires et fichiers à trier",
            "Parcours d’analyse sur Android, OneDrive et Google Drive",
            "Design responsive et animations de circuits et d’arcs",
            "Contenus administrables, FAQ et informations sur la confidentialité"
        ]
    },
    {
        id: 11,
        slug: "le-petit-bleu",
        titre: "Le Petit Bleu",
        categorie: "Landing page",
        description: "Landing page éditoriale pour une donuterie artisanale de Moncton, entre identité gourmande, menu et commandes.",
        longDescription: "Le Petit Bleu présente une donuterie artisanale de Moncton à travers une identité visuelle colorée et généreuse. L'expérience raconte l'histoire de la marque, détaille les donuts et cafés de spécialité, valorise les offres pour événements et guide les visiteurs vers la commande, Instagram ou la boutique physique.",
        tech: ["Next.js", "React", "Responsive Design", "Internationalisation", "Animations"],
        image: "/images/projects/lepetitbleu-accueil.jpg",
        gallery: [
            "/images/projects/lepetitbleu-accueil.jpg",
            "/images/projects/lepetitbleu-donuts.jpg",
            "/images/projects/lepetitbleu-boite.jpg"
        ],
        demo: "https://lepetitbleu.vercel.app/",
        features: [
            "Hero immersif centré sur l'identité de la donuterie",
            "Menu complet de donuts artisanaux et cafés de spécialité",
            "Présentation des commandes personnalisées pour événements",
            "Navigation bilingue et informations pratiques pour la boutique de Moncton"
        ]
    },
    {
        id: 12,
        slug: "gratte-moi-le-dos",
        titre: "Gratte moi le dos",
        categorie: "Projet créatif",
        description: "Expérience publicitaire interactive autour d’un t-shirt à coordonnées pour demander exactement où gratter.",
        longDescription: "Gratte moi le dos est une identité créative présentée par Ryan et Claudine dans le cadre d’un projet publicitaire. Le site transforme un geste complice en interface : une grille imprimée sur le t-shirt permet de choisir une coordonnée, de C-4 à J-10, et de guider la personne qui gratte le dos.",
        tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript"],
        image: "/images/projects/gratte-moi-le-dos.webp",
        gallery: [
            "/images/projects/gratte-moi-le-dos.webp",
            "/images/projects/gratte-moi-le-dos-product.webp",
            "/images/projects/gratte-moi-le-dos-shirt.webp"
        ],
        demo: "https://grattemoiledos.vercel.app/",
        features: [
            "Grille interactive de A à J et de 1 à 10",
            "Coordonnée sélectionnée et annoncée instantanément",
            "Direction artistique éditoriale inspirée des lookbooks indépendants",
            "Interface responsive pensée pour une démonstration rapide"
        ]
    },
];
