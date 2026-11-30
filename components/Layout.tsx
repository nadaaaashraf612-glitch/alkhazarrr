import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, MapPin, X } from "lucide-react";
import { brand } from "@/lib/assets";
import { useLang } from "@/lib/i18n";
import { bankOfWords, company, nav } from "@/data/content";
import { Bubble, Headline, ShapeDefs, TornDivider } from "@/components/ui";
import { cn } from "@/utils/cn";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/* ---------------- smooth scroll + scroll to top ---------------- */
function useLenis() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    const l = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (l) l.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/* ---------------- Page transition curtain ---------------- */
function Curtain() {
  const { pathname } = useLocation();
  return (
    <AnimatePresence>
      <motion.div
        key={pathname}
        className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-sea"
        initial={{ y: "0%" }}
        animate={{ y: "-101%" }}
        transition={{ duration: 1.05, delay: 0.5, ease: EASE }}
        style={{ borderBottomLeftRadius: "50% 90px", borderBottomRightRadius: "50% 90px" }}
      >
        <motion.img
          src={brand.icon("white")}
          alt=""
          className="w-28 md:w-36"
          initial={{ scale: 0.7, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: [0, 1, 1, 0], rotate: 0 }}
          transition={{ duration: 0.9, times: [0, 0.3, 0.8, 1] }}
        />
        <div className="absolute inset-x-0 bottom-0 h-10 wave-lines opacity-40" />
      </motion.div>
    </AnimatePresence>
  );
}

/* ---------------- Ribbons + side tab ---------------- */
function Ribbons() {
  const { t } = useLang();
  const rib = "paper-shadow relative inline-block bg-[#d9d9db] ps-4 pe-7 py-1 text-deep/80";
  return (
    <div className="pointer-events-none fixed start-0 top-5 z-40 hidden flex-col gap-[3px] md:flex">
      <span className={cn(rib, "font-display text-[19px] tracking-wider")} style={{ clipPath: "polygon(0 0,100% 0,92% 100%,0 100%)" }}>
        {t({ en: "EST. 1947", ar: "منذ 1947" })}
      </span>
      <span className={cn(rib, "font-display text-[19px] tracking-wider")} style={{ clipPath: "polygon(0 0,96% 0,100% 100%,0 100%)" }}>
        {t({ en: "FSSC · HACCP · HALAL", ar: "FSSC · HACCP · حلال" })}
      </span>
    </div>
  );
}

function SideTab() {
  const { t } = useLang();
  return (
    <Link
      to="/quality"
      className="fixed start-0 top-[26%] z-40 hidden h-[170px] w-[53px] flex-col items-center justify-between rounded-e-sm bg-white py-4 shadow-[0_6px_20px_rgba(8,48,80,.15)] transition-all hover:w-[62px] md:flex"
    >
      <img src={brand.icon("blue")} alt="" className="w-7" />
      <span className="font-display text-lg tracking-[0.12em] text-deep [writing-mode:vertical-rl] rtl:rotate-0 ltr:rotate-180">
        {t({ en: "CERTIFIED", ar: "معتمدون" })}
      </span>
    </Link>
  );
}

/* ---------------- Header ---------------- */
function Header({ onOpen }: { onOpen: () => void }) {
  const { lang, toggle, t } = useLang();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useEffect(() => scrollY.on("change", (v) => setShow(v > 160)), [scrollY]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <>
      <motion.header style={{ opacity }} className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 pt-6 md:ps-[210px] md:pe-12">
          <Link to="/" className="flex items-center gap-3" aria-label="Alkhazar">
            <img src={brand.icon("blue")} alt="" className="h-12 md:h-14" />
            <img src={brand.wordmark("blue")} alt="Alkhazar" className="hidden h-6 sm:block md:h-7" />
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {nav.slice(0, 6).map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => cn("link-u text-[15px] text-deep", isActive && "text-sea")}>
                {t(n.label)}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3 text-[15px]">
            <button onClick={() => lang !== "ar" && toggle()} className={cn("transition-colors", lang === "ar" ? "font-bold text-sea" : "text-deep/50 hover:text-deep")}>AR</button>
            <span className="text-deep/30">|</span>
            <button onClick={() => lang !== "en" && toggle()} className={cn("transition-colors", lang === "en" ? "font-bold text-sea" : "text-deep/50 hover:text-deep")}>EN</button>
            <button onClick={onOpen} className="ms-3 flex h-11 items-center gap-2 rounded-full bg-sea px-5 text-white transition-transform hover:scale-105 lg:hidden" aria-label="Menu">
              {t({ en: "Menu", ar: "القائمة" })}
            </button>
          </div>
        </div>
      </motion.header>

      {/* floating pearl burger */}
      <AnimatePresence>
        {show && (
          <motion.button
            key="burger"
            onClick={onOpen}
            aria-label="Menu"
            initial={{ scale: 0, opacity: 0, rotate: -90 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.08 }}
            className="fixed end-5 top-4 z-[70] flex h-[60px] w-[60px] flex-col items-center justify-center gap-[6px] rounded-full md:end-8"
            style={{
              background: "radial-gradient(circle at 32% 28%, #fff, #dfe5f7 55%, #aab8e6 100%)",
              boxShadow: "inset 0 0 0 3px rgba(255,255,255,.8), 0 8px 22px rgba(33,64,154,.28)",
            }}
          >
            <span className="h-[2px] w-7 bg-sea" />
            <span className="h-[2px] w-7 bg-sea" />
            <span className="h-[2px] w-7 bg-sea" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------------- Full screen menu ---------------- */
function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, lang, toggle } = useLang();
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu"
          className="watercolor-sea grain fixed inset-0 z-[80] overflow-y-auto text-white"
          initial={{ clipPath: "circle(0% at calc(100% - 60px) 46px)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 60px) 46px)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 60px) 46px)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <img src={brand.icon("white")} alt="" className="pointer-events-none absolute -bottom-24 -end-24 w-[520px] opacity-[0.06]" />
          <button onClick={onClose} aria-label="Close" className="absolute end-6 top-5 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white text-sea transition-transform hover:rotate-90">
            <X />
          </button>
          <div className="mx-auto flex min-h-full max-w-[1200px] flex-col justify-center gap-10 px-6 py-24 md:flex-row md:items-center md:justify-between">
            <ul className="space-y-1">
              {nav.map((n, i) => (
                <motion.li key={n.to} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                  <NavLink to={n.to} end={n.to === "/"} onClick={onClose} className={({ isActive }) => cn("group flex items-baseline gap-4 font-display text-[clamp(44px,8vw,96px)] leading-[1.02] uppercase transition-colors hover:text-sun", isActive ? "text-sun" : "text-white")}>
                    <span className="font-body text-sm text-white/40 group-hover:text-sun">0{i + 1}</span>
                    {t(n.label)}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="max-w-[300px] space-y-6 text-white/80">
              <img src={brand.logoEn("white")} alt="Alkhazar" className="w-44" />
              <p className="text-sm leading-relaxed">{t(company.address)}</p>
              <p className="text-sm">{company.web}</p>
              <button onClick={toggle} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2 text-sm hover:bg-white hover:text-sea">
                {lang === "en" ? "العربية" : "English"}
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  const { t, isAr } = useLang();
  return (
    <footer className="relative">
      <TornDivider from="#f3f4f7" to="#21409a" seed={9} />
      <div className="watercolor-sea grain relative overflow-hidden pb-10 text-white">
        <Bubble size={90} className="bob start-[6%] top-10 opacity-60" />
        <Bubble size={46} className="bob-slow end-[18%] top-24 opacity-60" />
        <div className="absolute bottom-[96px] end-[6%] hidden h-[300px] w-[300px] rounded-full bg-sun md:block" style={{ clipPath: "inset(0 0 50% 0)" }} />
        <div className="relative z-10 mx-auto max-w-[1200px] px-6 pt-6">
          <Headline
            size="md"
            lines={[
              { text: { en: "The way we", ar: "طريقتنا مع" }, tone: "white" },
              { text: { en: "‘Sea’ food", ar: "المأكولات البحرية" }, tone: "sun", indent: 1 },
            ]}
          />
          <div className="mt-16 grid gap-12 md:grid-cols-[1.1fr_1fr_1fr]">
            <div className="space-y-5">
              <img src={isAr ? brand.logoAr("white") : brand.logoEn("white")} alt="Alkhazar" className="w-64" />
              <p className="max-w-sm text-white/75">
                {t({
                  en: "Energetic. Confident. Clean. Seafood processors bringing the Gulf’s finest catch to local and global tables since 1947.",
                  ar: "حيوية. ثقة. نقاء. نحن معالجو مأكولات بحرية نصل بأجود صيد الخليج إلى الموائد المحلية والعالمية منذ عام 1947.",
                })}
              </p>
            </div>
            <div>
              <h4 className="mb-5 font-display text-2xl text-sun">{t({ en: "Explore", ar: "استكشف" })}</h4>
              <ul className="space-y-2">
                {nav.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="link-u inline-flex items-center gap-2 text-white/85 hover:text-white">
                      <span className="h-2 w-2 rounded-full bg-sun" /> {t(n.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-5 font-display text-2xl text-sun">{t({ en: "Visit us", ar: "زورونا" })}</h4>
              <p className="flex gap-3 text-white/85">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-sun" />
                {t(company.address)}
              </p>
              <a href={`https://${company.web}`} target="_blank" rel="noreferrer" className="link-u mt-4 inline-flex items-center gap-1 text-white">
                {company.web} <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="relative z-10 mt-14 overflow-hidden border-y border-white/15 py-4">
          <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-4xl uppercase text-white/70">
            {[...bankOfWords, ...bankOfWords, ...bankOfWords, ...bankOfWords].map((w, i) => (
              <span key={i} className="flex items-center gap-10">
                {t(w)} <img src={brand.icon("yellow")} alt="" className="h-8" />
              </span>
            ))}
          </div>
        </div>
        <div className="relative z-10 mx-auto mt-8 flex max-w-[1200px] flex-col justify-between gap-2 px-6 text-sm text-white/60 md:flex-row">
          <span>© {new Date().getFullYear()} {t(company.name)}. {t({ en: "All rights reserved.", ar: "جميع الحقوق محفوظة." })}</span>
          <span>{t({ en: "Seafood Processors · Dammam · Qatif · Riyadh · Jeddah", ar: "معالجو المأكولات البحرية · الدمام · القطيف · الرياض · جدة" })}</span>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useLenis();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const l = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (l) (open ? l.stop() : l.start());
  }, [open]);
  return (
    <>
      <ShapeDefs />
      <ScrollTop />
      <Curtain />
      <Ribbons />
      <SideTab />
      <Header onOpen={() => setOpen(true)} />
      <Menu open={open} onClose={() => setOpen(false)} />
      <main key={pathname}>{children}</main>
      <Footer />
    </>
  );
}
