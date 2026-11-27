/**
 * English — the reference dictionary. Every other language must match this shape exactly.
 * Strings may contain `{tokens}`; these are replaced with links or values when rendered.
 */
const en = {
  meta: {
    home: {
      title: "LETAFÉ — Your Skin, Understood.",
      description:
        "LETAFÉ is a premium AI skin analysis platform. Discover your skin's condition — texture, pores, redness, hydration and more — from a single photo.",
    },
    about: {
      title: "About — LETAFÉ",
      description:
        "LETAFÉ is an AI-powered cosmetic skin analysis platform. Learn how the analysis works and what your results can tell you.",
    },
    analyze: {
      title: "Analyze Your Skin — LETAFÉ",
      description:
        "Upload a clear, front-facing photo and receive a structured AI analysis of your skin: overall score, skin age and eight concerns with visual skin maps.",
    },
    privacy: {
      title: "Privacy Notice — LETAFÉ",
      description: "How LETAFÉ processes the photo you upload for cosmetic skin analysis.",
    },
  },

  common: {
    analyzeMySkin: "Analyze My Skin",
    skipToContent: "Skip to content",
    disclaimerShort: "Cosmetic skin analysis · Not a medical diagnosis",
    language: "Language",
    close: "Close",
  },

  nav: {
    home: "Home",
    about: "About",
    analyze: "Analyze",
    mainLabel: "Main",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeLabel: "LETAFÉ home",
  },

  footer: {
    tagline: "Intelligent cosmetic skin analysis. A clearer view of your skin, from a single photo.",
    promo: {
      title: "Discover your body metrics.",
      text: "Calculate your body fat percentage, daily calorie and macro needs, BMI and BMR in seconds — no sign-up required.",
      cta: "Explore KALORİCİ",
      logoAlt: "KALORİCİ logo",
      newTab: "(opens in a new tab)",
    },
    product: "Product",
    company: "Company",
    whatWeAnalyze: "What We Analyze",
    howItWorks: "How It Works",
    aboutLetafe: "About LETAFÉ",
    privacyNotice: "Privacy Notice",
    rights: "© 2026 LETAFÉ. All rights reserved.",
    disclaimer:
      "LETAFÉ provides cosmetic skin analysis for informational purposes only. It is not a medical device and does not provide medical diagnosis, treatment or advice.",
  },

  concerns: {
    texture: { name: "Texture", description: "How smooth and even the surface of your skin appears." },
    pore: { name: "Pores", description: "How visible pores are across different areas of the face." },
    redness: { name: "Redness", description: "Areas of visible redness and uneven tone." },
    dark_circle: { name: "Dark Circles", description: "Shadowing and discoloration beneath the eyes." },
    wrinkle: { name: "Wrinkles", description: "Fine lines and wrinkles around expressive areas." },
    moisture: { name: "Hydration", description: "Visible signs of moisture and suppleness." },
    radiance: { name: "Radiance", description: "The luminosity and natural glow of your complexion." },
    oiliness: { name: "Oiliness", description: "Shine and visible oil, often concentrated in the T-zone." },
  },

  regions: {
    whole: "Full face",
    forehead: "Forehead",
    nose: "Nose",
    cheek: "Cheeks",
    glabellar: "Between brows",
    crowfeet: "Crow's feet",
    periocular: "Around eyes",
    nasolabial: "Smile lines",
    marionette: "Marionette lines",
    t_zone: "T-zone",
    u_zone: "U-zone",
  },

  home: {
    hero: {
      eyebrow: "AI Skin Analysis",
      titleLine1: "Your Skin,",
      titleLine2: "Understood.",
      text: "Discover your skin's condition through intelligent AI analysis. Understand what your skin needs.",
      secondaryCta: "Discover LETAFÉ",
      portraitAlt: "Portrait of a woman with natural skin, shown with a facial analysis overlay",
      stats: [
        { value: "8", label: "Skin concerns" },
        { value: "1", label: "Photo needed" },
        { value: "0", label: "Sign-up required" },
      ],
    },
    scan: {
      scan: { region: "Full face", label: "Mapping landmarks" },
      forehead: { region: "Forehead", label: "Texture & fine lines" },
      eyes: { region: "Eye area", label: "Dark circles & lines" },
      cheeks: { region: "Cheeks", label: "Pores & texture" },
      jaw: { region: "Jawline", label: "Contour mapping" },
    },
    intro: {
      eyebrow: "Discover LETAFÉ",
      statementBefore:
        "LETAFÉ reads the subtle details of your skin — its texture, tone, hydration and more — and turns a single photo into a ",
      statementEmphasis: "clear, structured picture",
      statementAfter: " of its condition.",
      text: "Powered by an advanced AI skin analysis engine, every result is returned exactly as it is measured — no guesswork, no invented numbers. Just a calm, considered view of your skin.",
      facts: [
        { value: "8", label: "Skin concerns", text: "Evaluated in every analysis" },
        { value: "3", label: "Ways to view", text: "Original, heatmap and mask" },
        { value: "1", label: "Photo", text: "A clear, front-facing selfie" },
        { value: "0", label: "Accounts", text: "No sign-up, no profile" },
      ],
    },
    experience: {
      eyebrow: "The analysis experience",
      title: "See your skin,",
      titleEmphasis: "area by area.",
      text: "Your results arrive as a refined report: clear scores for each concern, paired with visual maps that show where on your face each one appears.",
      mapCaption: "Skin map · Illustration",
      regionsLabel: "Facial regions",
      regions: { forehead: "Forehead", underEye: "Under-eye", cheeks: "Cheeks", tZone: "T-zone" },
      features: [
        {
          title: "A complete overview",
          text: "An overall skin score and an estimated skin age summarize your analysis at a glance.",
        },
        {
          title: "Concern by concern",
          text: "Eight concerns, each scored from 1 to 100 — where higher means healthier-looking skin.",
        },
        {
          title: "Visual skin maps",
          text: "Heatmaps and masks reveal exactly where each concern appears, area by area.",
        },
      ],
    },
    concerns: {
      eyebrow: "What we analyze",
      title: "Eight concerns.",
      titleEmphasis: "One clear view.",
      text: "Each concern receives its own score and visual map, so you can understand not just how your skin is doing — but where.",
      summaryTitle: "Overall score & skin age",
      summaryText:
        "Alongside individual concerns, your report includes an overall skin score and an estimated skin age — a simple summary of the full analysis.",
      startAnalysis: "Start Analysis",
    },
    process: {
      eyebrow: "How it works",
      title: "Three steps to",
      titleEmphasis: "clarity.",
      text: "From photo to personal skin report — simple, private and considered.",
      step: "Step",
      steps: [
        { title: "Upload Your Photo", text: "Take or choose a clear, front-facing selfie in even, natural light." },
        {
          title: "AI Skin Analysis",
          text: "Our AI evaluates your skin across eight concerns and maps each facial area.",
        },
        {
          title: "Discover Your Results",
          text: "Explore your scores, skin age and visual maps in a refined, personal report.",
        },
      ],
    },
    cta: {
      eyebrow: "Begin your analysis",
      title: "See your skin with",
      titleEmphasis: "new clarity.",
      text: "One photo. A considered, structured view of your skin — in a few quiet moments.",
      about: "About LETAFÉ",
    },
  },

  about: {
    hero: {
      eyebrow: "About LETAFÉ",
      title: "Clarity,",
      titleEmphasis: "for your skin.",
      text: "LETAFÉ is an AI-powered cosmetic skin analysis platform. We believe understanding your skin should feel as considered as caring for it — precise, private and beautifully clear.",
      portraitAlt: "Portrait of a woman with natural, uncovered skin",
      figure: "Fig. 01 — Facial regions",
      figureCaption: "Eight concerns, read region by region.",
      markers: { forehead: "Forehead", eyes: "Eye area", cheeks: "Cheeks", jaw: "Jawline" },
      indexTitle: "Analysis index",
    },
    principles: [
      {
        title: "Measured, not guessed",
        text: "Every score and map comes straight from the analysis. We never estimate, adjust or invent results.",
      },
      {
        title: "Private by design",
        text: "No accounts and no database. Your photo is used only to run the analysis you ask for.",
      },
      {
        title: "Cosmetic, not clinical",
        text: "LETAFÉ describes visible skin characteristics. It is not a medical device and does not diagnose.",
      },
    ],
    how: {
      eyebrow: "How it works",
      title: "From photo to",
      titleEmphasis: "understanding.",
      text: "AI-powered cosmetic skin analysis, explained simply.",
      steps: [
        {
          title: "Your photo",
          text: "You upload a single, front-facing selfie. Before anything is sent, you review our privacy notice and give your explicit consent.",
        },
        {
          title: "Facial mapping",
          text: "The AI locates your face and identifies key areas — forehead, cheeks, the under-eye area, the T-zone and more.",
        },
        {
          title: "Concern analysis",
          text: "Each area is evaluated for visible characteristics such as texture, pores, redness, hydration and radiance.",
        },
        {
          title: "Your report",
          text: "Results return as scores from 1 to 100 for each concern, an overall score, an estimated skin age and visual maps.",
        },
      ],
    },
    learn: {
      eyebrow: "Your results",
      title: "What you",
      titleEmphasis: "can learn.",
      items: [
        "An overall skin score summarizing the full analysis",
        "An estimated skin age based on visible characteristics",
        "Individual scores for eight cosmetic skin concerns",
        "Region-level detail where available, such as forehead or cheeks",
        "Heatmap and mask overlays showing where each concern appears",
      ],
      whyTitle: "Why visual skin maps matter",
      whyText:
        "A score tells you how a concern measures; a map shows where it appears. Together they turn a general impression into something clear and comparable — and make it easier to talk about your routine with skincare professionals.",
    },
    cta: {
      title: "Ready to see your skin with",
      titleEmphasis: "new clarity?",
    },
  },

  analyze: {
    eyebrow: "Skin Analysis",
    title: "Analyze",
    titleEmphasis: "your skin.",
    text: "Upload a clear, front-facing photo. In a few moments, you'll receive a structured view of your skin's condition.",
    requirements: {
      title: "Photo requirements",
      text: "For the most accurate analysis, follow these guidelines.",
      items: [
        { title: "Face the camera", text: "Look straight ahead with a neutral expression." },
        { title: "Fill the frame", text: "Your face should cover most of the photo's width." },
        { title: "Even, bright light", text: "Soft daylight works best — avoid harsh shadows." },
        { title: "Nothing in the way", text: "Remove glasses and keep hair away from your face." },
      ],
    },
    privacyNote:
      "LETAFÉ doesn't store your photo. It is sent to our analysis partner solely to run your skin analysis. Please read the {privacyLink}.",
    privacyLink: "Privacy Notice",
    consent: "I consent to my photo being sent to YouCam (Perfect Corp., USA) for skin analysis.",
    start: "Start Skin Analysis",
    upload: "Upload a Photo",
    hintNoPhoto: "Add a photo to begin.",
    hintNoConsent: "Please confirm your consent to continue.",
    hintReady: "Ready when you are.",
    loading: {
      status: "Analysis in progress",
      title: "Reading your skin…",
      text: "This usually takes a few moments. Please keep this page open.",
      steps: [
        "Mapping facial regions",
        "Analyzing skin texture",
        "Detecting skin concerns",
        "Generating visual overlays",
      ],
      badge: "Analyzing",
    },
    error: {
      title: "We couldn't complete this analysis",
      tryAnother: "Try another photo",
      retry: "Retry",
    },
    stage: {
      photoAlt: "Your uploaded photo",
      replace: "Replace photo",
      remove: "Remove photo",
      drop: "Drop your photo here",
      release: "Release to upload",
      or: "or",
      browse: "browse your files",
      formats: "JPG, PNG or WebP",
    },
  },

  errors: {
    unsupportedFormat: "This photo format isn't supported here. Please use a JPG or PNG.",
    tooSmall: "This photo is too small ({width}×{height}). Use one that's at least {min}px on its short side.",
    unreadable: "Couldn't read this photo.",
    startFailed: "The analysis couldn't be started. Please try again.",
    rateLimited: "Too many requests right now. Please wait a moment and try again.",
    network: "Network error — please check your connection and try again.",
    lostConnection: "Lost connection while waiting for results. Please try again.",
    incomplete: "The analysis didn't complete. Please try another photo.",
    noResponse: "The analysis service didn't respond. Please try again.",
    timeout: "The analysis is taking longer than expected. Please try again.",
    engine: {
      error_src_face_too_small:
        "Your face needs to fill more of the frame — at least 60% of the photo's width. Try a closer, front-facing shot.",
      error_src_face_out_of_bound: "Part of your face is outside the frame. Center your face and try again.",
      error_lighting_dark: "The photo is too dark. Try again in even, bright light.",
      error_below_min_image_size: "The photo resolution is too small.",
      error_exceed_max_image_size: "The photo resolution is too large.",
      error_no_face: "No face was detected in this photo.",
      error_pose: "Please look straight into the camera.",
      error_face_parsing: "The face couldn't be read clearly. Try a sharper photo.",
      CreditInsufficiency: "The analysis service is temporarily unavailable. Please try again later.",
    },
  },

  results: {
    eyebrow: "Your skin report",
    title: "Analysis",
    titleEmphasis: "complete.",
    completedIn: "Completed in {seconds}s",
    concernsAnalyzed: "{count} concerns analyzed",
    newAnalysis: "New Analysis",
    emptyTitle: "No results were returned",
    emptyText:
      "The analysis finished, but no skin measurements came back for this photo. Please try again with a clear, well-lit, front-facing photo.",
    tryAgain: "Try Again",
    overall: "Overall skin score",
    skinAge: "Skin age",
    years: "years",
    skinAgeNote: "Estimated from visible skin characteristics.",
    glance: "At a glance",
    highest: "Highest score",
    lowest: "Lowest score",
    views: { original: "Original", heatmap: "Heatmap", mask: "Mask" },
    viewLabel: "Photo view",
    photoAlt: "Your analyzed photo",
    noMap: "No visual map for this selection",
    chooseConcern: "Choose a skin concern",
    concernsTitle: "Skin concerns",
    scoreRange: "Score · 1–100",
    byArea: "By area",
    footnote: "Higher scores indicate healthier-looking skin. Select a concern to view its visual map.",
    disclaimer:
      "These results are a cosmetic skin analysis for informational purposes only. They are not a medical diagnosis and do not replace advice from a dermatologist or healthcare professional.",
  },

  share: {
    sectionEyebrow: "Share",
    sectionTitle: "Share your results",
    sectionText:
      "Create a beautifully designed summary of your analysis for Instagram, WhatsApp or email. Your photo is never included.",
    button: "Share Results",
    dialogTitle: "Share your results",
    dialogText: "Your photo is not included — only your scores.",
    preview: "Preview of your shareable result image",
    generating: "Preparing your image…",
    imageFailed: "The image couldn't be created in this browser. You can still copy and share the message.",
    format: "Format",
    formats: { post: "Post · 4:5", story: "Story · 9:16" },
    include: "Shown on the image",
    shareTo: "Share to",
    platforms: {
      whatsapp: "WhatsApp",
      whatsappStatus: "WhatsApp Status",
      instagramStory: "Instagram Story",
      instagramPost: "Instagram Post",
      email: "Email",
      more: "More",
    },
    messageLabel: "Your message",
    copyMessage: "Copy message",
    copyLink: "Copy link",
    download: "Download image",
    copied: "Copied",
    // Status messages after an action.
    status: {
      shared: "Shared.",
      messageCopied: "Message copied to your clipboard.",
      linkCopied: "Link copied to your clipboard.",
      downloaded: "Image downloaded.",
      copyFailed: "Couldn't copy automatically — select the text and copy it manually.",
      whatsappOpened: "WhatsApp opened with your message. Add the image from your downloads if you'd like to include it.",
      readyForInstagramStory:
        "Story image downloaded and caption copied. Open Instagram, create a new Story and choose the image.",
      readyForInstagramPost:
        "Post image downloaded and caption copied. Open Instagram, create a new post and paste the caption.",
      readyForWhatsappStatus:
        "Status image downloaded and message copied. Open WhatsApp, go to Updates and add the image to your status.",
      emailOpened: "Your email app was opened with the message. To include the image, attach it from below.",
      attachImage: "Attach image",
      downloadToAttach: "Download image to attach",
    },
    // Text drawn on the generated image.
    image: {
      report: "Skin Analysis Report",
      heading: "My Skin Analysis",
      overall: "Overall skin score",
      skinAge: "Skin age",
      years: "years",
      concerns: "Skin concerns · 1–100",
      disclaimer: "Cosmetic skin analysis. Not a medical diagnosis.",
    },
    // Ready-to-copy message. Lines with missing values are left out automatically.
    message: {
      intro: "I just analyzed my skin with LETAFÉ!",
      score: "My skin score: {score}/100",
      age: "My skin age: {age}",
      invite: "Analyze your own skin and discover your results:",
      signature: "LETAFÉ — Skin, understood.",
    },
    emailSubject: "My LETAFÉ skin analysis",
    fileName: "letafe-skin-analysis",
  },

  privacy: {
    eyebrow: "Privacy",
    title: "Privacy Notice",
    intro: "Your photo is personal. Here is exactly how LETAFÉ handles it — in plain language.",
    lastUpdated: "Last updated: {date}",
    updatedDate: "November 27, 2026",
    alsoAvailable: "Also available in",
    highlights: [
      {
        title: "Photo processing",
        text: "Your photo is used only to run the skin analysis you request and to show you its results.",
      },
      {
        title: "Your consent",
        text: "Nothing is sent for analysis until you read this notice and give your explicit consent.",
      },
      {
        title: "Personal data",
        text: "We don't ask for your name, email or any account details. Only your photo is analyzed.",
      },
      {
        title: "Data handling",
        text: "LETAFÉ has no database and does not store your photo. It is forwarded to YouCam for analysis.",
      },
    ],
    sections: [
      {
        title: "Data controller",
        body: "{operatorName} — an individual operator; LETAFÉ is not a registered company. {operatorLocation}. Contact: {email} · {linkedin}",
      },
      {
        title: "About this service",
        body: "LETAFÉ is a cosmetic skin analysis service. Nothing is sold, no accounts are created and no cookies, analytics or advertising trackers are used. Small values in your browser's session storage only remember your language and that you have already seen the opening animation.",
      },
      {
        title: "What data is processed?",
        body: "The face photo you upload and the analysis results for it: concern scores, an overall score, an estimated skin age and visual overlay images. Before upload, your browser resizes the photo and re-encodes it as a JPEG, which removes embedded metadata such as camera details or location. No name, email or other personal information is requested.",
      },
      {
        title: "Purpose and legal basis",
        body: "Your photo is processed only to run the skin analysis you request and show you the result, based on the explicit consent you give before analyzing.",
      },
      {
        title: "Service providers",
        body: "The analysis is performed by Perfect Corp. (YouCam) through its AI Skin Analysis API. The site is hosted on Vercel, which relays your photo to YouCam. When your results are shown, the overlay images are loaded by your browser directly from YouCam's servers. Like any web host, Vercel may process technical data such as your IP address in server logs to deliver and secure the site.",
      },
      {
        title: "International transfer",
        body: "To run the analysis, your photo is sent to servers operated by Perfect Corp. (YouCam) in the USA. The site is hosted on Vercel infrastructure in the USA, and the photo passes through it. This transfer is based on your explicit consent. See YouCam's terms: {youcamPolicy}.",
      },
      {
        title: "Retention",
        body: "This site has no database; your photo is only processed while your analysis request runs and is forwarded to YouCam. Your results are kept only in your open browser tab and disappear when you start a new analysis or close the page. Under its own privacy policy, YouCam generally retains data for 30 days after each session.",
      },
      {
        title: "Sharing your results",
        body: "If you choose to share your results, the share image is created entirely in your browser and contains only your scores — never your photo. Nothing is sent to LETAFÉ; the image and message go only where you choose to share them.",
      },
      {
        title: "Security",
        body: "Connections to the site and to YouCam use encrypted HTTPS. The credentials used to access the analysis service are kept on the server and are never sent to your browser.",
      },
      {
        title: "Not medical",
        body: "Results are a cosmetic skin analysis and are not a medical diagnosis, treatment or medical advice.",
      },
      {
        title: "Your rights",
        body: "You can ask whether your data is processed, request information, correction or deletion, and object to processing. You can withdraw your consent at any time. Contact: {email}",
      },
    ],
    youcamPolicy: "YouCam API Privacy Policy",
    footnote:
      "This notice describes how the service currently works and may be updated as the service evolves. Any changes will be reflected on this page with a new date.",
  },
};

export type Dictionary = typeof en;
export default en;
