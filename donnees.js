const DONNEES = [
  {
    id: "agriculture",
    type: "activite",
    titre: "Agriculture",
    resume: "Production et transformation de produits agricoles.",
    icone: "🌾",
    image: "images/agriculture.jpg",
    texte: [
      "Le GIE And Defar Sunu Gox est reconnu pour la production et la transformation de produits agricoles.",
      "Le village de Ndour Ndour dispose d’un potentiel agricole et maraîcher important : le GIE veut l’exploiter pleinement pour créer des revenus et fixer la jeunesse dans le village.",
      "Cette page sera complétée avec les activités et les résultats du GIE dans ce domaine."
    ],
    photos: [],
    video: ""
  },
  {
    id: "elevage",
    type: "activite",
    titre: "Élevage",
    resume: "Production et valorisation des produits de l’élevage.",
    icone: "🐄",
    image: "images/elevage.jpg",
    texte: [
      "Le GIE est reconnu pour la production et la valorisation des produits de l’élevage.",
      "Cette page sera complétée avec les activités et les résultats du GIE dans ce domaine."
    ],
    photos: [],
    video: ""
  },
  {
    id: "mareyage",
    type: "activite",
    titre: "Mareyage et produits de la mer",
    resume: "Vente de produits halieutiques et mareyage.",
    icone: "🐟",
    image: "images/mareyage.jpg",
    texte: [
      "Le GIE est reconnu pour la vente de produits halieutiques et le mareyage.",
      "Cette page sera complétée avec les activités et les résultats du GIE dans ce domaine."
    ],
    photos: [],
    video: ""
  },
  {
    id: "materiel",
    type: "activite",
    titre: "Location de matériel",
    resume: "Du matériel à la disposition des membres et des producteurs.",
    icone: "🚜",
    image: "images/materiel.jpg",
    texte: [
      "Le GIE met du matériel à la disposition de ses membres et des producteurs.",
      "Cette page sera complétée avec la liste du matériel et les conditions de location."
    ],
    photos: [],
    video: ""
  },
  {
    id: "formation",
    type: "activite",
    titre: "Formation et appui-conseil",
    resume: "Des formations et un accompagnement pour la communauté.",
    icone: "🎓",
    image: "images/formation.jpg",
    texte: [
      "Le GIE propose des formations et un accompagnement à ses membres et à la communauté.",
      "Cette page sera complétée avec les formations organisées."
    ],
    photos: [],
    video: ""
  },
  {
    id: "commerce",
    type: "activite",
    titre: "Commerce et services",
    resume: "Commerce général, import-export, transport routier et prestations de services.",
    icone: "🛒",
    image: "images/commerce.jpg",
    texte: [
      "Le GIE est reconnu pour le commerce général, l’import-export, le transport routier et les prestations de services.",
      "Cette page sera complétée avec les services proposés."
    ],
    photos: [],
    video: ""
  },
  {
    id: "centre-multiservice",
    type: "projet",
    titre: "Centre multiservice",
    resume: "Transfert d’argent, crédit téléphonique et services de proximité pour les habitants.",
    icone: "🏪",
    etat: "En préparation",
    texte: [
      "Le GIE prépare un centre multiservice : transfert d’argent, crédit téléphonique et services de proximité pour les habitants.",
      "Cette page sera complétée au fur et à mesure de l’avancement du projet."
    ],
    photos: [],
    video: ""
  },
  {
    id: "magasin-villageois",
    type: "projet",
    titre: "Magasin villageois communautaire",
    resume: "Siège provisoire du GIE, en attendant des locaux définitifs.",
    icone: "🏠",
    etat: "En place",
    texte: [
      "Le magasin villageois sert de siège provisoire au GIE, en attendant des locaux définitifs.",
      "Cette page sera complétée avec des photos du magasin."
    ],
    photos: [],
    video: ""
  },
  {
    id: "compte-cms",
    type: "projet",
    titre: "Compte bancaire au CMS de Kaolack",
    resume: "Ouverture du compte du GIE au Crédit Mutuel du Sénégal.",
    icone: "🏦",
    etat: "En cours",
    texte: [
      "Le GIE ouvre son compte au Crédit Mutuel du Sénégal, à Kaolack.",
      "Cette page sera complétée quand le compte sera ouvert."
    ],
    photos: [],
    video: ""
  },
  {
    id: "site-web",
    type: "projet",
    titre: "Site web et adresse e-mail",
    resume: "Présenter le GIE, partager ses nouvelles et recevoir les demandes d’adhésion.",
    icone: "💻",
    etat: "En cours",
    texte: [
      "Un site web pour présenter le GIE, partager ses nouvelles et recevoir les demandes d’adhésion, avec une adresse e-mail officielle."
    ],
    photos: [],
    video: ""
  },
  {
    id: "documents-gestion",
    type: "projet",
    titre: "Documents de gestion",
    resume: "Registres, cachet et documents administratifs pour une gestion transparente.",
    icone: "📒",
    etat: "En cours",
    texte: [
      "Mise en place des registres, du cachet et des documents administratifs pour une gestion claire et transparente du GIE."
    ],
    photos: [],
    video: ""
  },
  {
    id: "groupe-whatsapp",
    type: "projet",
    titre: "Groupe WhatsApp des membres",
    resume: "Un espace d’échange et de réflexion administré par le bureau.",
    icone: "💬",
    etat: "En place",
    texte: [
      "Un groupe WhatsApp réunit les membres pour échanger, partager et réfléchir ensemble. Il est administré par le bureau."
    ],
    photos: [],
    video: ""
  },
  {
    id: "point-orange-money",
    type: "realisation",
    titre: "Point de transfert Orange Money",
    resume: "Un point de transfert Orange Money est ouvert au siège du GIE : dépôts, retraits, crédits, vente de puces.",
    icone: "📱",
    etat: "En place",
    texte: [
      "Le président du GIE And Defar Sunu Gox de Ndour Ndour a l’agréable plaisir d’informer la population de l’existence effective d’un point de transfert Orange Money au siège du GIE.",
      "Toutes les transactions (dépôts, retraits, crédits, vente de puces, etc.) y sont disponibles.",
      "Pour toute information utile, s’adresser au gérant.",
      "Le président, Samba Niang"
    ],
    contact: { nom: "Ndiaty Bakhoum, gérant", tel: "77 578 12 47" },
    photos: [],
    video: ""
  },
  {
    id: "savon-bebe",
    type: "realisation",
    titre: "Savon pour bébé",
    resume: "Du mélange à la mise en moule : la fabrication de notre savon pour bébé.",
    icone: "🧼",
    etat: "Nouveau",
    texte: [
      "Le GIE fabrique du savon pour bébé. Le mélange est préparé dans une grande bassine, puis versé dans des moules avant d’obtenir les pains de savon terminés.",
      "Cette page sera complétée avec les photos, la vidéo, la composition du savon, son prix et le contact pour les commandes."
    ],
    photos: [],
    video: ""
  }
];