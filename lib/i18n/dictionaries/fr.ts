import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    home: {
      title: "LETAFÉ — Votre peau, enfin comprise.",
      description:
        "LETAFÉ est une plateforme premium d'analyse de peau par intelligence artificielle. Découvrez l'état de votre peau — texture, pores, rougeurs, hydratation et plus encore — à partir d'une seule photo.",
    },
    about: {
      title: "À propos — LETAFÉ",
      description:
        "LETAFÉ est une plateforme d'analyse cosmétique de la peau par IA. Découvrez comment fonctionne l'analyse et ce que vos résultats peuvent vous apprendre.",
    },
    analyze: {
      title: "Analysez votre peau — LETAFÉ",
      description:
        "Importez une photo nette, prise de face, et recevez une analyse structurée de votre peau : score global, âge de peau et huit critères accompagnés de cartes visuelles.",
    },
    privacy: {
      title: "Politique de confidentialité — LETAFÉ",
      description:
        "Comment LETAFÉ traite la photo que vous importez pour une analyse cosmétique de la peau.",
    },
  },

  common: {
    analyzeMySkin: "Analyser ma peau",
    skipToContent: "Aller au contenu",
    disclaimerShort: "Analyse cosmétique de la peau · Pas un diagnostic médical",
    language: "Langue",
    close: "Fermer",
  },

  nav: {
    home: "Accueil",
    about: "À propos",
    analyze: "Analyse",
    mainLabel: "Navigation principale",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    homeLabel: "Accueil LETAFÉ",
  },

  footer: {
    tagline: "L'analyse cosmétique intelligente de la peau. Un regard plus clair sur votre peau, à partir d'une seule photo.",
    promo: {
      title: "Découvrez vos indicateurs corporels.",
      text: "Calculez en quelques secondes votre taux de masse grasse, vos besoins quotidiens en calories et en macronutriments, ainsi que votre IMC et votre métabolisme de base (BMR) — sans inscription.",
      cta: "Découvrir KALORİCİ",
      logoAlt: "Logo KALORİCİ",
      newTab: "(s'ouvre dans un nouvel onglet)",
    },
    product: "Produit",
    company: "LETAFÉ",
    whatWeAnalyze: "Ce que nous analysons",
    howItWorks: "Comment ça marche",
    aboutLetafe: "À propos de LETAFÉ",
    privacyNotice: "Confidentialité",
    rights: "© 2026 LETAFÉ. Tous droits réservés.",
    disclaimer:
      "LETAFÉ propose une analyse cosmétique de la peau à titre purement informatif. Ce n'est pas un dispositif médical et il ne fournit ni diagnostic, ni traitement, ni avis médical.",
  },

  concerns: {
    texture: { name: "Texture", description: "La douceur et l'uniformité apparentes de la surface de votre peau." },
    pore: { name: "Pores", description: "La visibilité des pores sur les différentes zones du visage." },
    redness: { name: "Rougeurs", description: "Les zones de rougeurs visibles et de teint irrégulier." },
    dark_circle: { name: "Cernes", description: "L'ombre et la coloration sous les yeux." },
    wrinkle: { name: "Rides", description: "Ridules et rides autour des zones d'expression." },
    moisture: { name: "Hydratation", description: "Les signes visibles d'hydratation et de souplesse." },
    radiance: { name: "Éclat", description: "La luminosité et l'éclat naturel de votre teint." },
    oiliness: { name: "Sébum", description: "La brillance et l'excès de sébum, souvent concentrés sur la zone T." },
  },

  regions: {
    whole: "Visage entier",
    forehead: "Front",
    nose: "Nez",
    cheek: "Joues",
    glabellar: "Entre les sourcils",
    crowfeet: "Pattes d'oie",
    periocular: "Contour des yeux",
    nasolabial: "Sillons nasogéniens",
    marionette: "Plis d'amertume",
    t_zone: "Zone T",
    u_zone: "Zone U",
  },

  home: {
    hero: {
      eyebrow: "Analyse de peau par IA",
      titleLine1: "Votre peau,",
      titleLine2: "enfin comprise.",
      text: "Découvrez l'état de votre peau grâce à une analyse intelligente par IA. Comprenez ce dont votre peau a besoin.",
      secondaryCta: "Découvrir LETAFÉ",
      portraitAlt: "Portrait d'une femme à la peau naturelle, accompagné d'une analyse faciale",
      stats: [
        { value: "8", label: "Critères analysés" },
        { value: "1", label: "Photo suffit" },
        { value: "0", label: "Inscription requise" },
      ],
    },
    scan: {
      scan: { region: "Visage entier", label: "Repérage des points clés" },
      forehead: { region: "Front", label: "Texture et ridules" },
      eyes: { region: "Contour des yeux", label: "Cernes et ridules" },
      cheeks: { region: "Joues", label: "Pores et texture" },
      jaw: { region: "Ovale du visage", label: "Analyse des contours" },
    },
    intro: {
      eyebrow: "Découvrir LETAFÉ",
      statementBefore:
        "LETAFÉ lit les moindres détails de votre peau — sa texture, son teint, son hydratation et bien plus — et transforme une seule photo en ",
      statementEmphasis: "une vision claire et structurée",
      statementAfter: " de son état.",
      text: "Grâce à un moteur avancé d'analyse de peau par IA, chaque résultat vous est restitué tel qu'il a été mesuré — sans approximation, sans chiffre inventé. Simplement un regard serein et attentif sur votre peau.",
      facts: [
        { value: "8", label: "Critères", text: "Évalués à chaque analyse" },
        { value: "3", label: "Vues", text: "Originale, carte thermique et masque" },
        { value: "1", label: "Photo", text: "Un selfie net, pris de face" },
        { value: "0", label: "Compte", text: "Ni inscription, ni profil" },
      ],
    },
    experience: {
      eyebrow: "L'expérience d'analyse",
      title: "Votre peau,",
      titleEmphasis: "zone par zone.",
      text: "Vos résultats prennent la forme d'un rapport soigné : un score clair pour chaque critère, accompagné de cartes visuelles qui montrent où chacun se manifeste sur votre visage.",
      mapCaption: "Carte de peau · Illustration",
      regionsLabel: "Zones du visage",
      regions: { forehead: "Front", underEye: "Sous les yeux", cheeks: "Joues", tZone: "Zone T" },
      features: [
        {
          title: "Une vue d'ensemble",
          text: "Un score global et une estimation de l'âge de votre peau résument votre analyse en un coup d'œil.",
        },
        {
          title: "Critère par critère",
          text: "Huit critères, chacun noté de 1 à 100 — plus le score est élevé, plus la peau paraît saine.",
        },
        {
          title: "Des cartes visuelles",
          text: "Cartes thermiques et masques révèlent précisément où se situe chaque critère, zone par zone.",
        },
      ],
    },
    concerns: {
      eyebrow: "Ce que nous analysons",
      title: "Huit critères.",
      titleEmphasis: "Une vision claire.",
      text: "Chaque critère reçoit son propre score et sa propre carte visuelle : vous comprenez non seulement l'état de votre peau, mais aussi où agir.",
      summaryTitle: "Score global et âge de peau",
      summaryText:
        "En plus des critères individuels, votre rapport comprend un score global et une estimation de l'âge de votre peau — une synthèse simple de l'analyse complète.",
      startAnalysis: "Commencer l'analyse",
    },
    process: {
      eyebrow: "Comment ça marche",
      title: "Trois étapes vers",
      titleEmphasis: "la clarté.",
      text: "De la photo à votre rapport personnel — simple, confidentiel et soigné.",
      step: "Étape",
      steps: [
        {
          title: "Importez votre photo",
          text: "Prenez ou choisissez un selfie net, de face, sous une lumière naturelle et homogène.",
        },
        {
          title: "Analyse par IA",
          text: "Notre IA évalue votre peau selon huit critères et cartographie chaque zone du visage.",
        },
        {
          title: "Découvrez vos résultats",
          text: "Explorez vos scores, l'âge de votre peau et vos cartes visuelles dans un rapport personnel et raffiné.",
        },
      ],
    },
    cta: {
      eyebrow: "Commencez votre analyse",
      title: "Posez un regard",
      titleEmphasis: "neuf sur votre peau.",
      text: "Une seule photo. Une vision attentive et structurée de votre peau — en quelques instants.",
      about: "À propos de LETAFÉ",
    },
  },

  about: {
    hero: {
      eyebrow: "À propos de LETAFÉ",
      title: "La clarté,",
      titleEmphasis: "au service de votre peau.",
      text: "LETAFÉ est une plateforme d'analyse cosmétique de la peau par IA. Nous pensons que comprendre sa peau mérite autant d'attention que d'en prendre soin — avec précision, discrétion et une parfaite clarté.",
      portraitAlt: "Portrait d'une femme à la peau naturelle, sans maquillage",
      figure: "Fig. 01 — Zones du visage",
      figureCaption: "Huit critères, lus zone par zone.",
      markers: { forehead: "Front", eyes: "Contour des yeux", cheeks: "Joues", jaw: "Ovale" },
      indexTitle: "Index d'analyse",
    },
    principles: [
      {
        title: "Mesuré, jamais deviné",
        text: "Chaque score et chaque carte proviennent directement de l'analyse. Nous n'estimons, ne modifions et n'inventons jamais de résultats.",
      },
      {
        title: "Confidentiel par conception",
        text: "Ni compte, ni base de données. Votre photo sert uniquement à l'analyse que vous demandez.",
      },
      {
        title: "Cosmétique, pas clinique",
        text: "LETAFÉ décrit les caractéristiques visibles de la peau. Ce n'est pas un dispositif médical et il ne pose aucun diagnostic.",
      },
    ],
    how: {
      eyebrow: "Comment ça marche",
      title: "De la photo à",
      titleEmphasis: "la compréhension.",
      text: "L'analyse cosmétique de la peau par IA, expliquée simplement.",
      steps: [
        {
          title: "Votre photo",
          text: "Vous importez un seul selfie, pris de face. Avant tout envoi, vous lisez notre politique de confidentialité et donnez votre consentement explicite.",
        },
        {
          title: "Cartographie du visage",
          text: "L'IA repère votre visage et identifie ses zones clés — front, joues, contour des yeux, zone T et plus encore.",
        },
        {
          title: "Analyse des critères",
          text: "Chaque zone est évaluée selon des caractéristiques visibles comme la texture, les pores, les rougeurs, l'hydratation et l'éclat.",
        },
        {
          title: "Votre rapport",
          text: "Les résultats se présentent sous forme de scores de 1 à 100 pour chaque critère, d'un score global, d'une estimation de l'âge de peau et de cartes visuelles.",
        },
      ],
    },
    learn: {
      eyebrow: "Vos résultats",
      title: "Ce que vous",
      titleEmphasis: "pouvez apprendre.",
      items: [
        "Un score global qui résume l'ensemble de l'analyse",
        "Une estimation de l'âge de votre peau d'après ses caractéristiques visibles",
        "Un score individuel pour huit critères cosmétiques",
        "Le détail par zone lorsqu'il est disponible, comme le front ou les joues",
        "Des cartes thermiques et des masques montrant où se situe chaque critère",
      ],
      whyTitle: "Pourquoi les cartes visuelles comptent",
      whyText:
        "Un score indique l'intensité d'un critère ; une carte montre où il se manifeste. Ensemble, ils transforment une impression générale en une information claire et comparable — et facilitent les échanges sur votre routine avec des professionnels de la peau.",
    },
    cta: {
      title: "Envie de poser un regard",
      titleEmphasis: "neuf sur votre peau ?",
    },
  },

  analyze: {
    eyebrow: "Analyse de peau",
    title: "Analysez",
    titleEmphasis: "votre peau.",
    text: "Importez une photo nette, prise de face. En quelques instants, vous recevrez une vision structurée de l'état de votre peau.",
    requirements: {
      title: "Conseils pour la photo",
      text: "Pour une analyse aussi précise que possible, suivez ces recommandations.",
      items: [
        { title: "Face à l'objectif", text: "Regardez droit devant vous, avec une expression neutre." },
        { title: "Remplissez le cadre", text: "Votre visage doit occuper la majeure partie de la largeur de la photo." },
        { title: "Lumière douce et homogène", text: "La lumière du jour est idéale — évitez les ombres marquées." },
        { title: "Visage dégagé", text: "Retirez vos lunettes et dégagez vos cheveux du visage." },
      ],
    },
    privacyNote:
      "LETAFÉ ne conserve pas votre photo. Elle est transmise à notre partenaire d'analyse dans le seul but de réaliser votre analyse. Veuillez lire notre {privacyLink}.",
    privacyLink: "politique de confidentialité",
    consent:
      "J'accepte que ma photo soit transmise à YouCam (Perfect Corp., États-Unis) pour l'analyse de ma peau.",
    start: "Lancer l'analyse",
    upload: "Importer une photo",
    hintNoPhoto: "Ajoutez une photo pour commencer.",
    hintNoConsent: "Veuillez confirmer votre consentement pour continuer.",
    hintReady: "Tout est prêt.",
    loading: {
      status: "Analyse en cours",
      title: "Lecture de votre peau…",
      text: "Cela ne prend généralement que quelques instants. Merci de garder cette page ouverte.",
      steps: [
        "Cartographie des zones du visage",
        "Analyse de la texture de la peau",
        "Détection des critères",
        "Création des calques visuels",
      ],
      badge: "Analyse",
    },
    error: {
      title: "Nous n'avons pas pu terminer l'analyse",
      tryAnother: "Essayer une autre photo",
      retry: "Réessayer",
    },
    stage: {
      photoAlt: "Votre photo importée",
      replace: "Changer de photo",
      remove: "Supprimer la photo",
      drop: "Déposez votre photo ici",
      release: "Relâchez pour importer",
      or: "ou",
      browse: "parcourez vos fichiers",
      formats: "JPG, PNG ou WebP",
    },
  },

  errors: {
    unsupportedFormat: "Ce format de photo n'est pas pris en charge. Veuillez utiliser un fichier JPG ou PNG.",
    tooSmall:
      "Cette photo est trop petite ({width}×{height}). Utilisez une photo d'au moins {min} px sur son petit côté.",
    unreadable: "Impossible de lire cette photo.",
    startFailed: "L'analyse n'a pas pu démarrer. Veuillez réessayer.",
    rateLimited: "Trop de demandes en ce moment. Patientez un instant, puis réessayez.",
    network: "Erreur réseau — vérifiez votre connexion, puis réessayez.",
    lostConnection: "La connexion a été interrompue pendant l'attente des résultats. Veuillez réessayer.",
    incomplete: "L'analyse n'a pas pu aboutir. Essayez avec une autre photo.",
    noResponse: "Le service d'analyse n'a pas répondu. Veuillez réessayer.",
    timeout: "L'analyse prend plus de temps que prévu. Veuillez réessayer.",
    engine: {
      error_src_face_too_small:
        "Votre visage doit occuper davantage le cadre — au moins 60 % de la largeur de la photo. Essayez une photo plus rapprochée, prise de face.",
      error_src_face_out_of_bound: "Une partie de votre visage sort du cadre. Centrez votre visage et réessayez.",
      error_lighting_dark: "La photo est trop sombre. Réessayez sous une lumière vive et homogène.",
      error_below_min_image_size: "La résolution de la photo est trop faible.",
      error_exceed_max_image_size: "La résolution de la photo est trop élevée.",
      error_no_face: "Aucun visage n'a été détecté sur cette photo.",
      error_pose: "Veuillez regarder droit vers l'objectif.",
      error_face_parsing: "Le visage n'a pas pu être lu clairement. Essayez une photo plus nette.",
      CreditInsufficiency: "Le service d'analyse est temporairement indisponible. Veuillez réessayer plus tard.",
    },
  },

  results: {
    eyebrow: "Votre rapport de peau",
    title: "Analyse",
    titleEmphasis: "terminée.",
    completedIn: "Réalisée en {seconds} s",
    concernsAnalyzed: "{count} critères analysés",
    newAnalysis: "Nouvelle analyse",
    emptyTitle: "Aucun résultat n'a été renvoyé",
    emptyText:
      "L'analyse s'est terminée, mais aucune mesure n'a été obtenue pour cette photo. Veuillez réessayer avec une photo nette, bien éclairée et prise de face.",
    tryAgain: "Réessayer",
    overall: "Score global de la peau",
    skinAge: "Âge de peau",
    years: "ans",
    skinAgeNote: "Estimé à partir des caractéristiques visibles de la peau.",
    glance: "En un coup d'œil",
    highest: "Score le plus élevé",
    lowest: "Score le plus bas",
    views: { original: "Originale", heatmap: "Carte thermique", mask: "Masque" },
    viewLabel: "Affichage de la photo",
    photoAlt: "Votre photo analysée",
    noMap: "Aucune carte visuelle pour cette sélection",
    chooseConcern: "Choisissez un critère",
    concernsTitle: "Critères analysés",
    scoreRange: "Score · 1–100",
    byArea: "Par zone",
    footnote: "Plus le score est élevé, plus la peau paraît saine. Sélectionnez un critère pour afficher sa carte visuelle.",
    disclaimer:
      "Ces résultats constituent une analyse cosmétique de la peau, fournie à titre informatif uniquement. Ils ne constituent pas un diagnostic médical et ne remplacent pas l'avis d'un dermatologue ou d'un professionnel de santé.",
  },

  share: {
    sectionEyebrow: "Partager",
    sectionTitle: "Partagez vos résultats",
    sectionText:
      "Créez une synthèse élégante de votre analyse pour Instagram, WhatsApp ou par e-mail. Votre photo n'est jamais incluse.",
    button: "Partager mes résultats",
    dialogTitle: "Partagez vos résultats",
    dialogText: "Votre photo n'est pas incluse — seulement vos scores.",
    preview: "Aperçu de votre image de résultats à partager",
    generating: "Préparation de votre image…",
    imageFailed: "L'image n'a pas pu être créée dans ce navigateur. Vous pouvez tout de même copier et partager le message.",
    format: "Format",
    formats: { post: "Publication · 4:5", story: "Story · 9:16" },
    include: "Affiché sur l'image",
    shareTo: "Partager sur",
    platforms: {
      whatsapp: "WhatsApp",
      whatsappStatus: "Statut WhatsApp",
      instagramStory: "Story Instagram",
      instagramPost: "Publication Instagram",
      email: "E-mail",
      more: "Plus",
    },
    messageLabel: "Votre message",
    copyMessage: "Copier le message",
    copyLink: "Copier le lien",
    download: "Télécharger l'image",
    copied: "Copié",
    status: {
      shared: "Partagé.",
      messageCopied: "Message copié dans le presse-papiers.",
      linkCopied: "Lien copié dans le presse-papiers.",
      downloaded: "Image téléchargée.",
      copyFailed: "La copie automatique a échoué — sélectionnez le texte et copiez-le manuellement.",
      whatsappOpened:
        "WhatsApp s'est ouvert avec votre message. Pour ajouter l'image, joignez-la depuis vos téléchargements.",
      readyForInstagramStory:
        "Image de story téléchargée et légende copiée. Ouvrez Instagram, créez une nouvelle story et choisissez l'image.",
      readyForInstagramPost:
        "Image de publication téléchargée et légende copiée. Ouvrez Instagram, créez une publication et collez la légende.",
      readyForWhatsappStatus:
        "Image de statut téléchargée et message copié. Ouvrez WhatsApp, allez dans Actus et ajoutez l'image à votre statut.",
      emailOpened:
        "Votre messagerie s'est ouverte avec le message. Pour joindre l'image, utilisez l'option ci-dessous.",
      attachImage: "Joindre l'image",
      downloadToAttach: "Télécharger l'image à joindre",
    },
    image: {
      report: "Rapport d'analyse de peau",
      heading: "Mon analyse de peau",
      overall: "Score global de la peau",
      skinAge: "Âge de peau",
      years: "ans",
      concerns: "Critères analysés · 1–100",
      disclaimer: "Analyse cosmétique de la peau. Pas un diagnostic médical.",
    },
    message: {
      intro: "Je viens d'analyser ma peau avec LETAFÉ !",
      score: "Mon score de peau : {score}/100",
      age: "L'âge de ma peau : {age} ans",
      invite: "Fais toi aussi ton analyse et découvre tes résultats :",
      signature: "LETAFÉ — Skin, understood.",
    },
    emailSubject: "Mon analyse de peau LETAFÉ",
    fileName: "letafe-analyse-de-peau",
  },

  privacy: {
    eyebrow: "Confidentialité",
    title: "Politique de confidentialité",
    intro: "Votre photo vous appartient. Voici précisément comment LETAFÉ la traite — en termes simples.",
    lastUpdated: "Dernière mise à jour : {date}",
    updatedDate: "27 novembre 2026",
    alsoAvailable: "Également disponible en",
    highlights: [
      {
        title: "Traitement de la photo",
        text: "Votre photo sert uniquement à réaliser l'analyse que vous demandez et à vous en présenter les résultats.",
      },
      {
        title: "Votre consentement",
        text: "Rien n'est envoyé pour analyse avant que vous ayez lu cette politique et donné votre consentement explicite.",
      },
      {
        title: "Données personnelles",
        text: "Nous ne demandons ni votre nom, ni votre e-mail, ni aucune information de compte. Seule votre photo est analysée.",
      },
      {
        title: "Gestion des données",
        text: "LETAFÉ ne dispose d'aucune base de données et ne conserve pas votre photo. Elle est transmise à YouCam pour l'analyse.",
      },
    ],
    sections: [
      {
        title: "Responsable du traitement",
        body: "{operatorName} — personne physique ; LETAFÉ n'est pas une société immatriculée. {operatorLocation}. Contact : {email} · {linkedin}",
      },
      {
        title: "À propos du service",
        body: "LETAFÉ est un service d'analyse cosmétique de la peau. Rien n'est vendu, aucun compte n'est créé et aucun cookie, outil d'analyse d'audience ou traceur publicitaire n'est utilisé. Quelques valeurs dans le stockage de session de votre navigateur retiennent uniquement votre langue et le fait que vous avez déjà vu l'animation d'ouverture.",
      },
      {
        title: "Quelles données sont traitées ?",
        body: "La photo de visage que vous importez et les résultats de son analyse : scores par critère, score global, âge de peau estimé et images de calques visuels. Avant l'envoi, votre navigateur redimensionne la photo et la réencode au format JPEG, ce qui supprime les métadonnées intégrées comme les informations de l'appareil ou la localisation. Aucun nom, e-mail ni autre information personnelle n'est demandé.",
      },
      {
        title: "Finalité et base juridique",
        body: "Votre photo est traitée uniquement pour réaliser l'analyse que vous demandez et vous en montrer le résultat, sur la base du consentement explicite que vous donnez avant l'analyse.",
      },
      {
        title: "Prestataires",
        body: "L'analyse est réalisée par Perfect Corp. (YouCam) via son API AI Skin Analysis. Le site est hébergé par Vercel, qui transmet votre photo à YouCam. Lors de l'affichage de vos résultats, les images de calques sont chargées par votre navigateur directement depuis les serveurs de YouCam. Comme tout hébergeur, Vercel peut traiter des données techniques telles que votre adresse IP dans ses journaux serveur afin de fournir et de sécuriser le site.",
      },
      {
        title: "Transfert international",
        body: "Pour réaliser l'analyse, votre photo est envoyée vers des serveurs exploités par Perfect Corp. (YouCam) aux États-Unis. Le site est hébergé sur l'infrastructure de Vercel aux États-Unis, par laquelle la photo transite. Ce transfert repose sur votre consentement explicite. Consultez les conditions de YouCam : {youcamPolicy}.",
      },
      {
        title: "Conservation",
        body: "Ce site n'a pas de base de données ; votre photo n'est traitée que pendant l'analyse puis transmise à YouCam. Vos résultats ne sont conservés que dans l'onglet ouvert de votre navigateur et disparaissent lorsque vous lancez une nouvelle analyse ou fermez la page. Selon sa propre politique de confidentialité, YouCam conserve généralement les données pendant 30 jours après chaque session.",
      },
      {
        title: "Partage de vos résultats",
        body: "Si vous choisissez de partager vos résultats, l'image de partage est créée entièrement dans votre navigateur et ne contient que vos scores — jamais votre photo. Rien n'est envoyé à LETAFÉ ; l'image et le message vont uniquement là où vous choisissez de les partager.",
      },
      {
        title: "Sécurité",
        body: "Les connexions au site et à YouCam sont chiffrées en HTTPS. Les identifiants permettant d'accéder au service d'analyse sont conservés sur le serveur et ne sont jamais transmis à votre navigateur.",
      },
      {
        title: "Usage non médical",
        body: "Les résultats constituent une analyse cosmétique de la peau et non un diagnostic, un traitement ou un avis médical.",
      },
      {
        title: "Vos droits",
        body: "Vous pouvez demander si vos données sont traitées, en obtenir communication, les faire rectifier ou effacer, et vous opposer à leur traitement. Vous pouvez retirer votre consentement à tout moment. Contact : {email}",
      },
    ],
    youcamPolicy: "politique de confidentialité de l'API YouCam",
    footnote:
      "Cette politique décrit le fonctionnement actuel du service et peut évoluer avec lui. Toute modification sera indiquée sur cette page avec une nouvelle date.",
  },
};

export default fr;
