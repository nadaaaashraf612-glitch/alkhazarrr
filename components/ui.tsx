import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import { blobPath, tornEdge, tornRect } from "@/lib/shapes";
import { useLang, type L } from "@/lib/i18n";
import { cn } from "@/utils/cn";
import { brand } from "@/lib/assets";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/* Shared SVG clip paths (blobs)                                       */
/* ------------------------------------------------------------------ */
const BLOB_COUNT = 8;
export function ShapeDefs() {
  const paths = useMemo(() => Array.from({ length: BLOB_COUNT }, (_, i) => blobPath(i * 7 + 3, 11, 0.4, 0.5)), []);
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        {paths.map((d, i) => (
          <clipPath key={i} id={`blob-${i}`} clipPathUnits="objectBoundingBox">
            <path d={d} />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Reveal – equivalent of Tilda's fadeinup / fadeindown / zoomin       */
/* ------------------------------------------------------------------ */
type Variant = "up" | "down" | "right" | "left" | "zoom" | "fade";
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 1.0,
  distance = 70,
  className,
  style,
  amount = 0.15,
  as = "div",
}: {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  style?: CSSProperties;
  amount?: number;
  as?: "div" | "li" | "span" | "p";
}) {
  const { dir } = useLang();
  const flip = dir === "rtl" ? -1 : 1;
  const from =
    variant === "up"
      ? { y: distance }
      : variant === "down"
        ? { y: -distance }
        : variant === "right"
          ? { x: -distance * flip }
          : variant === "left"
            ? { x: distance * flip }
            : variant === "zoom"
              ? { scale: 0.88 }
              : {};
  const M = motion[as] as typeof motion.div;
  return (
    <M
      className={className}
      style={style}
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

/* ------------------------------------------------------------------ */
/* Parallax wrapper                                                    */
/* ------------------------------------------------------------------ */
export function Parallax({
  children,
  speed = 0.2,
  className,
  style,
  rotate = 0,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  style?: CSSProperties;
  rotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 300, speed * -300]);
  const r = useTransform(scrollYProgress, [0, 1], [-rotate, rotate]);
  return (
    <motion.div ref={ref} className={className} style={{ ...style, y, rotate: r }}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Counter                                                             */
/* ------------------------------------------------------------------ */
export function Counter({ to, suffix = "", duration = 2.2, className }: { to: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} dir="ltr" className={cn("inline-block", className)}>
      {v.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Headline: staggered mega lines                                      */
/* ------------------------------------------------------------------ */
export type Tone = "ink" | "blue" | "sun" | "white" | "mark";
const toneClass: Record<Tone, string> = {
  ink: "text-deep",
  blue: "text-sea",
  sun: "text-sun",
  white: "text-white",
  mark: "text-deep",
};
export type HLine = { text: ReactNode | L; tone?: Tone; indent?: number };

function HeadLine({ ln, i, delay, eager }: { ln: HLine; i: number; delay: number; eager: boolean }) {
  const { t } = useLang();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const show = eager || inView;
  const content =
    ln.text && typeof ln.text === "object" && "en" in (ln.text as object) && "ar" in (ln.text as object)
      ? t(ln.text as L)
      : (ln.text as ReactNode);
  return (
    <span ref={ref} className="block overflow-hidden pb-[0.22em] -mb-[0.22em]" style={{ paddingInlineStart: `${(ln.indent ?? 0) * 19}%` }}>
      <motion.span
        className={cn("block whitespace-nowrap max-sm:whitespace-normal", toneClass[ln.tone ?? "ink"])}
        initial={{ y: "130%", opacity: 0 }}
        animate={show ? { y: 0, opacity: 1 } : { y: "130%", opacity: 0 }}
        transition={{ duration: 1.1, delay: delay + i * 0.14, ease: EASE }}
      >
        {ln.tone === "mark" ? (
          <span className="relative inline-block">
            <span className="absolute inset-x-[-0.12em] bottom-[0.06em] top-[0.18em] -z-10 -skew-x-6 rounded-[0.1em] bg-sun" />
            {content}
          </span>
        ) : (
          content
        )}
      </motion.span>
    </span>
  );
}

export function Headline({
  lines,
  size = "mega",
  className,
  delay = 0,
  eager = false,
}: {
  lines: HLine[];
  size?: "mega" | "md" | "sm";
  className?: string;
  delay?: number;
  eager?: boolean;
}) {
  const cls = size === "mega" ? "mega" : size === "md" ? "mega-md" : "mega-sm";
  return (
    <h2 className={cn(cls, "relative z-10", className)}>
      {lines.map((ln, i) => (
        <HeadLine key={i} ln={ln} i={i} delay={delay} eager={eager} />
      ))}
    </h2>
  );
}

/** circle photo that replaces a letter inside a headline */
export function InlineImg({ src, className }: { src: string; className?: string }) {
  return (
    <span
      className={cn("mx-[0.02em] inline-block h-[0.72em] w-[0.72em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline ring-[0.03em] ring-white", className)}
    >
      <img src={src} alt="" className="h-full w-full object-cover" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Torn paper note                                                     */
/* ------------------------------------------------------------------ */
export function TornNote({
  children,
  tone = "white",
  seed = 3,
  rotate = 0,
  className,
  w = 420,
  h = 200,
}: {
  children: ReactNode;
  tone?: "white" | "foam" | "sun" | "sea";
  seed?: number;
  rotate?: number;
  className?: string;
  w?: number;
  h?: number;
}) {
  const d = useMemo(() => tornRect(seed, w, h, 7), [seed, w, h]);
  const fill = tone === "white" ? "#f7f8fc" : tone === "foam" ? "#dfe5f7" : tone === "sun" ? "#ffe45c" : "#2d4eae";
  return (
    <div className={cn("paper-shadow relative", className)} style={{ transform: `rotate(${rotate}deg)` }}>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d={d} fill={fill} />
        <path d={d} fill="none" stroke="rgba(33,64,154,0.12)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Blob image                                                          */
/* ------------------------------------------------------------------ */
export function BlobImage({
  src,
  shape = 0,
  className,
  alt = "",
  zoom = true,
  outline = true,
  fit = "cover",
  position,
}: {
  src: string;
  shape?: number;
  className?: string;
  alt?: string;
  zoom?: boolean;
  outline?: boolean;
  fit?: "cover" | "contain";
  position?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], zoom ? [1.2, 1.02] : [1, 1]);
  return (
    <div ref={ref} className={cn(outline && "outline-white", className)}>
      <div className="h-full w-full overflow-hidden" style={{ clipPath: `url(#blob-${shape % BLOB_COUNT})` }}>
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn("h-full w-full", fit === "cover" ? "object-cover" : "object-contain")}
          style={{ scale, objectPosition: position }}
        />
      </div>
    </div>
  );
}

export function IllusCard({ src, className, tilt = -2 }: { src: string; className?: string; tilt?: number }) {
  return (
    <div className={cn("relative", className)} style={{ transform: `rotate(${tilt}deg)` }}>
      <div className="h-full w-full overflow-hidden rounded-[44px] bg-white p-2 shadow-[0_26px_50px_rgba(8,48,80,.22)]">
        <img src={src} alt="" loading="lazy" className="h-full w-full rounded-[38px] object-cover" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Torn divider between sections                                       */
/* ------------------------------------------------------------------ */
export function TornDivider({
  from,
  to,
  seed = 5,
  edge = "#b6c1e6",
  className,
  flip = false,
}: {
  from: string;
  to: string;
  seed?: number;
  edge?: string;
  className?: string;
  flip?: boolean;
}) {
  const [fill, line] = useMemo(() => tornEdge(seed, 180, 52), [seed]);
  return (
    <div className={cn("relative -mb-px block h-[clamp(70px,11vw,170px)] w-full overflow-hidden", className)} style={{ background: from }} aria-hidden>
      <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" style={flip ? { transform: "scaleX(-1)" } : undefined}>
        <path d={line} fill="none" stroke={edge} strokeWidth="9" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity="0.9" />
        <path d={fill} fill={to} />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Decorative                                                          */
/* ------------------------------------------------------------------ */
export function Bubble({ size = 80, className, style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={cn("pointer-events-none absolute rounded-full", className)}
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 32% 28%, rgba(255,255,255,.95), rgba(214,224,247,.55) 45%, rgba(173,190,235,.35) 70%, rgba(255,255,255,.7) 100%)",
        boxShadow: "inset 0 0 0 3px rgba(255,255,255,.75), 0 6px 18px rgba(33,64,154,.12)",
        ...style,
      }}
    />
  );
}

export function WaveStripe({ className, color = "#21409a", opacity = 0.5 }: { className?: string; color?: string; opacity?: number }) {
  return (
    <svg viewBox="0 0 600 50" className={cn("pointer-events-none", className)} fill="none" aria-hidden style={{ opacity }}>
      {[8, 25, 42].map((y) => (
        <path key={y} d={`M0 ${y} Q 37 ${y - 12} 75 ${y} T 150 ${y} T 225 ${y} T 300 ${y} T 375 ${y} T 450 ${y} T 525 ${y} T 600 ${y}`} stroke={color} strokeWidth="4" strokeLinecap="round" />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Blob CTA button                                                     */
/* ------------------------------------------------------------------ */
export function BlobButton({
  children,
  to,
  href,
  onClick,
  tone = "sun",
  seed = 2,
  className,
  type,
}: {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  tone?: "sun" | "sea" | "white";
  seed?: number;
  className?: string;
  type?: "button" | "submit";
}) {
  const d = useMemo(() => blobPath(seed, 10, 0.4, 0.5), [seed]);
  const fill = tone === "sun" ? "#ffd400" : tone === "sea" ? "#21409a" : "#ffffff";
  const color = tone === "sea" ? "text-white" : "text-deep";
  const inner = (
    <>
      <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-[1.07] group-hover:rotate-[-2deg]" aria-hidden>
        <path d={d} fill={fill} />
      </svg>
      <span className={cn("relative z-10 flex items-center gap-2 px-10 py-7 text-center text-[17px] font-medium tracking-wide", color)}>{children}</span>
    </>
  );
  const cls = cn("group relative inline-flex min-w-[240px] items-center justify-center drop-shadow-[0_10px_16px_rgba(8,48,80,.18)]", className);
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noreferrer">{inner}</a>;
  return <button type={type ?? "button"} onClick={onClick} className={cls}>{inner}</button>;
}

/* ------------------------------------------------------------------ */
/* Page hero for inner pages                                           */
/* ------------------------------------------------------------------ */
export function PageHero({
  kicker,
  lines,
  note,
  image,
  imageShape = 1,
  children,
}: {
  kicker: L;
  lines: HLine[];
  note?: L;
  image?: string;
  imageShape?: number;
  children?: ReactNode;
}) {
  const { t } = useLang();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -120]);
  return (
    <section className="relative overflow-hidden bg-paper pb-14 pt-36 md:pt-44">
      <div className="wave-lines drift absolute inset-x-0 bottom-0 top-1/2 opacity-70" />
      <motion.div style={{ y }} className="pointer-events-none absolute -top-20 end-[-6%] w-[min(520px,60vw)] opacity-[0.07]">
        <img src={brand.icon("blue")} alt="" className="w-full" />
      </motion.div>
      <Bubble size={90} className="bob start-[8%] top-[34%] hidden md:block" />
      <Bubble size={46} className="bob-slow end-[24%] top-[26%]" />
      <div className="relative mx-auto max-w-[1200px] px-6">
        <Reveal variant="down" className="mb-6 flex items-center gap-3 text-sm uppercase tracking-[0.28em] text-sea">
          <span className="h-[2px] w-12 bg-sun" /> {t(kicker)}
        </Reveal>
        <Headline lines={lines} size="md" eager />
        <div className="mt-10 grid items-end gap-10 md:grid-cols-[1fr_auto]">
          <div className="ps-0 md:ps-[19%]">
            {note && (
              <Reveal delay={0.5}>
                <p className="max-w-[460px] text-xl leading-snug text-deep/80 md:text-2xl">{t(note)}</p>
              </Reveal>
            )}
            {children}
          </div>
          {image && (
            <Reveal variant="zoom" delay={0.4}>
              <BlobImage src={image} shape={imageShape} className="h-[260px] w-[300px] max-md:hidden" />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/* little helpers */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={cn("mb-4 inline-flex items-center gap-3 text-sm uppercase tracking-[0.28em]", light ? "text-sun" : "text-sea")}>
      <span className="h-[2px] w-10 bg-sun" />
      {children}
    </div>
  );
}

export function useSmoothProgress(target: React.RefObject<HTMLElement | null>, offset: ["start start" | "start end", "end end" | "end start"] = ["start start", "end end"]) {
  const { scrollYProgress } = useScroll({ target, offset });
  return useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
}
