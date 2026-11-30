import { Check, Factory, ShoppingBag, Store, UtensilsCrossed } from "lucide-react";
import { asset, brand } from "@/lib/assets";
import { useLang, type L } from "@/lib/i18n";
import { capability } from "@/data/content";
import { BlobButton, BlobImage, Bubble, Counter, Eyebrow, Headline, IllusCard, PageHero, Parallax, Reveal, TornDivider } from "@/components/ui";
import { cn } from "@/utils/cn";

const services: { k: string; img: string; title: L; text: L; bullets: L[] }[] = [
  {
    k: "01",
    img: "img/source.jpg",
    title: { en: "Sourcing, import & export", ar: "التوريد والاستيراد والتصدير" },
    text: {
      en: "We buy directly from fishermen, fish farms and fish markets and import premium ranges from Norway, Canada, Scotland and beyond — then export Gulf seafood to international markets.",
      ar: "نشتري مباشرة من الصيادين والمزارع السمكية وأسواق السمك، ونستورد تشكيلات فاخرة من النرويج وكندا واسكتلندا وغيرها، ثم نصدّر مأكولات الخليج البحرية إلى الأسواق الدولية.",
    },
    bullets: [
      { en: "Wild Gulf catch & Saudi aquaculture", ar: "صيد الخليج الطبيعي والاستزراع السعودي" },
      { en: "Imported salmon, squid, crustaceans & whitefish", ar: "سالمون وحبار وقشريات وأسماك بيضاء مستوردة" },
      { en: "Sustainable-sourcing partners", ar: "شركاء توريد مستدام" },
    ],
  },
  {
    k: "02",
    img: "img/quality.jpg",
    title: { en: "Quality control & lab testing", ar: "ضبط الجودة والفحص المخبري" },
    text: {
      en: "Trained buyers select only the finest seafood, while our QC team oversees every stage with random sampling, laboratory tests, cooking evaluations and sensory tastings.",
      ar: "يختار المشترون المدرّبون أجود المأكولات البحرية فقط، بينما يشرف فريق ضبط الجودة على كل مرحلة عبر العينات العشوائية والفحوص المخبرية وتقييم الطهي والتذوق الحسي.",
    },
    bullets: [
      { en: "Two quality screenings before processing", ar: "فحصان للجودة قبل المعالجة" },
      { en: "Grading by size and grade", ar: "تصنيف حسب الحجم والدرجة" },
      { en: "FSSC 22000 · ISO 9001 · HACCP", ar: "FSSC 22000 · ISO 9001 · HACCP" },
    ],
  },
  {
    k: "03",
    img: "img/processing.jpg",
    title: { en: "Processing & customization", ar: "المعالجة والتخصيص" },
    text: {
      en: "Four production lines process, cut, clean, weigh and freeze to your specification — built around safety, hygiene, quality and efficiency.",
      ar: "تعالج خطوط الإنتاج الأربعة وتقطّع وتنظّف وتزن وتجمّد وفق مواصفاتك، وقد بُنيت على السلامة والنظافة والجودة والكفاءة.",
    },
    bullets: [
      { en: "Peeling, filleting, steaks, whole & portions", ar: "تقشير وفيليه وستيك وكامل وحصص" },
      { en: "IQF & block freezing", ar: "تجميد IQF وبلوك" },
      { en: "Private specifications & value-added ranges", ar: "مواصفات خاصة ومنتجات ذات قيمة مضافة" },
    ],
  },
  {
    k: "04",
    img: "img/packaging.jpg",
    title: { en: "Packaging solutions", ar: "حلول التغليف" },
    text: {
      en: "Packaging designed to extend shelf life so products stay fresh and flavorful for longer — using eco-friendly materials and efficient designs.",
      ar: "تغليف مصمم لإطالة العمر الافتراضي لتبقى المنتجات طازجة وغنية بالنكهة لفترة أطول، بمواد صديقة للبيئة وتصاميم فعّالة.",
    },
    bullets: [
      { en: "Retail packs, food-service & bulk cartons", ar: "عبوات تجزئة وضيافة وكراتين جملة" },
      { en: "Custom labelling & branding", ar: "ملصقات وعلامات تجارية مخصصة" },
      { en: "Eco-friendly materials", ar: "مواد صديقة للبيئة" },
    ],
  },
  {
    k: "05",
    img: "img/final.jpg",
    title: { en: "Cold storage & delivery", ar: "التخزين المبرد والتوصيل" },
    text: {
      en: "Cold storage units in Riyadh and Jeddah plus a fleet of refrigerated vans and trucks bring fresh and frozen products to customers’ doorsteps by air, sea and land.",
      ar: "وحدات تخزين مبرد في الرياض وجدة وأسطول من الشاحنات والسيارات المبردة توصل المنتجات الطازجة والمجمدة إلى أبواب العملاء جواً وبحراً وبراً.",
    },
    bullets: [
      { en: "Controlled temperature from source to door", ar: "حرارة مضبوطة من المصدر إلى الباب" },
      { en: "Port & airport proximity", ar: "قرب الميناء والمطار" },
      { en: "Nationwide coverage", ar: "تغطية على مستوى المملكة" },
    ],
  },
];

const segs = [
  { icon: Store, k: { en: "Wholesale", ar: "الجملة" } as L, d: { en: "Reliable volume supply for traders, markets and distributors.", ar: "إمداد موثوق بالكميات للتجار والأسواق والموزعين." } as L },
  { icon: Factory, k: { en: "Industrial", ar: "الصناعي" } as L, d: { en: "Raw and semi-processed materials for manufacturers and caterers.", ar: "مواد خام ومعالجة جزئياً للمصنّعين ومزودي الإعاشة." } as L },
  { icon: ShoppingBag, k: { en: "Retail", ar: "التجزئة" } as L, d: { en: "Hypermarkets and e-grocery supplied with packed, ready-to-sell ranges.", ar: "تزويد الهايبرماركت والتسوق الإلكتروني بمنتجات معبأة جاهزة للبيع." } as L },
  { icon: UtensilsCrossed, k: { en: "Food services", ar: "الضيافة" } as L, d: { en: "Hotels, restaurants and cafés — consistent cuts and fast delivery.", ar: "فنادق ومطاعم ومقاهٍ — قطع متجانسة وتوصيل سريع." } as L },
];

export default function Services() {
  const { t } = useLang();
  return (
    <>
      <PageHero
        kicker={{ en: "Services", ar: "الخدمات" }}
        lines={[
          { text: { en: "Our", ar: "خدماتنا" }, tone: "blue" },
          { text: { en: "services", ar: "من البحر للمائدة" }, tone: "ink", indent: 1 },
        ]}
        note={{ en: "Everything between the catch and the plate — sourcing, processing, packaging and cold-chain delivery under one roof.", ar: "كل ما بين الصيد والمائدة — توريد ومعالجة وتغليف وتوصيل مبرد تحت سقف واحد." }}
        image={asset("img/factory.jpg")}
        imageShape={4}
      />
      <TornDivider from="#f3f4f7" to="#ffffff" seed={25} />

      <section className="relative overflow-hidden bg-white pb-28 pt-12">
        <div className="mx-auto max-w-[1200px] space-y-28 px-6">
          {services.map((s, i) => (
            <div key={s.k} className="grid items-center gap-12 md:grid-cols-12">
              <Reveal variant={i % 2 ? "left" : "right"} className={cn("md:col-span-5", i % 2 && "md:order-2 md:col-start-8")}>
                <div className="relative">
                  <IllusCard src={asset(s.img)} tilt={i % 2 ? 2 : -2} className="mx-auto aspect-square w-full max-w-[440px]" />
                  <Bubble size={58} className="bob -end-2 top-4" />
                </div>
              </Reveal>
              <div className={cn("md:col-span-6", i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-7")}>
                <Reveal>
                  <div className="font-display text-[120px] leading-[0.8] text-sun [-webkit-text-stroke:2px_#21409a]">{s.k}</div>
                  <h3 className="mt-4 font-display text-5xl uppercase leading-[0.95] text-sea md:text-6xl">{t(s.title)}</h3>
                  <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-deep/75">{t(s.text)}</p>
                  <ul className="mt-6 space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b.en} className="flex items-center gap-3 text-[16px] text-deep">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sun text-deep"><Check className="h-4 w-4" /></span>
                        {t(b)}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* capacity */}
      <section className="relative">
        <TornDivider from="#ffffff" to="#21409a" seed={6} />
        <div className="watercolor-sea grain relative overflow-hidden pb-32 pt-6 text-white">
          <Parallax speed={0.2} className="pointer-events-none absolute -end-24 top-10 w-[460px] opacity-[0.07]">
            <img src={brand.icon("white")} alt="" className="w-full" />
          </Parallax>
          <div className="relative mx-auto max-w-[1200px] px-6">
            <Headline size="md" lines={[{ text: { en: "Production", ar: "القدرة" }, tone: "white" }, { text: { en: "capability", ar: "الإنتاجية" }, tone: "sun", indent: 1 }]} />
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {capability.map((c, i) => (
                <Reveal key={c.n} delay={i * 0.12}>
                  <div className="rounded-[28px] bg-white/10 p-8 ring-1 ring-white/25 backdrop-blur">
                    <div className="font-display text-3xl uppercase tracking-wider text-sun">{t(c.key)}</div>
                    <Counter to={c.n} className="mt-2 block font-display text-[88px] leading-none" />
                    <div className="mt-1 text-white/70">{t({ en: "Kg per day", ar: "كجم يومياً" })}</div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-12">
              <BlobImage src={asset("img/production.jpg")} shape={5} className="mx-auto aspect-[2.2/1] w-full" position="50% 40%" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* who we serve */}
      <section className="relative">
        <TornDivider from="#21409a" to="#f3f4f7" seed={35} />
        <div className="relative overflow-hidden bg-paper pb-32 pt-6">
          <div className="mx-auto max-w-[1200px] px-6">
            <Eyebrow>{t({ en: "Who we serve", ar: "من نخدم" })}</Eyebrow>
            <Headline size="md" lines={[{ text: { en: "Four ways", ar: "أربعة طرق" }, tone: "blue" }, { text: { en: "to work together", ar: "للعمل معاً" }, tone: "ink", indent: 1 }]} />
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {segs.map((s, i) => (
                <Reveal key={s.k.en} delay={i * 0.1} className={i % 2 ? "lg:mt-12" : ""}>
                  <div className="group h-full rounded-[28px] bg-white p-8 shadow-[0_12px_30px_rgba(33,64,154,.08)] transition duration-500 hover:-translate-y-2 hover:bg-sun">
                    <s.icon className="h-12 w-12 text-sea transition group-hover:rotate-[-8deg] group-hover:scale-110" strokeWidth={1.3} />
                    <h4 className="mt-6 font-display text-4xl uppercase text-sea group-hover:text-deep">{t(s.k)}</h4>
                    <p className="mt-3 text-[15px] leading-relaxed text-deep/70 group-hover:text-deep">{t(s.d)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-20 flex justify-center">
              <BlobButton to="/contact" seed={12}>{t({ en: "Start a conversation", ar: "ابدأ الحديث معنا" })}</BlobButton>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
