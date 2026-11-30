import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, Search, Send } from "lucide-react";
import raw from "@/data/products.json";
import { asset, brand } from "@/lib/assets";
import { useLang } from "@/lib/i18n";
import { categories, originAr, subAr } from "@/data/content";
import { BlobButton, BlobImage, Bubble, PageHero, Reveal, TornDivider } from "@/components/ui";
import { cn } from "@/utils/cn";

type P = { cat: string; sub: string; en: string; local: string | null; ar: string | null; sci: string | null; origin: string | null; size: string | null };
const products = raw as P[];

function Card({ p, picked, toggle, i }: { p: P; picked: boolean; toggle: () => void; i: number }) {
  const { t, isAr } = useLang();
  const origins = (p.origin ?? "").split(",").map((o) => o.trim()).filter(Boolean);
  const sizes = (p.size ?? "").split(",").map((o) => o.trim()).filter(Boolean);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.55, delay: Math.min(i, 12) * 0.035, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex min-h-[250px] flex-col overflow-hidden rounded-[26px] bg-white p-6 shadow-[0_10px_30px_rgba(33,64,154,.08)] ring-1 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_44px_rgba(33,64,154,.2)]",
        picked ? "ring-2 ring-sun" : "ring-edge/50",
      )}
    >
      <div
        className="pointer-events-none absolute -end-16 -top-16 h-52 w-52 rounded-full opacity-70 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-125"
        style={{ background: "repeating-conic-gradient(from 0deg at 50% 50%, #e4e9f8 0deg 9deg, #f6f7fc 9deg 18deg)" }}
      />
      <img src={brand.icon("blue")} alt="" className="pointer-events-none absolute -bottom-6 -end-6 w-28 opacity-[0.06] transition-all duration-700 group-hover:opacity-[0.14] group-hover:-rotate-12" />
      <div className="relative">
        <div className="mb-1 text-xs uppercase tracking-[0.18em] text-sea/70">{isAr ? subAr[p.sub] ?? p.sub : p.sub}</div>
        <h3 className={cn("leading-[1.05] text-deep", isAr ? "text-[30px]" : "font-display text-[34px] uppercase")}>
          {isAr ? p.ar ?? p.en : p.en}
        </h3>
        {(isAr ? p.en : p.ar) && (
          <div className={cn("mt-1 text-sea", isAr ? "font-display text-lg tracking-wider" : "text-[22px]")} dir={isAr ? "ltr" : "rtl"} style={{ textAlign: isAr ? "right" : "left" }}>
            {isAr ? p.en : p.ar}
          </div>
        )}
        {p.local && p.local !== p.en && <div className="mt-2 text-sm text-deep/60">{t({ en: "Local name", ar: "الاسم المحلي" })}: <b className="font-normal text-deep">{p.local}</b></div>}
        {p.sci && <div className="mt-1 text-[13px] italic text-deep/55">{p.sci}</div>}
      </div>
      <div className="relative mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
        <div className="flex flex-wrap gap-1.5">
          {origins.map((o) => (
            <span key={o} className="rounded-full bg-foam px-3 py-1 text-xs text-sea">{isAr ? originAr[o] ?? o : o}</span>
          ))}
          {sizes.map((o) => (
            <span key={o} className="rounded-full bg-sun/30 px-3 py-1 text-xs text-deep">{o}</span>
          ))}
        </div>
        <button
          onClick={toggle}
          aria-label="Add to enquiry"
          className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300", picked ? "bg-sun text-deep rotate-0" : "bg-sea text-white hover:bg-sun hover:text-deep hover:rotate-90")}
        >
          {picked ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
        </button>
      </div>
    </motion.article>
  );
}

export default function Products() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const nav = useNavigate();
  const cat = params.get("cat") ?? "All";
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<string[]>([]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return products.filter((p) => (cat === "All" || p.cat === cat) && (!s || [p.en, p.ar, p.local, p.sci, p.sub].some((v) => v?.toLowerCase().includes(s))));
  }, [cat, q]);

  const groups = useMemo(() => {
    const m = new Map<string, P[]>();
    list.forEach((p) => m.set(p.sub, [...(m.get(p.sub) ?? []), p]));
    return [...m.entries()];
  }, [list]);

  const catInfo = categories.find((c) => c.key === cat);
  const setCat = (k: string) => {
    const n = new URLSearchParams(params);
    if (k === "All") n.delete("cat");
    else n.set("cat", k);
    setParams(n, { replace: true });
  };
  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  return (
    <>
      <PageHero
        kicker={{ en: "Products", ar: "المنتجات" }}
        lines={[
          { text: { en: "Our", ar: "كتالوج" }, tone: "blue" },
          { text: { en: "catalogue", ar: "منتجاتنا" }, tone: "ink", indent: 1 },
        ]}
        note={{ en: "From wild Gulf Hamour to Atlantic salmon — 88 species and cuts, fresh and frozen, local and global.", ar: "من هامور الخليج الطبيعي إلى السلمون الأطلسي — 88 نوعاً وقطعة، طازجة ومجمدة، محلية وعالمية." }}
        image={asset("img/tuna.jpg")}
        imageShape={3}
      />
      <TornDivider from="#f3f4f7" to="#ffffff" seed={14} />

      <section className="relative min-h-[60vh] overflow-hidden bg-white pb-36 pt-6">
        <Bubble size={70} className="bob start-[3%] top-24 hidden md:block" />
        <div className="mx-auto max-w-[1200px] px-6">
          {/* controls */}
          <div className="sticky top-3 z-30 mb-10 rounded-[28px] bg-white/85 p-3 shadow-[0_10px_30px_rgba(33,64,154,.12)] ring-1 ring-edge/60 backdrop-blur md:p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
                {[{ key: "All", name: { en: "All", ar: "الكل" } }, ...categories].map((c) => (
                  <button
                    key={c.key}
                    onClick={() => setCat(c.key)}
                    className={cn("shrink-0 rounded-full px-5 py-2 text-[15px] transition-all duration-300", cat === c.key ? "bg-sea text-white shadow-lg" : "bg-foam text-sea hover:bg-sun hover:text-deep")}
                  >
                    {t(c.name)}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 rounded-full bg-paper px-4 py-2 ring-1 ring-edge/70 focus-within:ring-2 focus-within:ring-sea">
                <Search className="h-4 w-4 text-sea" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t({ en: "Search species, Arabic or scientific name…", ar: "ابحث بالاسم أو الاسم العلمي…" })} className="w-full min-w-[220px] bg-transparent text-sm outline-none placeholder:text-deep/40" />
              </label>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {catInfo && (
              <motion.div key={catInfo.key} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-14 flex flex-col items-center gap-8 md:flex-row">
                <BlobImage src={asset(catInfo.img)} shape={catInfo.shape} className="h-[200px] w-[220px] shrink-0" />
                <div>
                  <h2 className="font-display text-5xl uppercase text-sea md:text-6xl">{t(catInfo.name)}</h2>
                  <p className="mt-2 text-lg text-deep/70">{t(catInfo.blurb)}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {groups.length === 0 && (
            <div className="py-24 text-center text-xl text-deep/60">{t({ en: "No products match your search.", ar: "لا توجد منتجات مطابقة لبحثك." })}</div>
          )}

          {groups.map(([sub, items]) => (
            <div key={sub} className="mb-16">
              <Reveal variant="right" className="mb-6 flex items-center gap-4">
                <h3 className="font-display text-3xl uppercase text-deep md:text-4xl">{t({ en: sub, ar: subAr[sub] ?? sub })}</h3>
                <span className="h-[2px] flex-1 bg-edge/60" />
                <span className="rounded-full bg-sun px-3 py-0.5 font-display text-lg text-deep">{items.length}</span>
              </Reveal>
              <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {items.map((p, i) => (
                    <Card key={p.en + p.sub + (p.size ?? "") + i} p={p} i={i} picked={picked.includes(p.en)} toggle={() => toggle(p.en)} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          ))}

          <Reveal className="mt-10 flex flex-col items-center gap-3 text-center">
            <p className="max-w-[540px] text-deep/70">
              {t({ en: "Don’t see the cut or size you need? We customise processing, packaging and specifications to your order.", ar: "لم تجد القطعة أو الحجم المطلوب؟ نخصص المعالجة والتعبئة والمواصفات وفق طلبك." })}
            </p>
            <BlobButton to="/contact" seed={9}>{t({ en: "Ask for a custom order", ar: "اطلب منتجاً مخصصاً" })}</BlobButton>
          </Reveal>
        </div>
      </section>

      {/* enquiry bar */}
      <AnimatePresence>
        {picked.length > 0 && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
            className="fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-[640px] items-center justify-between gap-4 rounded-full bg-sea px-6 py-3 text-white shadow-[0_18px_40px_rgba(8,48,80,.4)]"
          >
            <span className="text-[15px]">
              <b className="me-2 rounded-full bg-sun px-3 py-0.5 font-display text-lg text-deep">{picked.length}</b>
              {t({ en: "products selected", ar: "منتجات مختارة" })}
            </span>
            <div className="flex items-center gap-2">
              <button onClick={() => setPicked([])} className="px-3 text-sm text-white/70 hover:text-white">{t({ en: "Clear", ar: "مسح" })}</button>
              <button onClick={() => nav("/contact", { state: { items: picked } })} className="flex items-center gap-2 rounded-full bg-sun px-5 py-2.5 font-medium text-deep transition hover:scale-105">
                {t({ en: "Request a quote", ar: "اطلب عرض سعر" })} <Send className="h-4 w-4 rtl:-scale-x-100" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
