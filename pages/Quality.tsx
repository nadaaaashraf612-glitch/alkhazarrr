import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, FlaskConical, ShieldCheck, Snowflake, X } from "lucide-react";
import { asset } from "@/lib/assets";
import { useLang } from "@/lib/i18n";
import { certs, productCerts } from "@/data/content";
import { BlobButton, BlobImage, Bubble, Headline, PageHero, Reveal, TornDivider } from "@/components/ui";

export default function Quality() {
  const { t } = useLang();
  const [open, setOpen] = useState<string | null>(null);
  const pillars = [
    { icon: ShieldCheck, k: { en: "Food safety first", ar: "سلامة الغذاء أولاً" }, d: { en: "FSSC 22000 (ISO 22000:2018 + ISO/TS 22002-1) covers processing, freezing and packing of fresh & frozen seafood.", ar: "يغطي FSSC 22000 (ISO 22000:2018 + ISO/TS 22002-1) معالجة وتجميد وتعبئة المأكولات البحرية الطازجة والمجمدة." } },
    { icon: FlaskConical, k: { en: "Lab & sensory tests", ar: "فحوص مخبرية وحسية" }, d: { en: "Random sampling, laboratory tests, cooking evaluations and sensory tastings on every batch.", ar: "عينات عشوائية وفحوص مخبرية وتقييم للطهي وتذوق حسي لكل دفعة." } },
    { icon: Snowflake, k: { en: "Unbroken cold chain", ar: "سلسلة تبريد متصلة" }, d: { en: "Controlled temperature at every step — from source to processing facility to your door.", ar: "حرارة مضبوطة في كل خطوة — من المصدر إلى المصنع إلى بابك." } },
    { icon: Award, k: { en: "Certified sustainably", ar: "اعتماد الاستدامة" }, d: { en: "BAP, GLOBALG.A.P., ASC and MSC certificates for aquaculture and sustainable fishing.", ar: "شهادات BAP وGLOBALG.A.P وASC وMSC للاستزراع والصيد المستدام." } },
  ];
  const sel = certs.find((c) => c.name === open);
  return (
    <>
      <PageHero
        kicker={{ en: "Quality & certificates", ar: "الجودة والاعتمادات" }}
        lines={[
          { text: { en: "Quality you", ar: "جودة" }, tone: "blue" },
          { text: { en: "can verify", ar: "يمكن التحقق منها" }, tone: "ink", indent: 1 },
        ]}
        note={{ en: "Every product that enters our factory is held to globally recognised standards, audited by TÜV AUSTRIA.", ar: "كل منتج يدخل مصنعنا يخضع لمعايير معترف بها عالمياً، وتدققها TÜV AUSTRIA." }}
        image={asset("img/localization.jpg")}
        imageShape={5}
      />
      <TornDivider from="#f3f4f7" to="#ffffff" seed={44} />

      <section className="relative overflow-hidden bg-white pb-24 pt-8">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal key={p.k.en} delay={i * 0.1} className={i % 2 ? "lg:mt-10" : ""}>
                <div className="group h-full rounded-[28px] bg-paper p-7 transition duration-500 hover:-translate-y-2 hover:bg-sea hover:text-white">
                  <p.icon className="h-11 w-11 text-sea transition group-hover:text-sun" strokeWidth={1.3} />
                  <h3 className="mt-5 font-display text-3xl uppercase leading-tight">{t(p.k)}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed opacity-75">{t(p.d)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <TornDivider from="#ffffff" to="#21409a" seed={19} />
        <div className="watercolor-sea grain relative overflow-hidden pb-32 pt-6 text-white">
          <Bubble size={80} className="bob end-[8%] top-16 opacity-70" />
          <div className="relative mx-auto max-w-[1200px] px-6">
            <Headline size="md" lines={[{ text: { en: "Our", ar: "شهاداتنا" }, tone: "white" }, { text: { en: "certificates", ar: "المعتمدة" }, tone: "sun", indent: 1 }]} />
            <p className="mt-4 font-hand text-[26px] text-white/80 md:ps-[19%]">{t({ en: "Click a certificate to take a closer look", ar: "اضغط على الشهادة لمعاينتها عن قرب" })}</p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {certs.map((c, i) => (
                <Reveal key={c.name} delay={i * 0.08} variant="zoom">
                  <button onClick={() => setOpen(c.name)} className="group block w-full text-start">
                    <div className="overflow-hidden rounded-xl bg-white p-2 shadow-[0_18px_34px_rgba(0,0,0,.28)] transition duration-500 group-hover:-translate-y-3 group-hover:rotate-1">
                      <img src={asset(c.img)} alt={c.name} loading="lazy" className="aspect-[3/4] w-full object-cover object-top" />
                    </div>
                    <div className="mt-4 font-display text-3xl uppercase text-sun">{c.name}</div>
                    <p className="text-sm leading-snug text-white/75">{t(c.sub)}</p>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative">
        <TornDivider from="#21409a" to="#f3f4f7" seed={27} />
        <div className="relative overflow-hidden bg-paper pb-28 pt-6">
          <div className="mx-auto max-w-[1200px] px-6">
            <Headline size="md" lines={[{ text: { en: "Product", ar: "شهادات" }, tone: "blue" }, { text: { en: "certificates", ar: "المنتجات" }, tone: "ink", indent: 1 }]} />
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {productCerts.map((c, i) => (
                <Reveal key={c.logo} delay={i * 0.1}>
                  <div className="flex h-full flex-col items-center rounded-[28px] bg-white p-8 text-center shadow-[0_12px_30px_rgba(33,64,154,.08)] transition hover:-translate-y-2">
                    <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white p-5 ring-4 ring-sun">
                      <img src={asset(c.logo)} alt="" className="max-h-full max-w-full object-contain" />
                    </div>
                    <p className="mt-5 font-display text-2xl uppercase leading-tight text-sea">{t(c.name)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-24 grid items-center gap-12 md:grid-cols-2">
              <Reveal variant="right"><BlobImage src={asset("img/mangrove.jpg")} shape={6} className="mx-auto aspect-square w-full max-w-[420px]" /></Reveal>
              <Reveal variant="left">
                <h3 className="font-display text-6xl uppercase text-sea">{t({ en: "The future we want", ar: "المستقبل الذي نريده" })}</h3>
                <p className="mt-4 max-w-[480px] text-[17px] leading-relaxed text-deep/75">
                  {t({
                    en: "Tomorrow starts with how we source today. We collaborate with suppliers who share our commitment to certified sustainable fishing and aquaculture, protecting the oceans and the communities that depend on them.",
                    ar: "الغد يبدأ بطريقة توريدنا اليوم. نتعاون مع موردين يشاركوننا الالتزام بالصيد والاستزراع المستدامين المعتمدين، لحماية المحيطات والمجتمعات التي تعتمد عليها.",
                  })}
                </p>
                <div className="mt-8"><BlobButton to="/contact" seed={15}>{t({ en: "Request our certificates", ar: "اطلب شهاداتنا" })}</BlobButton></div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {sel && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-deep/80 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div initial={{ scale: 0.85, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }} className="relative max-h-[92vh] max-w-[720px] overflow-auto rounded-2xl bg-white p-3" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setOpen(null)} className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-sea text-white" aria-label="Close"><X /></button>
              <img src={asset(sel.img)} alt={sel.name} className="w-full rounded-xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
