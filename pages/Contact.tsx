import { useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, MapPin, Send, Snowflake } from "lucide-react";
import { asset, brand } from "@/lib/assets";
import { useLang } from "@/lib/i18n";
import { company, pins } from "@/data/content";
import { IllusCard, Bubble, PageHero, Reveal, TornDivider, TornNote } from "@/components/ui";
import { cn } from "@/utils/cn";

const field = "w-full rounded-2xl border-0 bg-paper px-5 py-4 text-[16px] text-deep outline-none ring-1 ring-edge/70 transition placeholder:text-deep/40 focus:bg-white focus:ring-2 focus:ring-sea";

export default function Contact() {
  const { t } = useLang();
  const loc = useLocation();
  const items: string[] = (loc.state as { items?: string[] } | null)?.items ?? [];
  const [sent, setSent] = useState(false);
  const [type, setType] = useState("wholesale");
  const types = [
    { k: "wholesale", l: { en: "Wholesale", ar: "جملة" } },
    { k: "industrial", l: { en: "Industrial", ar: "صناعي" } },
    { k: "retail", l: { en: "Retail", ar: "تجزئة" } },
    { k: "food", l: { en: "Food services", ar: "ضيافة" } },
    { k: "other", l: { en: "Other", ar: "أخرى" } },
  ];
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <>
      <PageHero
        kicker={{ en: "Contact us", ar: "تواصل معنا" }}
        lines={[
          { text: { en: "Let’s talk", ar: "لنتحدث" }, tone: "blue" },
          { text: { en: "seafood", ar: "عن البحر" }, tone: "ink", indent: 1 },
        ]}
        note={{ en: "Wholesale, industrial, retail or food service — tell us what you need and our team will get back to you.", ar: "جملة أو صناعي أو تجزئة أو ضيافة — أخبرنا بما تحتاج وسيعود إليك فريقنا." }}
        image={asset("img/event3.jpg")}
        imageShape={7}
      />
      <TornDivider from="#f3f4f7" to="#ffffff" seed={71} />

      <section className="relative overflow-hidden bg-white pb-28 pt-8">
        <Bubble size={80} className="bob end-[4%] top-20 hidden md:block" />
        <div className="mx-auto grid max-w-[1200px] gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal variant="right">
            <div className="relative rounded-[32px] bg-paper p-6 shadow-[0_24px_60px_rgba(33,64,154,.12)] md:p-10">
              <AnimatePresence mode="wait">
                {!sent ? (
                  <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -20 }} className="space-y-5">
                    <h2 className="font-display text-5xl uppercase text-sea">{t({ en: "Send us a message", ar: "أرسل لنا رسالة" })}</h2>
                    <div className="flex flex-wrap gap-2">
                      {types.map((x) => (
                        <button type="button" key={x.k} onClick={() => setType(x.k)} className={cn("rounded-full px-5 py-2 text-sm transition", type === x.k ? "bg-sea text-white" : "bg-white text-sea ring-1 ring-edge hover:bg-sun hover:text-deep")}>
                          {t(x.l)}
                        </button>
                      ))}
                    </div>
                    <div className="grid gap-5 md:grid-cols-2">
                      <input required className={field} placeholder={t({ en: "Full name", ar: "الاسم الكامل" })} />
                      <input className={field} placeholder={t({ en: "Company", ar: "الشركة" })} />
                      <input required type="email" className={field} placeholder={t({ en: "Email", ar: "البريد الإلكتروني" })} />
                      <input type="tel" className={field} placeholder={t({ en: "Phone / WhatsApp", ar: "الهاتف / واتساب" })} />
                    </div>
                    {items.length > 0 && (
                      <div className="rounded-2xl bg-white p-4 ring-1 ring-sun">
                        <div className="mb-2 text-sm text-deep/60">{t({ en: "Products you selected", ar: "المنتجات التي اخترتها" })}</div>
                        <div className="flex flex-wrap gap-2">
                          {items.map((i) => <span key={i} className="rounded-full bg-sun/40 px-3 py-1 text-sm">{i}</span>)}
                        </div>
                      </div>
                    )}
                    <textarea required rows={5} className={field} placeholder={t({ en: "Tell us about your needs — species, cuts, volumes, packaging…", ar: "حدثنا عن احتياجاتك — الأنواع والقطع والكميات والتغليف…" })} />
                    <button className="group inline-flex items-center gap-3 rounded-full bg-sea px-8 py-4 text-lg text-white transition hover:bg-deep">
                      {t({ en: "Send message", ar: "إرسال الرسالة" })}
                      <Send className="h-5 w-5 transition group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center">
                    <motion.img src={brand.icon("blue")} alt="" className="w-32" animate={{ y: [0, -14, 0] }} transition={{ duration: 3, repeat: Infinity }} />
                    <h3 className="mt-6 font-display text-6xl uppercase text-sea">{t({ en: "Thank you!", ar: "شكراً لك!" })}</h3>
                    <p className="mt-3 max-w-[360px] text-deep/70">{t({ en: "Your message is on its way across the Gulf. We’ll be in touch very soon.", ar: "رسالتك في طريقها عبر الخليج. سنتواصل معك قريباً جداً." })}</p>
                    <button onClick={() => setSent(false)} className="mt-6 text-sea underline">{t({ en: "Send another message", ar: "إرسال رسالة أخرى" })}</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal variant="left">
              <TornNote tone="sea" seed={81} w={420} h={300} rotate={1} className="px-9 py-10 text-white">
                <img src={brand.logoEn("white")} alt="Alkhazar" className="mb-6 w-44" />
                <ul className="space-y-4 text-[16px]">
                  <li className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-sun" /> {t(company.address)}</li>
                  <li className="flex gap-3"><Globe className="mt-1 h-5 w-5 shrink-0 text-sun" /> <a className="link-u" href={`https://${company.web}`} target="_blank" rel="noreferrer">{company.web}</a></li>
                </ul>
              </TornNote>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-[28px] bg-paper p-7">
                <h3 className="mb-4 font-display text-3xl uppercase text-sea">{t({ en: "Where to find us", ar: "أين تجدنا" })}</h3>
                <ul className="space-y-3">
                  {pins.map((p) => (
                    <li key={p.k} className="flex items-start gap-3">
                      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sun">{p.k === "hq" ? <MapPin className="h-4 w-4" /> : <Snowflake className="h-4 w-4" />}</span>
                      <div>
                        <div className="font-medium text-deep">{t(p.name)}</div>
                        <div className="text-sm text-deep/65">{t(p.d)}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mx-auto mt-24 grid max-w-[1200px] items-center gap-10 px-6 md:grid-cols-2">
          <Reveal variant="right">
            <IllusCard src={asset("img/map-qatif.jpg")} tilt={-2} className="mx-auto aspect-[1213/1728] w-full max-w-[340px]" />
          </Reveal>
          <Reveal variant="left">
            <h3 className="font-display text-6xl uppercase text-sea">{t({ en: "Right by the sea", ar: "على مقربة من البحر" })}</h3>
            <p className="mt-4 max-w-[460px] text-[17px] leading-relaxed text-deep/75">
              {t({ en: "Our factory in Qatif is minutes from the fish market, the port of Dammam and Dammam airport — visitors and buyers are always welcome with prior arrangement.", ar: "يقع مصنعنا في القطيف على بعد دقائق من سوق السمك وميناء الدمام ومطار الدمام — ونرحب بالزوار والمشترين بموعد مسبق." })}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
