import type { L } from "@/lib/i18n";

export const nav: { to: string; label: L }[] = [
  { to: "/", label: { en: "Home", ar: "الرئيسية" } },
  { to: "/about", label: { en: "About Us", ar: "من نحن" } },
  { to: "/products", label: { en: "Products", ar: "المنتجات" } },
  { to: "/services", label: { en: "Services", ar: "الخدمات" } },
  { to: "/quality", label: { en: "Quality & Certificates", ar: "الجودة والاعتمادات" } },
  { to: "/media", label: { en: "Media", ar: "المعرض" } },
  { to: "/contact", label: { en: "Contact Us", ar: "تواصل معنا" } },
];

export const company = {
  name: { en: "Alkhazar Fisheries Factory Co.", ar: "شركة مصنع بحر الخزر للأسماك" } as L,
  address: {
    en: "P.O. Box 18250, Aujam Industrial Area, Qatif 31911, Eastern Province, Kingdom of Saudi Arabia",
    ar: "ص.ب 18250، المنطقة الصناعية بالعوجام، القطيف 31911، المنطقة الشرقية، المملكة العربية السعودية",
  } as L,
  web: "www.alkhazar.com",
  tagline: { en: "The way we ‘sea’ food", ar: "طريقتنا في التعامل مع المأكولات البحرية" } as L,
};

export const stats = [
  { n: 75, suffix: "+", label: { en: "Years of experience in the seafood industry", ar: "عاماً من الخبرة في صناعة المأكولات البحرية" } as L },
  { n: 9000000, suffix: "+", label: { en: "Kg of yearly production", ar: "كجم إنتاج سنوي" } as L },
  { n: 110, suffix: "+", label: { en: "Seafood products", ar: "منتج بحري" } as L },
  { n: 4, suffix: "", label: { en: "Production lines", ar: "خطوط إنتاج" } as L },
];

export const capability = [
  { n: 2000, key: { en: "Peeling", ar: "التقشير" } as L },
  { n: 3000, key: { en: "Filleting", ar: "التشريح (الفيليه)" } as L },
  { n: 45000, key: { en: "Freezing", ar: "التجميد" } as L },
];

export const timeline: { year: string; text: L }[] = [
  { year: "1947", text: { en: "Business founded by Hassan Bin Mohammed Kofair", ar: "تأسيس الأعمال على يد حسن بن محمد كفير" } },
  { year: "1990", text: { en: "Establishment of Ali Hassan Kofair Trading Co.", ar: "تأسيس شركة علي حسن كفير التجارية" } },
  { year: "2008", text: { en: "Establishment of Bahr Al Khazar Fisheries Factory Co.", ar: "تأسيس شركة مصنع بحر الخزر للأسماك" } },
  { year: "2020", text: { en: "Establishment of Mejdaf for Seafood Co.", ar: "تأسيس شركة مجداف للمأكولات البحرية" } },
  { year: "2021", text: { en: "Establishment of Tackle Boks Restaurant", ar: "افتتاح مطعم تاكل بوكس" } },
  { year: "2022", text: { en: "Acquisition of Kilo Samak Co.", ar: "الاستحواذ على شركة كيلو سمك" } },
  { year: "2023", text: { en: "Establishment of Kofair Holding Co.", ar: "تأسيس شركة كفير القابضة" } },
];

export const values: { k: L; d: L }[] = [
  { k: { en: "Respect", ar: "الاحترام" }, d: { en: "Trust, safety, acceptance, growth, productivity and wellbeing.", ar: "الثقة والأمان والتقبّل والنمو والإنتاجية والرفاهية." } },
  { k: { en: "Integrity", ar: "النزاهة" }, d: { en: "Honesty, openness, morals — responsible, accountable and reliable.", ar: "الصدق والانفتاح والأخلاق، بمسؤولية ومساءلة وموثوقية." } },
  { k: { en: "Equality", ar: "المساواة" }, d: { en: "Equal opportunity regardless of gender, race, disability, religion, nationality or age.", ar: "تكافؤ الفرص بغض النظر عن الجنس أو العرق أو الإعاقة أو الدين أو الجنسية أو العمر." } },
  { k: { en: "Diversity", ar: "التنوع" }, d: { en: "Differences of opinion, ideas, skills, knowledge, geography, background and culture.", ar: "اختلاف الآراء والأفكار والمهارات والمعارف والخلفيات والثقافات." } },
  { k: { en: "Excellence", ar: "التميّز" }, d: { en: "Attitude, actions, outcomes and quality service.", ar: "في السلوك والأفعال والنتائج وجودة الخدمة." } },
  { k: { en: "Freedom", ar: "الحرية" }, d: { en: "To innovate, create, share new ideas and build leadership skills.", ar: "للابتكار والإبداع ومشاركة الأفكار الجديدة وبناء مهارات القيادة." } },
];

export const segments = [
  { k: { en: "Wholesale", ar: "الجملة" } as L, logo: "logos/alihassan.png", d: { en: "Ali Hassan Kofair Trading Co. — the family’s distribution arm for fresh and frozen seafood.", ar: "شركة علي حسن كفير التجارية، ذراع التوزيع للأسماك والمأكولات البحرية الطازجة والمجمدة." } as L },
  { k: { en: "Industrial", ar: "الصناعي" } as L, logo: "logos/alkhazar.png", d: { en: "Alkhazar Fisheries Factory — processing, freezing and packing to the highest standards.", ar: "مصنع الخزر للأسماك، للمعالجة والتجميد والتعبئة وفق أعلى المعايير." } as L },
  { k: { en: "Retail", ar: "التجزئة" } as L, logo: "logos/kilosamak.png", d: { en: "Kilo Samak and Eat Salmon bring the catch straight to shoppers.", ar: "كيلو سمك وإيت سالمون يوصلان الطازج مباشرة إلى المتسوقين." } as L },
  { k: { en: "Food Services", ar: "الضيافة" } as L, logo: "logos/tackle.png", d: { en: "Tackle Boks, Sesame, Baar and Hadaq Express — seafood dining, reimagined.", ar: "تاكل بوكس وسيسامي وبار وحداق إكسبريس، تجارب طعام بحري بروح جديدة." } as L },
];

export const process5: { k: string; img: string; title: L; text: L }[] = [
  {
    k: "01",
    img: "img/source.jpg",
    title: { en: "Source", ar: "المصدر" },
    text: {
      en: "The future we want tomorrow starts with how we source today. From fishermen, fish farms and fish markets, we use ways that protect the long-term viability of species, the well-being of the oceans and the livelihoods of fishery-dependent communities. Every product is kept at controlled temperature from the source to our facility.",
      ar: "المستقبل الذي نريده غداً يبدأ بطريقة توريدنا اليوم. من الصيادين والمزارع السمكية وأسواق السمك، نعتمد أساليب تحافظ على استدامة الأنواع وسلامة المحيطات ومعيشة المجتمعات المعتمدة على الصيد، مع الحفاظ على درجة حرارة مضبوطة من المصدر إلى المصنع.",
    },
  },
  {
    k: "02",
    img: "img/quality.jpg",
    title: { en: "Quality screening", ar: "فحص الجودة" },
    text: {
      en: "A team of trained and skilled buyers meticulously selects the finest seafood. Our QC team oversees every stage — random sampling, lab tests, cooking evaluations and sensory tastings guarantee the highest quality for our consumers.",
      ar: "فريق من المشترين المدرّبين يختار بدقة أجود المأكولات البحرية. ويشرف فريق ضبط الجودة على كل مرحلة، من خلال أخذ العينات العشوائية والفحوص المخبرية وتقييم الطهي والتذوق الحسي لضمان أعلى جودة.",
    },
  },
  {
    k: "03",
    img: "img/processing.jpg",
    title: { en: "Processing", ar: "المعالجة" },
    text: {
      en: "We built our culture of process around safety, hygiene, quality, customized products and efficiency. All equipment is designed so cleaning can be carried out easily and efficiently, from raw material to finished product.",
      ar: "بنينا ثقافة العمل لدينا على السلامة والنظافة والجودة والمنتجات المخصصة والكفاءة. وجميع المعدات مصممة بحيث يسهل تنظيفها بكفاءة، من المواد الخام وحتى المنتج النهائي.",
    },
  },
  {
    k: "04",
    img: "img/packaging.jpg",
    title: { en: "Packaging", ar: "التعبئة والتغليف" },
    text: {
      en: "We design packaging solutions that extend shelf life so products stay fresh and flavorful for longer — with eco-friendly materials and efficient designs that minimize environmental impact.",
      ar: "نصمم حلول تغليف تطيل العمر الافتراضي للمنتجات لتبقى طازجة وغنية بالنكهة لفترة أطول، باستخدام مواد صديقة للبيئة وتصاميم فعّالة تقلل الأثر البيئي.",
    },
  },
  {
    k: "05",
    img: "img/final.jpg",
    title: { en: "Final product", ar: "المنتج النهائي" },
    text: {
      en: "The moment where it all pays off. The final product arrives at its destination — fresh or frozen, processed and customized — delivered to customers’ doorsteps in refrigerated vans and trucks, to the highest quality standard.",
      ar: "اللحظة التي تثمر فيها كل الجهود. يصل المنتج النهائي إلى وجهته طازجاً أو مجمداً، معالجاً ومخصصاً، عبر شاحنات وسيارات مبردة إلى باب العميل، وفق أعلى معايير الجودة.",
    },
  },
];

export const steps8: L[] = [
  { en: "Sources: fishermen, fish markets, fish farms", ar: "المصادر: الصيادون وأسواق السمك والمزارع" },
  { en: "1st quality screening", ar: "فحص الجودة الأول" },
  { en: "Delivered to factory in refrigerated trucks", ar: "التوصيل للمصنع بشاحنات مبردة" },
  { en: "2nd quality screening and grading", ar: "فحص الجودة الثاني والتصنيف" },
  { en: "Processing", ar: "المعالجة" },
  { en: "Packaging", ar: "التعبئة" },
  { en: "Final product", ar: "المنتج النهائي" },
  { en: "Delivery to customers’ door steps", ar: "التوصيل إلى باب العميل" },
];

export const categories: { key: string; name: L; img: string; blurb: L; shape: number }[] = [
  { key: "Wild Gulf Fish", name: { en: "Wild Gulf Fish", ar: "أسماك الخليج الطبيعية" }, img: "img/tuna.jpg", blurb: { en: "Hamour, Shaour, Kanad & more", ar: "هامور وشعري وكنعد وغيرها" }, shape: 0 },
  { key: "Farmed Fish", name: { en: "Farmed Fish", ar: "أسماك المزارع" }, img: "img/iceFish.jpg", blurb: { en: "Barramundi, Seabream, Salmon", ar: "عروسة وسيبريم وسالمون" }, shape: 1 },
  { key: "Shrimp and Crustaceans", name: { en: "Shrimp & Crustaceans", ar: "الروبيان والقشريات" }, img: "img/crab.jpg", blurb: { en: "Gulf shrimp, lobster, crab", ar: "روبيان الخليج ولوبستر وقباقب" }, shape: 2 },
  { key: "Squid and Cuttlefish", name: { en: "Squid & Cuttlefish", ar: "الحبار والسبيط" }, img: "img/market.jpg", blurb: { en: "Calamari, tubes, rings, strips", ar: "كالماري وأنابيب وحلقات وشرائح" }, shape: 3 },
  { key: "Shellfish and Roe", name: { en: "Shellfish & Roe", ar: "الرخويات والكافيار" }, img: "img/mussels.jpg", blurb: { en: "Mussels, oysters, caviar, roe", ar: "بلح البحر ومحار وكافيار" }, shape: 4 },
  { key: "International Frozen Range", name: { en: "International Frozen", ar: "المجمدات العالمية" }, img: "img/final.jpg", blurb: { en: "Cod, halibut, haddock, mackerel", ar: "قد وهلبوت وحدوق وماكريل" }, shape: 5 },
  { key: "Value-Added and Ready-to-Cook", name: { en: "Value-Added & Ready-to-Cook", ar: "منتجات جاهزة وذات قيمة مضافة" }, img: "img/factory.jpg", blurb: { en: "Breaded, battered, gyoza, salmon", ar: "مقرمشات وغيوزا وسالمون" }, shape: 6 },
];

export const subAr: Record<string, string> = {
  Groupers: "الهامور",
  "Emperors, Snappers and Breams": "الشعري والنهّاش والدنيس",
  "Pelagic and Game Fish": "الأسماك السطحية وأسماك الصيد",
  "Pomfrets and Everyday Fish": "الزبيدي والأسماك اليومية",
  "Saudi Farmed": "مزارع سعودية",
  "Imported Farmed": "مزارع مستوردة",
  Shrimp: "الروبيان",
  Lobster: "اللوبستر",
  Crab: "السلطعون (القباقب)",
  Cuttlefish: "الخطاك (السبيط)",
  Squid: "الحبّار (الكالماري)",
  "Mussels and Oysters": "بلح البحر والمحار",
  "Caviar and Roe": "الكافيار وبيض الأسماك",
  "Whitefish and Fillets": "الأسماك البيضاء والفيليه",
  "Mackerel and Smoked Fish": "الماكريل والأسماك المدخنة",
  Tuna: "التونة",
  "Salmon Range": "تشكيلة السلمون",
  "Breaded and Battered": "المقرمشات والمغطاة بالبقسماط",
  Dumplings: "الدمبلنغ (الغيوزا)",
};

export const originAr: Record<string, string> = {
  Saudi: "السعودية",
  UAE: "الإمارات",
  Oman: "عُمان",
  Norway: "النرويج",
  Canada: "كندا",
  Scotland: "اسكتلندا",
  Imported: "مستورد",
};

export const clients: { name: string; logo: string }[] = [
  { name: "Gulf Catering", logo: "logos/gulfcatering.png" },
  { name: "NEOM", logo: "logos/neom.png" },
  { name: "KFUPM", logo: "logos/kfupm.png" },
  { name: "Al Suwaiket", logo: "logos/alsuwaiket.png" },
  { name: "Al Anbariya", logo: "logos/anbariya.png" },
  { name: "Station Jay", logo: "logos/stationjay.png" },
  { name: "Shrimp Nation", logo: "logos/shrimpnation.png" },
  { name: "Lulu", logo: "logos/lulu.png" },
  { name: "Carrefour", logo: "logos/carrefour.png" },
  { name: "Sultana", logo: "logos/sultana.png" },
  { name: "Shrimplus", logo: "logos/shrimplus.png" },
  { name: "Sedres", logo: "logos/sedres.png" },
  { name: "Tamimi Global", logo: "logos/tamimiglobal.png" },
  { name: "Tamimi Markets", logo: "logos/tamimimarkets.png" },
];

export const certs = [
  { img: "certs/cert-fssc.jpg", name: "FSSC 22000", sub: { en: "Food Safety System Certification — valid until 2028-09-01", ar: "اعتماد نظام سلامة الغذاء FSSC 22000 — ساري حتى 2028-09-01" } as L },
  { img: "certs/cert-22000.jpg", name: "ISO 22000:2018", sub: { en: "Food safety management system", ar: "نظام إدارة سلامة الغذاء" } as L },
  { img: "certs/cert-9001.jpg", name: "ISO 9001:2015", sub: { en: "Quality management — valid until 2027-12-30 (TÜV AUSTRIA)", ar: "إدارة الجودة — ساري حتى 2027-12-30 (TÜV AUSTRIA)" } as L },
  { img: "certs/cert-haccp.jpg", name: "HACCP", sub: { en: "Hazard Analysis & Critical Control Points, 2025-26", ar: "تحليل المخاطر ونقاط التحكم الحرجة 2025-26" } as L },
  { img: "certs/cert-halal.jpg", name: "HALAL", sub: { en: "Halal certification", ar: "شهادة الحلال" } as L },
];

export const productCerts = [
  { logo: "certs/bap.png", name: { en: "Best Aquaculture Practices", ar: "أفضل ممارسات الاستزراع المائي" } as L },
  { logo: "certs/globalgap.png", name: { en: "Sustainable Aquaculture Practices", ar: "ممارسات الاستزراع المستدام" } as L },
  { logo: "certs/asc.png", name: { en: "Sustainable Aquaculture Certificate", ar: "شهادة الاستزراع المستدام" } as L },
  { logo: "certs/msc.png", name: { en: "Sustainable Fishing Certificate", ar: "شهادة الصيد المستدام" } as L },
];

export const pins = [
  { k: "hq", x: 70.5, y: 47.2, name: { en: "Factory & Headquarters", ar: "المصنع والمقر الرئيسي" } as L, d: { en: "Aujam Industrial Area, Qatif — Eastern Province, steps from the Arabian Gulf.", ar: "المنطقة الصناعية بالعوجام، القطيف — المنطقة الشرقية، على مقربة من الخليج العربي." } as L },
  { k: "ruh", x: 51.4, y: 51.4, name: { en: "Riyadh", ar: "الرياض" } as L, d: { en: "Cold storage unit serving the central region.", ar: "وحدة تخزين وتبريد تخدم المنطقة الوسطى." } as L },
  { k: "jed", x: 31.1, y: 60.7, name: { en: "Jeddah", ar: "جدة" } as L, d: { en: "Cold storage unit serving the western region.", ar: "وحدة تخزين وتبريد تخدم المنطقة الغربية." } as L },
];

export const gallery = [
  { img: "img/award2.jpg", cap: { en: "Recognition ceremony — Seafood from Norway", ar: "حفل تكريم — المأكولات البحرية النرويجية" } as L },
  { img: "img/event2.jpg", cap: { en: "Alkhazar pavilion — SIME", ar: "جناح الخزر في معرض SIME" } as L },
  { img: "img/award3.jpg", cap: { en: "Award night", ar: "ليلة التكريم" } as L },
  { img: "img/event3.jpg", cap: { en: "Business meetings with global buyers", ar: "اجتماعات عمل مع مشترين عالميين" } as L },
  { img: "img/award1.jpg", cap: { en: "On stage at SIME", ar: "على منصة SIME" } as L },
  { img: "img/event4.jpg", cap: { en: "Our team welcoming visitors", ar: "فريقنا يستقبل الزوار" } as L },
  { img: "img/event1.jpg", cap: { en: "SIME exhibition trophy", ar: "درع معرض SIME" } as L },
  { img: "img/event5.jpg", cap: { en: "Expo floor", ar: "أجواء المعرض" } as L },
];

export const bankOfWords: L[] = [
  { en: "Fresh", ar: "طازج" },
  { en: "Delicious", ar: "لذيذ" },
  { en: "Healthy", ar: "صحي" },
  { en: "Safe", ar: "آمن" },
  { en: "Natural", ar: "طبيعي" },
  { en: "Local", ar: "محلي" },
  { en: "Global", ar: "عالمي" },
  { en: "Energetic", ar: "حيوي" },
  { en: "Confident", ar: "واثق" },
  { en: "Clean", ar: "نقي" },
];
