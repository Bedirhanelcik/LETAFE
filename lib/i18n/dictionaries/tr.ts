import type { Dictionary } from "./en";

const tr: Dictionary = {
  meta: {
    home: {
      title: "LETAFÉ — Cildinizi Anlayın.",
      description:
        "LETAFÉ, yapay zekâ destekli premium bir cilt analizi platformudur. Tek bir fotoğrafla cildinizin dokusunu, gözeneklerini, kızarıklığını, nemini ve daha fazlasını keşfedin.",
    },
    about: {
      title: "Hakkımızda — LETAFÉ",
      description:
        "LETAFÉ, yapay zekâ destekli kozmetik bir cilt analizi platformudur. Analizin nasıl çalıştığını ve sonuçlarınızın size neler anlatabileceğini keşfedin.",
    },
    analyze: {
      title: "Cildini Analiz Et — LETAFÉ",
      description:
        "Net, karşıdan çekilmiş bir fotoğraf yükleyin ve cildinizin yapay zekâ ile hazırlanmış analizini alın: genel skor, cilt yaşı ve görsel haritalarıyla sekiz cilt endişesi.",
    },
    privacy: {
      title: "Aydınlatma Metni — LETAFÉ",
      description: "LETAFÉ'nin kozmetik cilt analizi için yüklediğiniz fotoğrafı nasıl işlediğini öğrenin.",
    },
  },

  common: {
    analyzeMySkin: "Cildimi Analiz Et",
    skipToContent: "İçeriğe geç",
    disclaimerShort: "Kozmetik cilt analizi · Tıbbi teşhis değildir",
    language: "Dil",
    close: "Kapat",
  },

  nav: {
    home: "Ana Sayfa",
    about: "Hakkımızda",
    analyze: "Analiz",
    mainLabel: "Ana menü",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    homeLabel: "LETAFÉ ana sayfa",
  },

  footer: {
    tagline: "Akıllı kozmetik cilt analizi. Tek bir fotoğrafla cildinize daha net bir bakış.",
    promo: {
      title: "Vücut değerlerini keşfet.",
      text: "Vücut yağ oranını, günlük kalori ve makro ihtiyacını, BMI ve BMR değerlerini saniyeler içinde hesapla. Üstelik kayıt olmadan.",
      cta: "KALORİCİ'yi Keşfet",
      logoAlt: "KALORİCİ logosu",
      newTab: "(yeni sekmede açılır)",
    },
    product: "Ürün",
    company: "Kurumsal",
    whatWeAnalyze: "Neleri Analiz Ediyoruz",
    howItWorks: "Nasıl Çalışır",
    aboutLetafe: "LETAFÉ Hakkında",
    privacyNotice: "Aydınlatma Metni",
    rights: "© 2026 LETAFÉ. Tüm hakları saklıdır.",
    disclaimer:
      "LETAFÉ yalnızca bilgilendirme amaçlı kozmetik cilt analizi sunar. Tıbbi bir cihaz değildir; tıbbi teşhis, tedavi veya tavsiye sağlamaz.",
  },

  concerns: {
    texture: { name: "Doku", description: "Cilt yüzeyinizin ne kadar pürüzsüz ve düzgün göründüğü." },
    pore: { name: "Gözenekler", description: "Gözeneklerin yüzün farklı bölgelerinde ne kadar belirgin olduğu." },
    redness: { name: "Kızarıklık", description: "Belirgin kızarıklık ve ton eşitsizliği olan bölgeler." },
    dark_circle: { name: "Göz Altı Halkaları", description: "Göz altındaki gölgelenme ve renk değişimi." },
    wrinkle: { name: "Kırışıklıklar", description: "Mimik bölgelerindeki ince çizgiler ve kırışıklıklar." },
    moisture: { name: "Nem", description: "Cildin nem ve esneklik görünümü." },
    radiance: { name: "Işıltı", description: "Cildinizin aydınlığı ve doğal parlaklığı." },
    oiliness: { name: "Yağlanma", description: "Çoğunlukla T bölgesinde yoğunlaşan parlama ve yağlanma." },
  },

  regions: {
    whole: "Tüm yüz",
    forehead: "Alın",
    nose: "Burun",
    cheek: "Yanaklar",
    glabellar: "Kaş arası",
    crowfeet: "Kaz ayakları",
    periocular: "Göz çevresi",
    nasolabial: "Gülme çizgileri",
    marionette: "Marionette çizgileri",
    t_zone: "T bölgesi",
    u_zone: "U bölgesi",
  },

  home: {
    hero: {
      eyebrow: "Yapay Zekâ ile Cilt Analizi",
      titleLine1: "Cildinizi",
      titleLine2: "Anlayın.",
      text: "Akıllı yapay zekâ analiziyle cildinizin durumunu keşfedin. Cildinizin neye ihtiyaç duyduğunu anlayın.",
      secondaryCta: "LETAFÉ'yi Keşfet",
      portraitAlt: "Yüz analizi katmanıyla gösterilen, doğal cilde sahip bir kadın portresi",
      stats: [
        { value: "8", label: "Cilt endişesi" },
        { value: "1", label: "Fotoğraf yeterli" },
        { value: "0", label: "Üyelik gerekmez" },
      ],
    },
    scan: {
      scan: { region: "Tüm yüz", label: "Yüz noktaları haritalanıyor" },
      forehead: { region: "Alın", label: "Doku ve ince çizgiler" },
      eyes: { region: "Göz çevresi", label: "Halkalar ve çizgiler" },
      cheeks: { region: "Yanaklar", label: "Gözenek ve doku" },
      jaw: { region: "Çene hattı", label: "Kontur haritalama" },
    },
    intro: {
      eyebrow: "LETAFÉ'yi Keşfedin",
      statementBefore:
        "LETAFÉ, cildinizin dokusu, tonu, nemi ve daha fazlası gibi ince ayrıntılarını okur ve tek bir fotoğrafı cildinizin durumuna dair ",
      statementEmphasis: "net ve düzenli bir tabloya",
      statementAfter: " dönüştürür.",
      text: "Gelişmiş bir yapay zekâ cilt analizi altyapısıyla her sonuç ölçüldüğü haliyle sunulur — tahmin yok, uydurulmuş rakam yok. Yalnızca cildinize sakin ve özenli bir bakış.",
      facts: [
        { value: "8", label: "Cilt endişesi", text: "Her analizde değerlendirilir" },
        { value: "3", label: "Görünüm", text: "Orijinal, ısı haritası ve maske" },
        { value: "1", label: "Fotoğraf", text: "Net, karşıdan çekilmiş bir selfie" },
        { value: "0", label: "Hesap", text: "Üyelik yok, profil yok" },
      ],
    },
    experience: {
      eyebrow: "Analiz deneyimi",
      title: "Cildinizi",
      titleEmphasis: "bölge bölge görün.",
      text: "Sonuçlarınız özenle hazırlanmış bir rapor olarak gelir: her endişe için net skorlar ve her birinin yüzünüzde nerede göründüğünü gösteren görsel haritalar.",
      mapCaption: "Cilt haritası · Görsel örnek",
      regionsLabel: "Yüz bölgeleri",
      regions: { forehead: "Alın", underEye: "Göz altı", cheeks: "Yanaklar", tZone: "T bölgesi" },
      features: [
        {
          title: "Bütünsel bir bakış",
          text: "Genel cilt skoru ve tahmini cilt yaşı, analizinizi tek bakışta özetler.",
        },
        {
          title: "Endişe endişe",
          text: "Sekiz endişenin her biri 1 ile 100 arasında puanlanır — yüksek skor, daha sağlıklı görünen cilt demektir.",
        },
        {
          title: "Görsel cilt haritaları",
          text: "Isı haritaları ve maskeler her endişenin tam olarak nerede göründüğünü bölge bölge gösterir.",
        },
      ],
    },
    concerns: {
      eyebrow: "Neleri analiz ediyoruz",
      title: "Sekiz endişe.",
      titleEmphasis: "Tek net bakış.",
      text: "Her endişe kendi skorunu ve görsel haritasını alır; böylece cildinizin yalnızca nasıl olduğunu değil, nerede neye ihtiyaç duyduğunu da anlarsınız.",
      summaryTitle: "Genel skor ve cilt yaşı",
      summaryText:
        "Raporunuz, tek tek endişelerin yanında genel bir cilt skoru ve tahmini bir cilt yaşı da içerir — tüm analizin sade bir özeti.",
      startAnalysis: "Analize Başla",
    },
    process: {
      eyebrow: "Nasıl çalışır",
      title: "Netliğe giden",
      titleEmphasis: "üç adım.",
      text: "Fotoğraftan kişisel cilt raporuna — sade, gizli ve özenli.",
      step: "Adım",
      steps: [
        {
          title: "Fotoğrafınızı Yükleyin",
          text: "Eşit ve doğal ışıkta, karşıdan çekilmiş net bir selfie çekin ya da seçin.",
        },
        {
          title: "Yapay Zekâ Analizi",
          text: "Yapay zekâmız cildinizi sekiz endişe üzerinden değerlendirir ve her yüz bölgesini haritalar.",
        },
        {
          title: "Sonuçlarınızı Keşfedin",
          text: "Skorlarınızı, cilt yaşınızı ve görsel haritalarınızı özenle hazırlanmış kişisel bir raporda inceleyin.",
        },
      ],
    },
    cta: {
      eyebrow: "Analizinize başlayın",
      title: "Cildinize",
      titleEmphasis: "yeni bir netlikle bakın.",
      text: "Tek bir fotoğraf. Birkaç sakin anda cildinize özenli ve düzenli bir bakış.",
      about: "LETAFÉ Hakkında",
    },
  },

  about: {
    hero: {
      eyebrow: "LETAFÉ Hakkında",
      title: "Cildiniz için",
      titleEmphasis: "netlik.",
      text: "LETAFÉ, yapay zekâ destekli kozmetik bir cilt analizi platformudur. Cildinizi anlamanın da ona özen göstermek kadar düşünülmüş olması gerektiğine inanıyoruz — hassas, gizli ve son derece net.",
      portraitAlt: "Doğal, makyajsız cilde sahip bir kadın portresi",
      figure: "Şekil 01 — Yüz bölgeleri",
      figureCaption: "Sekiz endişe, bölge bölge okunur.",
      markers: { forehead: "Alın", eyes: "Göz çevresi", cheeks: "Yanaklar", jaw: "Çene hattı" },
      indexTitle: "Analiz dizini",
    },
    principles: [
      {
        title: "Tahmin değil, ölçüm",
        text: "Her skor ve harita doğrudan analizden gelir. Sonuçları asla tahmin etmez, değiştirmez veya uydurmayız.",
      },
      {
        title: "Gizlilik odaklı tasarım",
        text: "Hesap yok, veritabanı yok. Fotoğrafınız yalnızca talep ettiğiniz analiz için kullanılır.",
      },
      {
        title: "Klinik değil, kozmetik",
        text: "LETAFÉ cildin görünen özelliklerini tanımlar. Tıbbi bir cihaz değildir ve teşhis koymaz.",
      },
    ],
    how: {
      eyebrow: "Nasıl çalışır",
      title: "Fotoğraftan",
      titleEmphasis: "anlamaya.",
      text: "Yapay zekâ destekli kozmetik cilt analizi, sade bir dille.",
      steps: [
        {
          title: "Fotoğrafınız",
          text: "Karşıdan çekilmiş tek bir selfie yüklersiniz. Hiçbir şey gönderilmeden önce aydınlatma metnimizi okur ve açık rızanızı verirsiniz.",
        },
        {
          title: "Yüz haritalama",
          text: "Yapay zekâ yüzünüzü bulur ve alın, yanaklar, göz altı, T bölgesi gibi temel alanları belirler.",
        },
        {
          title: "Endişe analizi",
          text: "Her bölge doku, gözenekler, kızarıklık, nem ve ışıltı gibi görünen özellikler açısından değerlendirilir.",
        },
        {
          title: "Raporunuz",
          text: "Sonuçlar her endişe için 1–100 arası skorlar, genel bir skor, tahmini cilt yaşı ve görsel haritalar olarak gelir.",
        },
      ],
    },
    learn: {
      eyebrow: "Sonuçlarınız",
      title: "Neler",
      titleEmphasis: "öğrenebilirsiniz.",
      items: [
        "Tüm analizi özetleyen genel bir cilt skoru",
        "Görünen özelliklere dayalı tahmini bir cilt yaşı",
        "Sekiz kozmetik cilt endişesi için ayrı skorlar",
        "Mümkün olduğunda alın veya yanaklar gibi bölge bazında ayrıntı",
        "Her endişenin nerede göründüğünü gösteren ısı haritası ve maske katmanları",
      ],
      whyTitle: "Görsel cilt haritaları neden önemli",
      whyText:
        "Skor bir endişenin ne ölçüde olduğunu, harita ise nerede göründüğünü anlatır. Birlikte genel bir izlenimi net ve karşılaştırılabilir bir bilgiye dönüştürür; cilt bakım rutininizi uzmanlarla konuşmayı da kolaylaştırır.",
    },
    cta: {
      title: "Cildinize yeni bir",
      titleEmphasis: "netlikle bakmaya hazır mısınız?",
    },
  },

  analyze: {
    eyebrow: "Cilt Analizi",
    title: "Cildinizi",
    titleEmphasis: "analiz edin.",
    text: "Net, karşıdan çekilmiş bir fotoğraf yükleyin. Kısa süre içinde cildinizin durumuna dair düzenli bir görünüm alacaksınız.",
    requirements: {
      title: "Fotoğraf koşulları",
      text: "En doğru analiz için bu önerilere dikkat edin.",
      items: [
        { title: "Kameraya bakın", text: "Doğal bir ifadeyle doğrudan karşıya bakın." },
        { title: "Kadrajı doldurun", text: "Yüzünüz fotoğraf genişliğinin büyük bölümünü kaplamalı." },
        { title: "Eşit ve parlak ışık", text: "Yumuşak gün ışığı en iyisidir — sert gölgelerden kaçının." },
        { title: "Engel olmasın", text: "Gözlüğünüzü çıkarın ve saçlarınızı yüzünüzden uzak tutun." },
      ],
    },
    privacyNote:
      "LETAFÉ fotoğrafınızı saklamaz. Fotoğrafınız yalnızca cilt analizinizi yapmak için analiz ortağımıza gönderilir. Lütfen {privacyLink} okuyun.",
    privacyLink: "Aydınlatma Metni'ni",
    consent:
      "Fotoğrafımın cilt analizi yapılması amacıyla YouCam'e (Perfect Corp., ABD) gönderilmesine açık rıza veriyorum.",
    start: "Cilt Analizini Başlat",
    upload: "Fotoğraf Yükle",
    hintNoPhoto: "Başlamak için bir fotoğraf ekleyin.",
    hintNoConsent: "Devam etmek için lütfen açık rızanızı onaylayın.",
    hintReady: "Hazır olduğunuzda başlayabilirsiniz.",
    loading: {
      status: "Analiz sürüyor",
      title: "Cildiniz okunuyor…",
      text: "Bu genellikle birkaç saniye sürer. Lütfen bu sayfayı açık tutun.",
      steps: [
        "Yüz bölgeleri haritalanıyor",
        "Cilt dokusu analiz ediliyor",
        "Cilt endişeleri tespit ediliyor",
        "Görsel katmanlar oluşturuluyor",
      ],
      badge: "Analiz ediliyor",
    },
    error: {
      title: "Bu analizi tamamlayamadık",
      tryAnother: "Başka bir fotoğraf dene",
      retry: "Tekrar dene",
    },
    stage: {
      photoAlt: "Yüklediğiniz fotoğraf",
      replace: "Fotoğrafı değiştir",
      remove: "Fotoğrafı kaldır",
      drop: "Fotoğrafınızı buraya bırakın",
      release: "Yüklemek için bırakın",
      or: "veya",
      browse: "dosyalarınıza göz atın",
      formats: "JPG, PNG veya WebP",
    },
  },

  errors: {
    unsupportedFormat: "Bu fotoğraf biçimi desteklenmiyor. Lütfen JPG veya PNG kullanın.",
    tooSmall:
      "Bu fotoğraf çok küçük ({width}×{height}). Kısa kenarı en az {min}px olan bir fotoğraf kullanın.",
    unreadable: "Bu fotoğraf okunamadı.",
    startFailed: "Analiz başlatılamadı. Lütfen tekrar deneyin.",
    rateLimited: "Şu anda çok fazla istek var. Lütfen biraz bekleyip tekrar deneyin.",
    network: "Bağlantı hatası — lütfen internet bağlantınızı kontrol edip tekrar deneyin.",
    lostConnection: "Sonuçlar beklenirken bağlantı koptu. Lütfen tekrar deneyin.",
    incomplete: "Analiz tamamlanamadı. Lütfen başka bir fotoğraf deneyin.",
    noResponse: "Analiz hizmeti yanıt vermedi. Lütfen tekrar deneyin.",
    timeout: "Analiz beklenenden uzun sürüyor. Lütfen tekrar deneyin.",
    engine: {
      error_src_face_too_small:
        "Yüzünüz kadrajı daha fazla doldurmalı — fotoğraf genişliğinin en az %60'ı. Daha yakından, karşıdan çekilmiş bir fotoğraf deneyin.",
      error_src_face_out_of_bound: "Yüzünüzün bir kısmı kadrajın dışında. Yüzünüzü ortalayıp tekrar deneyin.",
      error_lighting_dark: "Fotoğraf çok karanlık. Eşit ve parlak ışıkta tekrar deneyin.",
      error_below_min_image_size: "Fotoğrafın çözünürlüğü çok düşük.",
      error_exceed_max_image_size: "Fotoğrafın çözünürlüğü çok yüksek.",
      error_no_face: "Bu fotoğrafta yüz algılanamadı.",
      error_pose: "Lütfen doğrudan kameraya bakın.",
      error_face_parsing: "Yüz net okunamadı. Daha net bir fotoğraf deneyin.",
      CreditInsufficiency: "Analiz hizmeti geçici olarak kullanılamıyor. Lütfen daha sonra tekrar deneyin.",
    },
  },

  results: {
    eyebrow: "Cilt raporunuz",
    title: "Analiz",
    titleEmphasis: "tamamlandı.",
    completedIn: "{seconds} sn'de tamamlandı",
    concernsAnalyzed: "{count} endişe analiz edildi",
    newAnalysis: "Yeni Analiz",
    emptyTitle: "Sonuç alınamadı",
    emptyText:
      "Analiz tamamlandı ancak bu fotoğraf için cilt ölçümü dönmedi. Lütfen net, iyi aydınlatılmış ve karşıdan çekilmiş bir fotoğrafla tekrar deneyin.",
    tryAgain: "Tekrar Dene",
    overall: "Genel cilt skoru",
    skinAge: "Cilt yaşı",
    years: "yaş",
    skinAgeNote: "Cildin görünen özelliklerinden tahmin edilmiştir.",
    glance: "Bir bakışta",
    highest: "En yüksek skor",
    lowest: "En düşük skor",
    views: { original: "Orijinal", heatmap: "Isı haritası", mask: "Maske" },
    viewLabel: "Fotoğraf görünümü",
    photoAlt: "Analiz edilen fotoğrafınız",
    noMap: "Bu seçim için görsel harita yok",
    chooseConcern: "Bir cilt endişesi seçin",
    concernsTitle: "Cilt endişeleri",
    scoreRange: "Skor · 1–100",
    byArea: "Bölgeye göre",
    footnote: "Yüksek skorlar daha sağlıklı görünen cildi ifade eder. Görsel haritasını görmek için bir endişe seçin.",
    disclaimer:
      "Bu sonuçlar yalnızca bilgilendirme amaçlı kozmetik bir cilt analizidir. Tıbbi teşhis değildir ve bir dermatolog ya da sağlık uzmanının tavsiyesinin yerini tutmaz.",
  },

  share: {
    sectionEyebrow: "Paylaş",
    sectionTitle: "Sonuçlarınızı paylaşın",
    sectionText:
      "Analizinizin özenle tasarlanmış bir özetini Instagram, WhatsApp veya e-posta için oluşturun. Fotoğrafınız asla dahil edilmez.",
    button: "Sonuçları Paylaş",
    dialogTitle: "Sonuçlarınızı paylaşın",
    dialogText: "Fotoğrafınız dahil edilmez — yalnızca skorlarınız.",
    preview: "Paylaşılabilir sonuç görselinizin önizlemesi",
    generating: "Görseliniz hazırlanıyor…",
    imageFailed: "Görsel bu tarayıcıda oluşturulamadı. Mesajı yine de kopyalayıp paylaşabilirsiniz.",
    format: "Format",
    formats: { post: "Gönderi · 4:5", story: "Hikâye · 9:16" },
    include: "Görselde gösterilenler",
    shareTo: "Paylaş",
    platforms: {
      whatsapp: "WhatsApp",
      whatsappStatus: "WhatsApp Durum",
      instagramStory: "Instagram Hikâye",
      instagramPost: "Instagram Gönderi",
      email: "E-posta",
      more: "Diğer",
    },
    messageLabel: "Mesajınız",
    copyMessage: "Mesajı kopyala",
    copyLink: "Bağlantıyı kopyala",
    download: "Görseli indir",
    copied: "Kopyalandı",
    status: {
      shared: "Paylaşıldı.",
      messageCopied: "Mesaj panoya kopyalandı.",
      linkCopied: "Bağlantı panoya kopyalandı.",
      downloaded: "Görsel indirildi.",
      copyFailed: "Otomatik kopyalanamadı — metni seçip elle kopyalayın.",
      whatsappOpened:
        "WhatsApp mesajınızla açıldı. Görseli de eklemek isterseniz indirdiğiniz dosyalardan seçebilirsiniz.",
      readyForInstagramStory:
        "Hikâye görseli indirildi ve açıklama kopyalandı. Instagram'ı açın, yeni bir hikâye oluşturun ve görseli seçin.",
      readyForInstagramPost:
        "Gönderi görseli indirildi ve açıklama kopyalandı. Instagram'ı açın, yeni bir gönderi oluşturun ve açıklamayı yapıştırın.",
      readyForWhatsappStatus:
        "Durum görseli indirildi ve mesaj kopyalandı. WhatsApp'ı açın, Güncellemeler sekmesinden görseli durumunuza ekleyin.",
      emailOpened: "E-posta uygulamanız mesajla açıldı. Görseli eklemek için aşağıdan ekleyebilirsiniz.",
      attachImage: "Görseli ekle",
      downloadToAttach: "Eklemek için görseli indir",
    },
    image: {
      report: "Cilt Analizi Raporu",
      heading: "Cilt Analizim",
      overall: "Genel cilt skoru",
      skinAge: "Cilt yaşı",
      years: "yaş",
      concerns: "Cilt endişeleri · 1–100",
      disclaimer: "Kozmetik cilt analizidir. Tıbbi teşhis değildir.",
    },
    message: {
      intro: "LETAFÉ ile cilt analizimi yaptım!",
      score: "Cilt analiz sonucum: {score}/100",
      age: "Cilt yaşım: {age}",
      invite: "Sen de kendi cilt analizini yap ve sonuçlarını keşfet:",
      signature: "LETAFÉ — Skin, understood.",
    },
    emailSubject: "LETAFÉ cilt analizim",
    fileName: "letafe-cilt-analizi",
  },

  privacy: {
    eyebrow: "Gizlilik",
    title: "Aydınlatma Metni",
    intro: "Fotoğrafınız size özeldir. LETAFÉ'nin onu nasıl işlediğini sade bir dille açıklıyoruz.",
    lastUpdated: "Son güncelleme: {date}",
    updatedDate: "27 Kasım 2026",
    alsoAvailable: "Diğer diller",
    highlights: [
      {
        title: "Fotoğrafın işlenmesi",
        text: "Fotoğrafınız yalnızca talep ettiğiniz cilt analizini yapmak ve sonuçlarını size göstermek için kullanılır.",
      },
      {
        title: "Açık rızanız",
        text: "Bu metni okuyup açık rızanızı vermeden hiçbir şey analize gönderilmez.",
      },
      {
        title: "Kişisel veriler",
        text: "Adınızı, e-posta adresinizi veya hesap bilgilerinizi istemiyoruz. Yalnızca fotoğrafınız analiz edilir.",
      },
      {
        title: "Verilerin işlenmesi",
        text: "LETAFÉ'nin bir veritabanı yoktur ve fotoğrafınızı saklamaz. Fotoğraf analiz için YouCam'e iletilir.",
      },
    ],
    sections: [
      {
        title: "Veri sorumlusu",
        body: "{operatorName} — gerçek kişi; LETAFÉ tescilli bir şirket değildir. {operatorLocation}. İletişim: {email} · {linkedin}",
      },
      {
        title: "Bu hizmet nedir?",
        body: "LETAFÉ, kozmetik amaçlı bir cilt analizi hizmetidir. Ürün satışı yapılmaz, hesap açılmaz; çerez, analitik veya reklam takip aracı kullanılmaz. Tarayıcınızın oturum belleğindeki küçük değerler yalnızca dil tercihinizi ve açılış animasyonunu daha önce gördüğünüzü hatırlar.",
      },
      {
        title: "Hangi veriler işlenir?",
        body: "Yüklediğiniz yüz fotoğrafı ve bu fotoğrafa ait analiz sonuçları: endişe skorları, genel skor, tahmini cilt yaşı ve görsel katman görüntüleri. Fotoğrafınız yüklenmeden önce tarayıcınızda yeniden boyutlandırılır ve JPEG olarak yeniden kodlanır; bu işlem kamera bilgisi veya konum gibi gömülü meta verileri kaldırır. Ad, e-posta veya başka bir kişisel bilgi istenmez.",
      },
      {
        title: "Amaç ve hukuki sebep",
        body: "Fotoğrafınız yalnızca talep ettiğiniz cilt analizini yapmak ve sonucu size göstermek amacıyla, analiz öncesinde verdiğiniz açık rızaya dayanılarak işlenir (6698 sayılı KVKK md. 5, 6 ve 9).",
      },
      {
        title: "Hizmet sağlayıcılar",
        body: "Analiz, Perfect Corp. (YouCam) tarafından AI Skin Analysis API'si aracılığıyla yapılır. Site Vercel üzerinde barındırılır ve fotoğrafınızı YouCam'e iletir. Sonuçlarınız gösterilirken görsel katman görüntüleri tarayıcınız tarafından doğrudan YouCam sunucularından yüklenir. Her web barındırma hizmetinde olduğu gibi Vercel, siteyi sunmak ve güvenliğini sağlamak için IP adresiniz gibi teknik verileri sunucu kayıtlarında işleyebilir.",
      },
      {
        title: "Yurt dışına aktarım",
        body: "Analiz için fotoğrafınız Perfect Corp.'a (YouCam) ait, ABD'de bulunan sunuculara gönderilir. Site, ABD merkezli Vercel altyapısında barındırılır ve fotoğraf bu altyapı üzerinden iletilir. Bu aktarım açık rızanıza dayanır. YouCam'in veri işleme koşulları için: {youcamPolicy}.",
      },
      {
        title: "Saklama süresi",
        body: "Bu sitenin bir veritabanı yoktur; fotoğrafınız yalnızca analiz isteği sırasında işlenip YouCam'e iletilir. Sonuçlarınız yalnızca açık tarayıcı sekmenizde tutulur ve yeni bir analiz başlattığınızda veya sayfayı kapattığınızda silinir. YouCam, kendi gizlilik politikasına göre verileri genel olarak her oturumdan sonra 30 gün saklar.",
      },
      {
        title: "Sonuçlarınızı paylaşma",
        body: "Sonuçlarınızı paylaşmayı seçerseniz paylaşım görseli tamamen tarayıcınızda oluşturulur ve yalnızca skorlarınızı içerir — fotoğrafınızı asla içermez. LETAFÉ'ye hiçbir şey gönderilmez; görsel ve mesaj yalnızca sizin seçtiğiniz yerde paylaşılır.",
      },
      {
        title: "Güvenlik",
        body: "Siteye ve YouCam'e yapılan bağlantılar şifreli HTTPS üzerinden gerçekleşir. Analiz hizmetine erişim için kullanılan kimlik bilgileri sunucuda tutulur ve hiçbir zaman tarayıcınıza gönderilmez.",
      },
      {
        title: "Tıbbi değildir",
        body: "Sonuçlar kozmetik amaçlı bir cilt analizidir; tıbbi teşhis, tedavi veya tıbbi tavsiye niteliği taşımaz.",
      },
      {
        title: "Haklarınız",
        body: "KVKK md. 11 kapsamında verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltme, silme ve itiraz etme haklarına sahipsiniz. Açık rızanızı dilediğiniz zaman geri alabilirsiniz. Başvurularınız için: {email}",
      },
    ],
    youcamPolicy: "YouCam API Gizlilik Politikası",
    footnote:
      "Bu metin hizmetin mevcut işleyişini açıklar ve hizmet geliştikçe güncellenebilir. Değişiklikler bu sayfada yeni bir tarihle yansıtılır.",
  },
};

export default tr;
