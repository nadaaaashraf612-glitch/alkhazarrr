import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { asset, brand } from "@/lib/assets";
import { useLang } from "@/lib/i18n";
import { capability, categories, certs, clients, pins, process5, productCerts, stats, steps8 } from "@/data/content";
import { BlobButton, BlobImage, Bubble, Counter, Eyebrow, Headline, IllusCard, InlineImg, Parallax, Reveal, TornDivider, TornNote, WaveStripe } from "@/components/ui";
import { cn } from "@/utils/cn";

/* =============================== HERO =============================== */
function Hero() {
  const { t, isAr } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sunY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const iconY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const noteY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const L3 = isAr ? (
    "المأكولات البحرية"
  ) : (
    <>
      <span className="relative inline-block">
        <span className="absolute inset-x-[-0.1em] bottom-[0.04em] top-[0.2em] -z-10 -skew-x-6 bg-sun" />
        ‘SEA’
      </span>{" "}
      F<InlineImg src={asset("img/tuna.jpg")} />OD
    </>
  );

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-[#e9eefb] pb-40 pt-32 md:pt-36">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_20%_30%,#ffffff_0%,transparent_70%),radial-gradient(60%_60%_at_90%_90%,#d5def6_0%,transparent_70%)]" />
      <div className="wave-lines drift absolute inset-x-0 bottom-0 top-[45%] opacity-80" />

      {/* sun + fish mark scene (brand concept art) */}
      <motion.div style={{ y: sunY }} className="pointer-events-none absolute -bottom-24 start-[-4%] h-[420px] w-[420px] rounded-full bg-sun md:start-[3%]" />
      <motion.div style={{ y: iconY }} className="bob-slow pointer-events-none absolute bottom-[8%] start-[1%] w-[min(300px,60vw)] md:start-[5%] md:bottom-[12%]">
        <img src={brand.icon("blue")} alt="" className="w-full drop-shadow-[0_18px_30px_rgba(33,64,154,.25)]" />
      </motion.div>
      <svg className="bob pointer-events-none absolute start-[14%] top-[44%] hidden w-24 text-sea/70 md:block" viewBox="0 0 120 60" fill="currentColor">
        <ellipse cx="30" cy="38" rx="28" ry="16" />
        <ellipse cx="62" cy="30" rx="26" ry="14" />
        <ellipse cx="92" cy="40" rx="22" ry="12" />
      </svg>
      <Bubble size={64} className="bob end-[8%] top-[56%]" />
      <Bubble size={34} className="bob-slow end-[34%] top-[70%]" />
      <Bubble size={100} className="bob-slow start-[42%] top-[62%] hidden md:block" />

      {/* torn note */}
      <motion.div style={{ y: noteY }} className="absolute end-4 top-[110px] z-20 hidden w-[min(430px,36vw)] md:block lg:end-[5%]">
        <Reveal variant="down" delay={1.1} distance={50}>
          <TornNote seed={11} rotate={1.5} w={430} h={150} className="px-9 py-8">
            <p className="font-hand text-[26px] leading-[1.15] text-sea">
              {t({ en: "Fresh from the Arabian Gulf to the world — seafood processors since 1947.", ar: "من الخليج العربي إلى العالم — معالجون للمأكولات البحرية منذ عام 1947." })}
            </p>
          </TornNote>
        </Reveal>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 pt-8 md:pt-14">
        <Headline
          size="mega"
          eager
          delay={0.55}
          lines={[
            { text: { en: "Alkhazar —", ar: "الخزر —" }, tone: "ink" },
            { text: { en: "The way we", ar: "طريقتنا مع" }, tone: "blue", indent: 1 },
            { text: L3, tone: "ink", indent: 1 },
          ]}
        />
      </div>

      <Reveal variant="zoom" delay={1.5} className="absolute bottom-[16%] end-[6%] z-20 hidden md:block">
        <BlobButton to="/about" seed={4} className="min-w-[300px]">
          {t({ en: "Let’s dive into our story!", ar: "هيا نغوص في قصتنا!" })}
        </BlobButton>
      </Reveal>
      <div className="relative z-20 mt-14 flex justify-center md:hidden">
        <BlobButton to="/about" seed={4}>{t({ en: "Let’s dive into our story!", ar: "هيا نغوص في قصتنا!" })}</BlobButton>
      </div>

      {/* certificate pearls */}
      <div className="absolute bottom-[14%] start-3 z-20 hidden flex-col gap-2 lg:flex">
        {["HALAL", "FSSC\n22000", "HACCP", "ISO\n9001"].map((b, i) => (
          <motion.div
            key={b}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.6 + i * 0.12, type: "spring", stiffness: 200, damping: 14 }}
            className="flex h-[66px] w-[66px] items-center justify-center rounded-full bg-white text-center font-display text-[15px] leading-[1] tracking-wide text-sea shadow-[0_6px_16px_rgba(33,64,154,.2)] ring-2 ring-sun"
          >
            <span className="whitespace-pre-line">{b}</span>
          </motion.div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <TornDivider from="transparent" to="#f3f4f7" seed={2} />
      </div>
    </section>
  );
}

/* =============================== STORY =============================== */
function Story() {
  const { t } = useLang();
  const items = [
    {
      y: "1947",
      img: "img/history.jpg",
      pos: "md:col-start-5 md:col-span-3",
      title: { en: "The father started it all", ar: "الأب بدأ كل شيء" },
      text: { en: "In 1947 Hassan M. Kofair founded the seafood trade, bringing shrimp and all local seafood from the Gulf waters to the local market in Qatif.", ar: "في عام 1947 أسّس حسن م. كفير تجارة المأكولات البحرية، ناقلاً الروبيان وكل المأكولات البحرية المحلية من مياه الخليج إلى سوق القطيف." },
    },
    {
      y: "2008",
      img: "img/factory.jpg",
      pos: "md:col-start-9 md:col-span-3 md:mt-40",
      title: { en: "A factory by the sea", ar: "مصنع على ضفة البحر" },
      text: { en: "Bahr Al Khazar Fisheries Factory opened beside Qatif’s central fish market, so every catch travels the shortest path from sea to freezer.", ar: "افتُتح مصنع بحر الخزر للأسماك بجوار سوق السمك المركزي في القطيف، لتسلك كل صيدة أقصر طريق من البحر إلى المجمّد." },
    },
    {
      y: "2025",
      img: "img/localization.jpg",
      pos: "md:col-start-5 md:col-span-3 md:mt-[-40px]",
      title: { en: "Still a family business", ar: "ما زلنا شركة عائلية" },
      text: { en: "After more than 75 years the company is fully Saudi-capitalized and family-owned — proudly hiring local talent and investing in our community.", ar: "بعد أكثر من 75 عاماً، لا تزال الشركة سعودية رأس المال بالكامل وتملكها العائلة، ونفخر بتوظيف الكفاءات المحلية والاستثمار في مجتمعنا." },
    },
  ];
  return (
    <section className="relative overflow-hidden bg-paper pb-32 pt-10">
      {/* watercolor cloud */}
      <Parallax speed={0.12} className="pointer-events-none absolute -start-32 top-6 h-[520px] w-[680px]">
        <div className="h-full w-full rounded-[50%] bg-[radial-gradient(closest-side,rgba(182,193,230,.65),rgba(182,193,230,0)_72%)]" />
      </Parallax>
      <Bubble size={70} className="bob start-[6%] top-[52%]" />
      <Bubble size={36} className="bob-slow start-[14%] top-[44%]" />
      <Parallax speed={0.25} className="pointer-events-none absolute -start-6 top-[58%] hidden w-44 md:block">
        <WaveStripe className="w-full" opacity={0.7} />
      </Parallax>

      <div className="relative mx-auto max-w-[1200px] px-6">
        <Headline
          size="mega"
          lines={[
            { text: { en: "Since 1947", ar: "منذ 1947" }, tone: "blue" },
            { text: { en: "A family built", ar: "عائلة بنت" }, tone: "ink", indent: 1 },
            { text: { en: "on the sea", ar: "على البحر" }, tone: "ink", indent: 1 },
          ]}
        />

        <div className="mt-20 grid gap-y-24 md:grid-cols-12 md:gap-x-6">
          {/* note + portrait */}
          <Reveal variant="left" delay={0.1} className="md:col-start-9 md:col-span-4 md:-mt-6">
            <TornNote tone="foam" seed={21} rotate={-1} w={420} h={170} className="px-8 py-9">
              <div className="flex items-center gap-5">
                <p className="font-hand text-[25px] leading-[1.15] text-sea">
                  {t({ en: "Hassan M. Kofair — the one who funded the seafood business in 1947.", ar: "حسن م. كفير — مؤسس تجارة المأكولات البحرية عام 1947." })}
                </p>
                <div className="h-[104px] w-[104px] shrink-0 overflow-hidden rounded-full ring-4 ring-white">
                  <img src={asset("img/history.jpg")} alt="Hassan M. Kofair" className="h-full w-full object-cover object-[50%_30%]" />
                </div>
              </div>
            </TornNote>
          </Reveal>

          {items.map((it, i) => (
            <Reveal key={it.y} delay={0.05 * i} className={it.pos}>
              <BlobImage src={asset(it.img)} shape={i + 1} className="aspect-[1/0.95] w-full max-w-[360px]" position={i === 0 ? "50% 30%" : "50% 40%"} />
              <div className="mt-8 max-w-[330px]">
                <div className="mb-2 font-display text-5xl text-sun [-webkit-text-stroke:1px_#21409a]">{it.y}</div>
                <h3 className="mb-3 text-[26px] leading-tight text-deep/80">{t(it.title)}</h3>
                <p className="text-[15px] leading-relaxed text-deep/70">{t(it.text)}</p>
              </div>
            </Reveal>
          ))}
          <Reveal className="self-end md:col-start-9 md:col-span-4" delay={0.2}>
            <BlobButton to="/about" tone="sea" seed={7} className="min-w-[260px]">
              {t({ en: "Our full story", ar: "قصتنا كاملة" })} <ArrowUpRight className="h-5 w-5" />
            </BlobButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* =============================== STATS + LENS =============================== */
function Glance() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <section className="relative">
      <TornDivider from="#f3f4f7" to="#21409a" seed={7} />
      <div className="watercolor-sea grain relative overflow-hidden pb-36 pt-6 text-white">
        <Parallax speed={0.2} className="pointer-events-none absolute -end-32 -top-10 w-[520px] opacity-[0.07]">
          <img src={brand.icon("white")} alt="" className="w-full" />
        </Parallax>
        <Bubble size={80} className="bob end-[8%] top-[18%] opacity-70" />
        <Bubble size={44} className="bob-slow start-[46%] top-[30%] opacity-70" />

        <div className="relative mx-auto max-w-[1200px] px-6">
          <Headline
            size="mega"
            lines={[
              { text: { en: "Our production", ar: "إنتاجنا" }, tone: "white" },
              { text: { en: "at a glance", ar: "في لمحة" }, tone: "sun", indent: 1 },
            ]}
          />
          <Reveal className="mt-10 max-w-[360px] md:ms-[38%]">
            <p className="text-[22px] leading-snug text-white/90">
              {t({
                en: "Three quarters of a century of know-how, four production lines and a catalogue of more than 110 seafood products.",
                ar: "ثلاثة أرباع قرن من الخبرة، وأربعة خطوط إنتاج، وكتالوج يضم أكثر من 110 منتجات بحرية.",
              })}
            </p>
          </Reveal>

          <div className="mt-20 grid gap-px overflow-hidden rounded-sm bg-white/20 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.1} className="bg-[#2a4aa5]/80 p-7 backdrop-blur">
                <Counter to={s.n} suffix={s.suffix} className="font-display text-[clamp(48px,6vw,66px)] leading-none text-sun" />
                <p className="mt-3 text-white/85">{t(s.label)}</p>
              </Reveal>
            ))}
          </div>

          {/* magnifier */}
          <div className="relative mt-28 grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
            <Reveal variant="right">
              <BlobImage src={asset("img/production.jpg")} shape={3} className="aspect-[1.5/1] w-full max-w-[560px]" position="40% 50%" />
            </Reveal>
            <div className="relative">
              <Reveal variant="left">
                <TornNote tone="white" seed={31} rotate={-1.5} w={460} h={210} className="px-9 py-10 md:pe-[210px] md:-ms-10">
                  <p className="font-hand text-[34px] leading-[1.05] text-sea">{t({ en: "Production capability", ar: "القدرة الإنتاجية" })}</p>
                  <p className="mt-3 font-hand text-[22px] leading-[1.15] text-sea/80">
                    {t({ en: "Peeling, filleting and freezing — every cut customised to your order.", ar: "تقشير وتشريح وتجميد — كل قطعة مخصصة لطلبك." })}
                  </p>
                </TornNote>
              </Reveal>
              <motion.button
                onClick={() => setOpen((o) => !o)}
                animate={{ scale: open ? 1.12 : 1, rotate: open ? -6 : 0 }}
                whileHover={{ scale: open ? 1.14 : 1.06 }}
                transition={{ type: "spring", stiffness: 160, damping: 14 }}
                className="relative mx-auto mb-20 mt-10 block h-[260px] w-[260px] md:absolute md:-end-10 md:top-[-90px] md:mx-0 md:mb-0 md:mt-0 md:h-[300px] md:w-[300px]"
                aria-label="Magnifier"
              >
                <span className="absolute -bottom-[78px] end-[30px] h-[110px] w-[26px] origin-top -rotate-[38deg] rounded-b-full bg-gradient-to-b from-deep to-[#1c3f5e] rtl:rotate-[38deg] rtl:end-auto rtl:start-[30px]" />
                <span className="absolute inset-0 rounded-full border-[10px] border-deep bg-[#dfe6f8]/90 shadow-[inset_0_0_40px_rgba(33,64,154,.35),0_16px_34px_rgba(0,0,0,.28)]" />
                <span className="absolute inset-[10px] flex items-center justify-center rounded-full p-8 text-start">
                  <AnimatePresence mode="wait">
                    {!open ? (
                      <motion.span key="a" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-[23px] font-medium leading-tight text-[#6d56c4] text-sea">
                        {t({ en: "Click on the magnifying glass to see what’s inside", ar: "اضغط على العدسة لتعرف ما بالداخل" })}
                      </motion.span>
                    ) : (
                      <motion.ul key="b" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="w-full space-y-1.5 text-deep">
                        {capability.map((c) => (
                          <li key={c.n} className="flex items-baseline justify-between gap-2 border-b border-sea/20 pb-1">
                            <span className="font-display text-xl uppercase tracking-wider text-sea">{t(c.key)}</span>
                            <span className="font-display text-3xl leading-none text-deep">
                              <Counter to={c.n} duration={1.4} />
                              <small className="ms-1 font-body text-[11px] text-deep/60">{t({ en: "kg/day", ar: "كجم/يوم" })}</small>
                            </span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============================== PROCESS (sticky) =============================== */
function Process() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setIdx(Math.min(process5.length - 1, Math.max(0, Math.floor(v * process5.length * 0.999)))));
  const active = process5[idx];
  const lastStep = [0, 3, 4, 5, 7];

  return (
    <section className="relative bg-paper">
      <TornDivider from="#21409a" to="#f3f4f7" seed={23} />
      <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-12">
        <Headline
          size="mega"
          lines={[
            { text: { en: "From sea", ar: "من البحر" }, tone: "blue" },
            { text: { en: "to your door", ar: "إلى بابك" }, tone: "ink", indent: 1 },
          ]}
        />
        <Reveal className="mt-8 max-w-[420px] md:ms-[19%]">
          <p className="text-[20px] leading-snug text-deep/80">
            {t({ en: "Eight careful steps, one cold chain. Scroll to follow the catch.", ar: "ثماني خطوات دقيقة وسلسلة تبريد واحدة. مرّر لتتبع رحلة الصيد." })}
          </p>
        </Reveal>
      </div>

      {/* desktop sticky */}
      <div ref={ref} className="relative hidden md:block" style={{ height: `${process5.length * 85}vh` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 items-center gap-16 px-6">
            <div className="relative aspect-square w-full max-w-[520px] justify-self-center">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={active.k}
                  initial={{ opacity: 0, scale: 0.9, rotate: -3, y: 40 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                  exit={{ opacity: 0, scale: 1.05, y: -40 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <IllusCard src={asset(active.img)} className="h-full w-full" />
                </motion.div>
              </AnimatePresence>
              <Bubble size={64} className="bob -end-6 top-6" />
              <Bubble size={34} className="bob-slow -start-4 bottom-10" />
            </div>
            <div>
              <AnimatePresence mode="wait">
                <motion.div key={active.k} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                  <div className="font-display text-[170px] leading-[0.8] text-sun [-webkit-text-stroke:2px_#21409a]">{active.k}</div>
                  <h3 className="mt-4 font-display text-6xl uppercase text-sea">{t(active.title)}</h3>
                  <p className="mt-5 max-w-[470px] text-[17px] leading-relaxed text-deep/75">{t(active.text)}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-10 flex flex-wrap gap-2">
                {steps8.map((s, i) => (
                  <span key={i} title={t(s)} className={cn("flex h-9 w-9 items-center justify-center rounded-full font-display text-lg transition-all duration-500", i <= lastStep[idx] ? "scale-110 bg-sea text-white" : "bg-white text-sea ring-1 ring-edge")}>
                    {i + 1}
                  </span>
                ))}
              </div>
              <div className="mt-6 h-[3px] w-full max-w-[470px] overflow-hidden rounded bg-edge/50">
                <motion.div className="h-full origin-left bg-sun rtl:origin-right" style={{ scaleX: scrollYProgress }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* mobile */}
      <div className="mx-auto max-w-[1200px] space-y-16 px-6 pb-20 md:hidden">
        {process5.map((p, i) => (
          <Reveal key={p.k}>
            <IllusCard src={asset(p.img)} className="mx-auto aspect-square w-full max-w-[340px]" tilt={i % 2 ? 2 : -2} />
            <div className="mt-6 font-display text-6xl text-sun [-webkit-text-stroke:1.5px_#21409a]">{p.k}</div>
            <h3 className="font-display text-4xl uppercase text-sea">{t(p.title)}</h3>
            <p className="mt-3 text-deep/75">{t(p.text)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* =============================== PRODUCT RAIL =============================== */
function Rail() {
  const { t, isAr } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 340 * (isAr ? -1 : 1), behavior: "smooth" });
  return (
    <section className="relative overflow-hidden bg-paper pb-28 pt-12">
      <div className="mx-auto max-w-[1200px] px-6">
        <Headline
          size="md"
          lines={[
            { text: { en: "From the Gulf", ar: "من الخليج" }, tone: "blue" },
            { text: { en: "to every table", ar: "إلى كل مائدة" }, tone: "ink", indent: 1 },
          ]}
        />
        <div className="mt-10 flex items-end justify-between gap-6 md:ms-[19%]">
          <p className="max-w-[420px] text-[20px] leading-snug text-deep/80">
            {t({ en: "Wild-caught, farmed and imported — more than 110 products, from Hamour to Atlantic salmon.", ar: "صيد طبيعي ومستزرع ومستورد — أكثر من 110 منتجات، من الهامور إلى السلمون الأطلسي." })}
          </p>
          <div className="hidden gap-3 md:flex">
            <button onClick={() => scroll(-1)} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-sea shadow transition hover:bg-sea hover:text-white" aria-label="prev">
              <ArrowLeft className="rtl:rotate-180" />
            </button>
            <button onClick={() => scroll(1)} className="flex h-12 w-12 items-center justify-center rounded-full bg-sea text-white shadow transition hover:bg-sun hover:text-deep" aria-label="next">
              <ArrowRight className="rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>

      <div ref={ref} className="no-scrollbar mt-6 flex gap-5 overflow-x-auto px-6 pb-24 pt-10 md:px-[max(24px,calc((100vw-1200px)/2))]">
        {categories.map((c, i) => (
          <Reveal key={c.key} delay={i * 0.06} variant="up" className={cn("shrink-0", i % 2 ? "md:mt-24" : "")}>
            <Link to={`/products?cat=${encodeURIComponent(c.key)}`} className="group relative block h-[420px] w-[300px]">
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04] group-hover:rotate-[1.5deg]"
                style={{
                  clipPath: `url(#blob-${c.shape})`,
                  background: "repeating-conic-gradient(from -30deg at 50% 105%, #e4e9f8 0deg 7deg, #f7f8fd 7deg 14deg)",
                }}
              />
              <div className="absolute inset-0 outline-white" style={{ pointerEvents: "none" }} />
              <div className="relative z-10 px-12 pt-16 text-center">
                <h3 className="text-[23px] leading-tight text-deep/85">{t(c.name)}</h3>
                <p className="mt-2 text-[14px] text-deep/60">{t(c.blurb)}</p>
              </div>
              <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
                <div className="h-[168px] w-[168px] overflow-hidden rounded-full ring-[5px] ring-white shadow-[0_18px_28px_rgba(8,48,80,.28)] transition-transform duration-700 group-hover:-translate-y-4 group-hover:rotate-6">
                  <img src={asset(c.img)} alt={t(c.name)} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1200px] justify-center px-6">
        <BlobButton to="/products" tone="sun" seed={5}>
          {t({ en: "Browse the full catalogue", ar: "تصفح الكتالوج الكامل" })} <ArrowUpRight className="h-5 w-5" />
        </BlobButton>
      </div>
    </section>
  );
}

/* =============================== MAP =============================== */
function MapSection() {
  const { t } = useLang();
  const [active, setActive] = useState<string>("hq");
  const pin = pins.find((p) => p.k === active)!;
  return (
    <section className="relative">
      <TornDivider from="#f3f4f7" to="#ffd400" seed={13} edge="#f2c900" />
      <div className="watercolor-sun grain relative overflow-hidden pb-40 pt-4">
        <Bubble size={80} className="bob end-[6%] top-12" />
        <div className="relative mx-auto max-w-[1200px] px-6">
          <Headline
            size="mega"
            lines={[
              { text: { en: "All over", ar: "في كل" }, tone: "blue" },
              { text: { en: "the Kingdom", ar: "أنحاء المملكة" }, tone: "ink", indent: 1 },
            ]}
          />
          <div className="mt-14 grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Reveal>
                <p className="max-w-[400px] text-[18px] leading-relaxed text-deep/85">
                  {t({
                    en: "The factory is strategically located near the local fish market, so raw material moves easily with minimal damage or quality deterioration. Cold storage units in Riyadh and Jeddah extend our reach across the Kingdom.",
                    ar: "يقع المصنع في موقع استراتيجي قرب سوق السمك المحلي، لتنتقل المواد الخام بسهولة وبأقل ضرر أو تدهور في الجودة. وتمتد شبكتنا عبر المملكة بوحدات تخزين وتبريد في الرياض وجدة.",
                  })}
                </p>
              </Reveal>
              <Reveal delay={0.15} className="mt-8">
                <AnimatePresence mode="wait">
                  <motion.div key={pin.k} initial={{ opacity: 0, y: 20, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: -1.5 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
                    <TornNote tone="white" seed={41} w={420} h={170} className="max-w-[420px] px-8 py-8">
                      <p className="font-hand text-[30px] leading-none text-sea">{t(pin.name)}</p>
                      <p className="mt-3 text-[15px] leading-snug text-deep/75">{t(pin.d)}</p>
                    </TornNote>
                  </motion.div>
                </AnimatePresence>
                <p className="mt-5 ms-3 -rotate-2 font-hand text-[24px] text-sea">
                  {t({ en: "Click on a point on the map to find out more", ar: "اضغط على نقطة في الخريطة لتعرف المزيد" })}
                </p>
              </Reveal>
            </div>
            <Reveal variant="zoom">
              <div className="relative mx-auto aspect-[1520/1400] w-full max-w-[560px] overflow-hidden rounded-[28px] bg-white shadow-[0_24px_50px_rgba(8,48,80,.22)] ring-8 ring-white/70">
                <img src={asset("img/map-ksa.png")} alt="Alkhazar locations across Saudi Arabia" className="h-full w-full object-cover" />
                {pins.map((p) => (
                  <button
                    key={p.k}
                    onClick={() => setActive(p.k)}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    aria-label={t(p.name)}
                  >
                    <span className="pulse-ring absolute inset-0 -m-3 rounded-full bg-sea/50" />
                    <span className={cn("relative block h-8 w-8 rounded-full border-4 transition", active === p.k ? "scale-110 border-sea bg-sun" : "border-sea/80 bg-sun/60")} />
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          {/* right by the sea */}
          <div className="mt-28 grid items-center gap-12 md:grid-cols-[1fr_1fr]">
            <Reveal variant="right" className="order-2 md:order-1">
              <IllusCard src={asset("img/map-qatif.jpg")} tilt={-2} className="mx-auto aspect-[1213/1728] w-full max-w-[340px]" />
            </Reveal>
            <div className="order-1 md:order-2">
              <Headline
                size="sm"
                lines={[
                  { text: { en: "Right by", ar: "على مقربة" }, tone: "blue" },
                  { text: { en: "the sea", ar: "من البحر" }, tone: "ink" },
                ]}
              />
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-deep/85">
                  {t({
                    en: "Beside Qatif’s old fish market, with Dammam, Tarut and Jubail fish markets, the port and Dammam airport all close at hand — we move goods by air, sea and land at the optimum pace.",
                    ar: "بجوار سوق السمك القديم في القطيف، وبالقرب من أسواق الدمام وتاروت والجبيل والميناء ومطار الدمام، ننقل البضائع جواً وبحراً وبراً بأنسب وتيرة.",
                  })}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============================== TRUST =============================== */
function Trust() {
  const { t } = useLang();
  const row = [...clients, ...clients];
  return (
    <section className="relative overflow-hidden bg-paper pb-24 pt-8">
      <TornDivider from="#ffd400" to="#f3f4f7" seed={17} edge="#b6c1e6" className="-mt-px" />
      <div className="relative mx-auto max-w-[1200px] px-6 pt-6">
        <Headline
          size="md"
          lines={[
            { text: { en: "Certified", ar: "معتمدون" }, tone: "blue" },
            { text: { en: "& trusted", ar: "وموثوقون" }, tone: "ink", indent: 1 },
          ]}
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {certs.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.07} variant="zoom">
              <Link to="/quality" className="group flex h-full flex-col items-center rounded-2xl bg-white p-5 text-center shadow-[0_10px_30px_rgba(33,64,154,.08)] transition hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(33,64,154,.18)]">
                <div className="h-36 w-full overflow-hidden rounded-lg bg-mist">
                  <img src={asset(c.img)} alt={c.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="mt-4 font-display text-2xl text-sea">{c.name}</div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-8 md:gap-14">
          {productCerts.map((c) => (
            <div key={c.logo} className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white p-4 ring-2 ring-sun">
                <img src={asset(c.logo)} alt="" className="max-h-full max-w-full object-contain" />
              </div>
              <span className="max-w-[130px] text-xs text-deep/70">{t(c.name)}</span>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="mt-24">
        <div className="mx-auto mb-8 max-w-[1200px] px-6">
          <Eyebrow>{t({ en: "Key clients", ar: "أبرز عملائنا" })}</Eyebrow>
        </div>
        <div className="overflow-hidden">
          <div className="marquee flex w-max gap-6 py-4">
            {row.map((c, i) => (
              <div key={i} className="flex h-[132px] w-[132px] shrink-0 items-center justify-center rounded-full bg-white p-6 ring-2 ring-sun transition hover:scale-110 hover:ring-4">
                <img src={asset(c.logo)} alt={c.name} loading="lazy" className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============================== CTA =============================== */
function CTA() {
  const { t, isAr } = useLang();
  return (
    <section className="relative overflow-hidden bg-paper pb-36 pt-24">
      {/* pendant */}
      <motion.div
        className="absolute start-[80%] top-0 z-10 hidden origin-top md:block"
        animate={{ rotate: [-4, 4, -4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mx-auto h-[120px] w-[2px] bg-sea/60" />
        <div className="-mt-1 flex h-24 w-24 items-center justify-center rounded-full bg-sun shadow-[0_14px_24px_rgba(8,48,80,.25)] ring-4 ring-white">
          <img src={brand.icon("blue")} alt="" className="w-16" />
        </div>
      </motion.div>
      <Bubble size={60} className="bob end-[10%] top-[30%]" />
      <div className="relative mx-auto max-w-[1200px] px-6">
        <Headline
          size="mega"
          lines={[
            { text: { en: "If you want", ar: "إذا أردت" }, tone: "ink" },
            { text: { en: "to know more", ar: "أن تعرف أكثر" }, tone: "blue", indent: 1 },
            {
              text: isAr ? "عن الخزر" : (
                <>
                  AB<InlineImg src={asset("img/mussels.jpg")} />UT US
                </>
              ),
              tone: "ink",
              indent: 1,
            },
          ]}
        />
        <div className="mt-14 grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <Reveal>
            <TornNote tone="foam" seed={55} rotate={-3} w={300} h={110} className="px-8 py-6">
              <p className="font-hand text-[24px] leading-tight text-sea">{t({ en: "Tell us what you need — we’ll bring the catch.", ar: "أخبرنا بما تحتاج — ونحن نحضر الصيد." })}</p>
            </TornNote>
          </Reveal>
          <Reveal delay={0.15} className="md:ms-[8%]">
            <p className="max-w-[460px] text-[20px] leading-snug text-deep/80">
              {t({ en: "From whole Gulf catch to ready-to-cook ranges — wholesale, industrial, retail and food-service orders are welcome.", ar: "من صيد الخليج الكامل إلى المنتجات الجاهزة للطهي — نرحب بطلبات الجملة والصناعة والتجزئة والضيافة." })}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <BlobButton to="/contact" seed={6}>{t({ en: "Contact us", ar: "تواصل معنا" })} <ArrowUpRight className="h-5 w-5" /></BlobButton>
              <BlobButton to="/services" tone="sea" seed={8}>{t({ en: "Our services", ar: "خدماتنا" })}</BlobButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Glance />
      <Process />
      <Rail />
      <MapSection />
      <Trust />
      <CTA />
    </>
  );
}
