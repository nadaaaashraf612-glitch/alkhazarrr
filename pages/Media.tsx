import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { asset } from "@/lib/assets";
import { useLang } from "@/lib/i18n";
import { clients, gallery } from "@/data/content";
import { BlobButton, Eyebrow, Headline, PageHero, Reveal, TornDivider } from "@/components/ui";
import { cn } from "@/utils/cn";

export default function Media() {
  const { t } = useLang();
  const [sel, setSel] = useState<number | null>(null);
  return (
    <>
      <PageHero
        kicker={{ en: "Media", ar: "المعرض" }}
        lines={[
          { text: { en: "Awards", ar: "جوائز" }, tone: "blue" },
          { text: { en: "& events", ar: "وفعاليات" }, tone: "ink", indent: 1 },
        ]}
        note={{ en: "Moments from the exhibition floor, award stages and business meetings that carry Alkhazar around the world.", ar: "لحظات من أرض المعارض ومنصات التكريم واجتماعات العمل التي تحمل الخزر إلى العالم." }}
        image={asset("img/award2.jpg")}
        imageShape={6}
      />
      <TornDivider from="#f3f4f7" to="#ffffff" seed={51} />

      <section className="relative overflow-hidden bg-white pb-24 pt-6">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {gallery.map((g, i) => (
              <Reveal key={g.img} delay={(i % 3) * 0.1} className="mb-6 break-inside-avoid">
                <button onClick={() => setSel(i)} className="group relative block w-full overflow-hidden rounded-[26px] shadow-[0_14px_34px_rgba(8,48,80,.15)]">
                  <img src={asset(g.img)} alt={t(g.cap)} loading="lazy" className={cn("w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110", i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]")} />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-deep/80 via-transparent to-transparent p-5 opacity-0 transition duration-500 group-hover:opacity-100">
                    <span className="text-white">{t(g.cap)}</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex justify-center">
            <div className="flex items-center gap-8 rounded-[28px] bg-paper px-10 py-6">
              <img src={asset("certs/norway.png")} alt="Seafood from Norway" className="h-24" />
              <p className="max-w-[320px] text-[15px] text-deep/75">{t({ en: "Proud partners of Seafood from Norway — recognised for our shared commitment to quality.", ar: "فخورون بشراكتنا مع Seafood from Norway — تقديراً لالتزامنا المشترك بالجودة." })}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative">
        <TornDivider from="#ffffff" to="#ffd400" seed={61} edge="#f2c900" />
        <div className="watercolor-sun grain relative overflow-hidden pb-32 pt-6">
          <div className="mx-auto max-w-[1200px] px-6">
            <Eyebrow>{t({ en: "Key clients", ar: "أبرز عملائنا" })}</Eyebrow>
            <Headline size="md" lines={[{ text: { en: "Trusted by", ar: "ثقة" }, tone: "blue" }, { text: { en: "the best tables", ar: "أفضل الموائد" }, tone: "ink", indent: 1 }]} />
            <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-7">
              {clients.map((c, i) => (
                <Reveal key={c.name} delay={(i % 7) * 0.05} variant="zoom">
                  <div className="flex aspect-square items-center justify-center rounded-full bg-white p-6 shadow-[0_10px_24px_rgba(8,48,80,.18)] transition hover:scale-110 hover:rotate-3">
                    <img src={asset(c.logo)} alt={c.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-16 flex justify-center">
              <BlobButton to="/contact" tone="sea" seed={13}>{t({ en: "Become our next partner", ar: "كن شريكنا القادم" })}</BlobButton>
            </Reveal>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {sel !== null && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-deep/85 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
            <motion.figure initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="relative max-h-[90vh] max-w-[1000px]" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setSel(null)} className="absolute end-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-sea" aria-label="Close"><X /></button>
              <img src={asset(gallery[sel].img)} alt="" className="max-h-[82vh] rounded-2xl object-contain" />
              <figcaption className="mt-3 text-center text-white">{t(gallery[sel].cap)}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
