import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Eye, Target } from "lucide-react";
import { asset, brand } from "@/lib/assets";
import { useLang } from "@/lib/i18n";
import { segments, timeline, values } from "@/data/content";
import { BlobButton, BlobImage, Bubble, Eyebrow, Headline, PageHero, Parallax, Reveal, TornDivider, TornNote } from "@/components/ui";
import { cn } from "@/utils/cn";

function Timeline() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section className="relative overflow-hidden bg-paper pb-28 pt-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <Headline size="md" lines={[{ text: { en: "Seven decades", ar: "سبعة عقود" }, tone: "blue" }, { text: { en: "of the sea", ar: "مع البحر" }, tone: "ink", indent: 1 }]} />
        <div ref={ref} className="relative mt-20">
          <div className="absolute start-1/2 top-0 hidden h-full w-[3px] -translate-x-1/2 bg-edge/50 md:block" />
          <motion.div className="absolute start-1/2 top-0 hidden w-[3px] -translate-x-1/2 bg-sea md:block" style={{ height: h }} />
          <div className="space-y-10 md:space-y-0">
            {timeline.map((it, i) => (
              <div key={it.year} className={cn("relative grid items-center md:min-h-[150px] md:grid-cols-2")}>
                <Reveal variant={i % 2 ? "left" : "right"} className={cn(i % 2 ? "md:col-start-2 md:ps-16" : "md:pe-16 md:text-end")}>
                  <div className="font-display text-[clamp(64px,8vw,110px)] leading-none text-sun [-webkit-text-stroke:2px_#21409a]">{it.year}</div>
                  <p className="mt-2 text-[19px] leading-snug text-deep/80">{t(it.text)}</p>
                </Reveal>
                <span className="absolute start-1/2 top-1/2 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-sea bg-sun md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  const { t } = useLang();
  return (
    <>
      <PageHero
        kicker={{ en: "About us", ar: "من نحن" }}
        lines={[
          { text: { en: "About", ar: "عن" }, tone: "blue" },
          { text: { en: "Alkhazar", ar: "الخزر" }, tone: "ink", indent: 1 },
        ]}
        note={{
          en: "A quality-focused seafood processing facility, distributor, importer and exporter — growing in both local and international markets.",
          ar: "مصنع معالجة مأكولات بحرية يركز على الجودة، وموزّع ومستورد ومصدّر، ينمو في الأسواق المحلية والدولية.",
        }}
        image={asset("img/history.jpg")}
        imageShape={2}
      />
      <TornDivider from="#f3f4f7" to="#ffffff" seed={21} />

      {/* intro */}
      <section className="relative overflow-hidden bg-white pb-28 pt-10">
        <div className="mx-auto grid max-w-[1200px] gap-16 px-6 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <BlobImage src={asset("img/localization.jpg")} shape={1} className="aspect-[1/1.1] w-full max-w-[440px]" position="50% 30%" />
          </Reveal>
          <div className="md:col-span-7 md:pt-16">
            <Reveal>
              <Eyebrow>{t({ en: "Our story", ar: "قصتنا" })}</Eyebrow>
              <p className="text-[24px] leading-snug text-deep">
                {t({
                  en: "At Alkhazar we are experts in bringing exceptional raw materials straight from the sea to the world market.",
                  ar: "في الخزر نحن خبراء في نقل أجود المواد الخام من البحر مباشرة إلى الأسواق العالمية.",
                })}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-deep/75">
                {t({
                  en: "The factory sits beside one of the largest sources of seafood in the Middle East — the fish market in Qatif, on the Arabian Gulf coast of Saudi Arabia’s Eastern Province. Since the start in 2008, together with skilled fishermen, production facilities and niche suppliers, we have made the path from catch to market as short and efficient as possible.",
                  ar: "يقع المصنع بجوار أحد أكبر مصادر المأكولات البحرية في الشرق الأوسط — سوق السمك في القطيف، على ساحل الخليج العربي بالمنطقة الشرقية من المملكة. ومنذ انطلاقتنا عام 2008، وبالتعاون مع صيادين مهرة ومنشآت إنتاج وموردين متخصصين، جعلنا الطريق من الصيد إلى السوق أقصر وأكثر كفاءة.",
                })}
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
              {[
                { en: "Local & global", ar: "محلي وعالمي" },
                { en: "Family-owned", ar: "ملكية عائلية" },
                { en: "Saudi-capitalized", ar: "رأس مال سعودي" },
                { en: "Since 1947", ar: "منذ 1947" },
              ].map((c) => (
                <span key={c.en} className="rounded-full bg-foam px-5 py-2 text-sm text-sea ring-1 ring-edge">{t(c)}</span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="relative">
        <TornDivider from="#ffffff" to="#21409a" seed={4} />
        <div className="watercolor-sea grain relative overflow-hidden pb-36 pt-6 text-white">
          <Parallax speed={0.2} className="pointer-events-none absolute -start-24 top-10 w-[480px] opacity-[0.07]">
            <img src={brand.icon("white")} alt="" className="w-full" />
          </Parallax>
          <Bubble size={70} className="bob end-[10%] top-16 opacity-70" />
          <div className="relative mx-auto max-w-[1200px] px-6">
            <Headline size="mega" lines={[{ text: { en: "The way we", ar: "طريقتنا مع" }, tone: "white" }, { text: { en: "‘Sea’ food", ar: "المأكولات البحرية" }, tone: "sun", indent: 1 }]} />
            <div className="mt-20 grid gap-10 md:grid-cols-2 md:ps-[19%]">
              {[
                { icon: Eye, k: { en: "Vision", ar: "الرؤية" }, d: { en: "To be the most sought after seafood company in the GCC region among customers and employees, while maintaining a highly professional environment in the field.", ar: "أن نكون شركة المأكولات البحرية الأكثر طلباً في منطقة دول الخليج بين العملاء والموظفين، مع الحفاظ على بيئة مهنية عالية في المجال." } },
                { icon: Target, k: { en: "Mission", ar: "الرسالة" }, d: { en: "To achieve and maintain leadership in producing best-quality seafood, and to process our products in a way that is customizable and sustainable.", ar: "تحقيق الريادة والحفاظ عليها في إنتاج أجود المأكولات البحرية ومعالجة منتجاتنا بطريقة قابلة للتخصيص ومستدامة." } },
              ].map((m, i) => (
                <Reveal key={m.k.en} delay={i * 0.15}>
                  <div className="flex h-full flex-col rounded-[28px] bg-white/10 p-8 ring-1 ring-white/25 backdrop-blur">
                    <m.icon className="mb-5 h-12 w-12 text-sun" strokeWidth={1.4} />
                    <h3 className="font-display text-5xl uppercase text-sun">{t(m.k)}</h3>
                    <p className="mt-4 text-[18px] leading-relaxed text-white/90">{t(m.d)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Timeline />

      {/* segments */}
      <section className="relative overflow-hidden bg-white pb-28 pt-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <Headline size="md" lines={[{ text: { en: "Kofair Holding", ar: "كفير القابضة" }, tone: "blue" }, { text: { en: "business segments", ar: "قطاعات الأعمال" }, tone: "ink", indent: 1 }]} />
          <div className="mt-6 flex justify-center md:justify-start md:ps-[19%]">
            <Reveal><img src={asset("logos/kofair.png")} alt="Kofair Holding" className="h-20" /></Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {segments.map((s, i) => (
              <Reveal key={s.k.en} delay={i * 0.1}>
                <div className="group relative h-full overflow-hidden rounded-[28px] bg-paper p-8 transition duration-500 hover:-translate-y-2 hover:bg-sea hover:text-white">
                  <div className="font-display text-4xl uppercase text-sea transition group-hover:text-sun">{t(s.k)}</div>
                  <div className="my-6 flex h-24 items-center justify-center rounded-2xl bg-white p-3">
                    <img src={asset(s.logo)} alt="" className="max-h-full max-w-full object-contain" />
                  </div>
                  <p className="text-[15px] leading-relaxed opacity-80">{t(s.d)}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-6 md:justify-start md:ps-[19%]">
            {["kilosamak", "eatsalmon", "baar", "tackle", "hadaq"].map((l) => (
              <img key={l} src={asset(`logos/${l}.png`)} alt="" className="h-14 w-auto max-w-[130px] object-contain opacity-80 transition hover:opacity-100" />
            ))}
          </Reveal>
        </div>
      </section>

      {/* leadership */}
      <section className="relative">
        <TornDivider from="#ffffff" to="#f3f4f7" seed={8} />
        <div className="relative overflow-hidden bg-paper pb-28 pt-6">
          <div className="mx-auto max-w-[1200px] px-6">
            <Headline size="md" lines={[{ text: { en: "Leadership", ar: "القيادة" }, tone: "blue" }, { text: { en: "messages", ar: "كلمات" }, tone: "ink", indent: 1 }]} />
            <div className="mt-20 space-y-24">
              {[
                {
                  img: "img/chairman.jpg",
                  name: { en: "Ibrahim H. Kofair", ar: "إبراهيم ح. كفير" },
                  role: { en: "Board Chairman", ar: "رئيس مجلس الإدارة" },
                  text: {
                    en: "We are constantly seeking new ways to innovate and enhance our services to meet the changing demands of the seafood industry. Our organization is guided by principles of excellence, dedication and a commitment to high ethical standards. As a responsible, people-oriented company, we remain steadfast in our mission to actively contribute to the transformation and vision of the Kingdom of Saudi Arabia.",
                    ar: "نسعى باستمرار إلى إيجاد طرق جديدة للابتكار وتحسين خدماتنا لتلبية المتطلبات المتغيرة لقطاع المأكولات البحرية. وتسترشد مؤسستنا بمبادئ التميز والتفاني والالتزام بأعلى المعايير الأخلاقية. وبصفتنا شركة مسؤولة تُعنى بالناس، نظل ثابتين على رسالتنا في المساهمة الفاعلة في تحول المملكة العربية السعودية ورؤيتها.",
                  },
                  dark: true,
                },
                {
                  img: "img/ceo.jpg",
                  name: { en: "Hussain H. Kofair", ar: "حسين ح. كفير" },
                  role: { en: "CEO", ar: "الرئيس التنفيذي" },
                  text: {
                    en: "At Alkhazar Fisheries Factory we are committed to enhancing national identity in the seafood industry. We prioritize quality, with well-planned strategies and globally recognized certifications. Since 2008 we have proven our reliability as a trusted seafood supplier, importer and exporter — and our steadfast commitment to raising seafood consumption aligns with the Kingdom’s Vision 2030.",
                    ar: "في مصنع الخزر للأسماك نلتزم بتعزيز الهوية الوطنية في قطاع المأكولات البحرية. ونضع الجودة في المقدمة عبر استراتيجيات مدروسة وشهادات معتمدة عالمياً. ومنذ عام 2008 أثبتنا موثوقيتنا كمورّد ومستورد ومصدّر موثوق للمأكولات البحرية، وينسجم التزامنا برفع استهلاك المأكولات البحرية مع رؤية المملكة 2030.",
                  },
                  dark: false,
                },
              ].map((p, i) => (
                <div key={p.name.en} className={cn("grid items-center gap-10 md:grid-cols-12")}>
                  <Reveal variant={i % 2 ? "left" : "right"} className={cn("md:col-span-4", i % 2 && "md:order-2")}>
                    <BlobImage src={asset(p.img)} shape={i + 4} className="mx-auto aspect-square w-full max-w-[340px]" position="50% 20%" />
                  </Reveal>
                  <Reveal delay={0.1} className="md:col-span-8">
                    <TornNote tone={p.dark ? "sea" : "white"} seed={60 + i} w={680} h={320} rotate={i % 2 ? 1 : -1} className="px-8 py-10 md:px-14">
                      <h3 className={cn("font-display text-5xl uppercase", p.dark ? "text-sun" : "text-sea")}>{t(p.name)}</h3>
                      <div className={cn("mb-4 text-sm uppercase tracking-[0.25em]", p.dark ? "text-white/70" : "text-deep/60")}>{t(p.role)}</div>
                      <p className={cn("text-[16px] leading-relaxed", p.dark ? "text-white/90" : "text-deep/80")}>{t(p.text)}</p>
                    </TornNote>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="relative overflow-hidden bg-white pb-28 pt-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <Headline size="md" lines={[{ text: { en: "Core", ar: "قيمنا" }, tone: "blue" }, { text: { en: "values", ar: "الأساسية" }, tone: "ink", indent: 1 }]} />
          <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 md:ps-[8%]">
            {values.map((v, i) => (
              <Reveal key={v.k.en} delay={(i % 3) * 0.1} className={i % 2 ? "lg:mt-10" : ""}>
                <div className="group">
                  <div className="font-display text-[56px] uppercase leading-none text-sun [-webkit-text-stroke:1.5px_#21409a] transition group-hover:text-sea">{t(v.k)}</div>
                  <div className="my-3 h-[3px] w-12 bg-sea transition-all group-hover:w-24" />
                  <p className="max-w-[300px] text-[15px] leading-relaxed text-deep/75">{t(v.d)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* personality */}
      <section className="relative">
        <TornDivider from="#ffffff" to="#ffd400" seed={30} edge="#f2c900" />
        <div className="watercolor-sun grain relative overflow-hidden pb-32 pt-6">
          <div className="mx-auto max-w-[1200px] px-6">
            <Headline size="mega" lines={[{ text: { en: "Energetic.", ar: "حيوية." }, tone: "blue" }, { text: { en: "Confident.", ar: "ثقة." }, tone: "ink", indent: 1 }, { text: { en: "Clean.", ar: "نقاء." }, tone: "white", indent: 1 }]} />
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {[
                { k: { en: "We are passionate", ar: "نحن شغوفون" }, d: { en: "Passion generates excitement for what we do. We nurture ideas, inspire excellence and find creative ways to eliminate obstacles for cultivating growth.", ar: "الشغف يولّد الحماس لما نقوم به. نرعى الأفكار ونلهم التميز ونبتكر طرقاً لإزالة العقبات من أجل النمو." } },
                { k: { en: "We solve problems", ar: "نحن نحل المشكلات" }, d: { en: "Clients trust us to build things that work for their needs. Our team overcomes obstacles, finds solutions and delivers exceptional results.", ar: "يثق بنا العملاء لنبني ما يناسب احتياجاتهم. فريقنا يتغلب على العقبات ويجد الحلول ويحقق نتائج استثنائية." } },
                { k: { en: "We respect the little details", ar: "نحترم التفاصيل الصغيرة" }, d: { en: "Small details make a big impact. We make sure of excellent quality for every product that enters our factory.", ar: "التفاصيل الصغيرة تصنع أثراً كبيراً. نضمن جودة ممتازة لكل منتج يدخل مصنعنا." } },
              ].map((c, i) => (
                <Reveal key={c.k.en} delay={i * 0.12}>
                  <div className="h-full rounded-[28px] bg-white/80 p-8 shadow-[0_14px_30px_rgba(8,48,80,.12)] backdrop-blur">
                    <h3 className="font-display text-4xl uppercase leading-tight text-sea">{t(c.k)}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-deep/80">{t(c.d)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* people + sustainability */}
      <section className="relative">
        <TornDivider from="#ffd400" to="#f3f4f7" seed={33} />
        <div className="relative overflow-hidden bg-paper pb-28 pt-6">
          <div className="mx-auto grid max-w-[1200px] items-center gap-16 px-6 md:grid-cols-2">
            <div>
              <Headline size="sm" lines={[{ text: { en: "Our people", ar: "فريقنا" }, tone: "blue" }, { text: { en: "& localization", ar: "والتوطين" }, tone: "ink" }]} />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-[480px] text-[17px] leading-relaxed text-deep/80">
                  {t({
                    en: "We are proud of hiring local talents. By investing in skilled individuals who uphold our high standards of quality, we support economic growth and maintain excellence in our operations.",
                    ar: "نفخر بتوظيف الكفاءات المحلية. ومن خلال الاستثمار في أفراد مهرة يحافظون على معايير الجودة العالية، ندعم النمو الاقتصادي ونحافظ على التميز في عملياتنا.",
                  })}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    { en: "Operations & Maintenance", ar: "العمليات والصيانة" },
                    { en: "Marketing", ar: "التسويق" },
                    { en: "Finance & Accounts", ar: "المالية والحسابات" },
                    { en: "Supply Chain", ar: "سلاسل الإمداد" },
                    { en: "Sales", ar: "المبيعات" },
                    { en: "Human Resources", ar: "الموارد البشرية" },
                    { en: "Quality Management", ar: "إدارة الجودة" },
                  ].map((d) => (
                    <span key={d.en} className="rounded-full bg-white px-4 py-1.5 text-sm text-sea ring-1 ring-edge">{t(d)}</span>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal variant="zoom">
              <BlobImage src={asset("img/factory.jpg")} shape={6} className="mx-auto aspect-square w-full max-w-[460px]" />
            </Reveal>
            <Reveal variant="zoom" className="md:order-3">
              <BlobImage src={asset("img/mangrove.jpg")} shape={2} className="mx-auto aspect-[1/1] w-full max-w-[420px]" />
            </Reveal>
            <div className="md:order-4">
              <Headline size="sm" lines={[{ text: { en: "Sustainability", ar: "نهج" }, tone: "blue" }, { text: { en: "approach", ar: "الاستدامة" }, tone: "ink" }]} />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-[480px] text-[17px] leading-relaxed text-deep/80">
                  {t({
                    en: "We ensure the security and stable supply of high-quality seafood, and use locally and internationally certified sustainable fishing methods to protect all resources. We collaborate with suppliers who share our commitment so our products meet the highest environmental standards.",
                    ar: "نضمن أمن وثبات إمدادات المأكولات البحرية عالية الجودة، ونستخدم أساليب صيد مستدامة معتمدة محلياً ودولياً لحماية جميع الموارد. ونتعاون مع موردين يشاركوننا الالتزام لتلبي منتجاتنا أعلى المعايير البيئية.",
                  })}
                </p>
                <div className="mt-8"><BlobButton to="/quality" tone="sea" seed={3}>{t({ en: "Quality & certificates", ar: "الجودة والاعتمادات" })} <ArrowUpRight className="h-5 w-5" /></BlobButton></div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
