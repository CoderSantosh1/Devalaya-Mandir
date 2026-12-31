'use client';
const live: any = {};
const DEVALAYA_FONTS = {"stylesheet":"https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@300;400;500;600&family=Cinzel:wght@400;500;600;700&display=swap","classes":{"heading":"font-['Cinzel',Georgia,serif]","accent":"font-['Marcellus',Georgia,serif]","body":"font-['Mukta',system-ui,sans-serif]"}};
const PAGE_SECTION_ORDER = ["home","about","sevas","heritage","festivals","special-puja","darshan","contact"];
type SocialIconKey = "instagram" | "facebook" | "youtube" | "twitter";
type AboutStatItem = { id?: string; target: number; suffix?: string; line1: string; line2: string };
function getImageSrc(key: any) {
  if (typeof key !== "string" || !key) return "";
  if (/^(https?:|blob:|data:)/i.test(key) || key.startsWith("assets/")) return key;
  if (key.startsWith("/images/") || key.startsWith("/videos/")) return "assets" + key;
  return (live.images && live.images[key]) || (live.videos && live.videos[key]) || key;
}
function getVideoSrc(key: any) { return getImageSrc(key); }
function ensureDevalayaTheme() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("devalaya-fonts")) {
    const link = document.createElement("link");
    link.id = "devalaya-fonts";
    link.rel = "stylesheet";
    link.href = DEVALAYA_FONTS.stylesheet;
    document.head.appendChild(link);
  }
  if (document.getElementById("devalaya-theme")) return;
  const style = document.createElement("style");
  style.id = "devalaya-theme";
  style.textContent = "[data-site-theme-root]{font-family:var(--font-body,Mukta,system-ui,sans-serif);color:var(--foreground,#FFF3E0);background:var(--hero-bg,#1A0705)}[data-site-theme-root] h1,[data-site-theme-root] h2,[data-site-theme-root] h3,[data-site-theme-root] h4,[data-site-theme-root] h5,[data-site-theme-root] h6{font-family:var(--font-heading,'Cinzel',Georgia,serif)}";
  document.head.appendChild(style);
}
import { mapThemeUploadAssetsInData } from "../../../lib/restaurantFoodAssets";
function normalizePackMedia(value: any): any {
  if (typeof value === "string") {
    const t = value.trim();
    if (/^assets\//i.test(t) && /\.(webp|png|jpe?g|gif|svg|avif|mp4|webm)(\?|$)/i.test(t)) return t.replace(/^assets\//i, "");
    return value;
  }
  if (Array.isArray(value)) return value.map(normalizePackMedia);
  if (value && typeof value === "object") {
    const out: any = {};
    for (const [k, v] of Object.entries(value)) out[k] = normalizePackMedia(v);
    return out;
  }
  return value;
}
function mergePackContent(incoming: any, defaults: any) {
  const base = { ...defaults };
  const srcIn = incoming && typeof incoming === "object" ? incoming : {};
  for (const [k, v] of Object.entries(srcIn)) {
    if (v == null || v === "") continue;
    if (Array.isArray(v) && v.length === 0) continue;
    if (v && typeof v === "object" && !Array.isArray(v) && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) {
      base[k] = { ...base[k], ...v };
    } else {
      base[k] = v;
    }
  }
  return mapThemeUploadAssetsInData(normalizePackMedia(base));
}
function boot(content: any, defaults: any) {
  ensureDevalayaTheme();
  live.images = {};
  live.videos = {};
  return mergePackContent(content, defaults);
}


import { LayoutGroup, MotionConfig } from "framer-motion";

interface MotionProviderProps {
  children: React.ReactNode;
}

function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>{children}</LayoutGroup>
    </MotionConfig>
  );
}


import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

function StatCounter({ target, suffix, line1, line2 }: AboutStatItem) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <div ref={ref}>
      <p
        className={`${DEVALAYA_FONTS.classes.accent} text-2xl sm:text-[1.9rem] leading-tight tracking-[0.03em] text-[var(--primary-bg,#F7B84B)] font-semibold whitespace-nowrap`}
      >
        {count}
        {suffix}
      </p>
      <p className="mt-1 text-sm leading-snug text-[#EBD3B4]">
        <span className="block">{line1}</span>
        <span className="block">{line2}</span>
      </p>
    </div>
  );
}

function AboutSection() {
  const { images, stats, cta } = live.about;

  return (
    <section
      id={live.about.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[var(--hero-bg,#1A0705)] border-t border-[var(--primary-bg,#E8871E)]/30 overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-[#6E1C12]/70 min-h-0 lg:min-h-[540px] xl:min-h-[600px]">
        {/* Editorial copy column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 bg-[var(--hero-bg,#1A0705)] flex items-center justify-start pl-4 xl:pl-6 pr-4 lg:pr-10 xl:pr-12 py-9 sm:py-12 lg:py-16"
        >
          <div className="w-full max-w-[520px]">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm uppercase tracking-[0.18em] text-[var(--primary-bg,#F7B84B)] font-medium">
                {live.about.eyebrow}
              </span>
              <span className="w-14 h-[1.5px] bg-[var(--primary-bg,#E8871E)]" aria-hidden="true" />
            </div>

            <h2
              className={`${DEVALAYA_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase leading-[1.12] tracking-[0.06em] text-[#FFFFFF]`}
            >
              <span className="block">{live.about.titleLine1}</span>
              <span className="block mt-1">{live.about.titleLine2}</span>
            </h2>

            <p
              className={`mt-6 ${DEVALAYA_FONTS.classes.accent} italic text-xl sm:text-[1.45rem] leading-snug text-[var(--primary-bg,#F7B84B)] font-normal`}
            >
              {live.about.tagline}
            </p>

            <p className="mt-4 text-sm sm:text-[15px] leading-[1.8] text-[#EBD3B4] font-light max-w-[460px]">
              {live.about.description}
            </p>

            <div className="w-full h-px bg-[#6E1C12] my-9" />

            {/* Stats counter bar */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-6">
              {stats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={
                    idx === 0
                      ? "pr-2 sm:pr-4 border-r border-[#6E1C12]"
                      : idx === 1
                        ? "px-1 sm:px-3 border-r border-[#6E1C12]"
                        : "pl-1 sm:pl-2"
                  }
                >
                  <StatCounter {...stat} />
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href={cta.href}
                className="group inline-flex items-center gap-3 pb-2 border-b border-[var(--primary-bg,#E8871E)]/75 hover:border-[var(--primary-bg,#F7B84B)] text-sm uppercase tracking-[0.16em] text-[#FFFFFF] hover:text-[var(--primary-bg,#F7B84B)] font-medium transition-colors cursor-pointer"
              >
                <span>{cta.label}</span>
                <ArrowRight className="w-4 h-4 text-[var(--primary-bg,#F7B84B)] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Atelier photo collage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 bg-[var(--hero-bg,#1A0705)] flex items-center justify-center lg:justify-end pl-4 lg:pl-10 xl:pl-12 pr-4 xl:pr-6 py-8 sm:py-12 lg:py-14 overflow-hidden"
        >
          <div className="relative w-full max-w-[620px]">
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[92%]"
            >
              <div className="relative border border-[var(--primary-bg,#E8871E)]/55 overflow-hidden bg-[var(--hero-bg,#1A0705)] shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                  src={getImageSrc(images.shikhara.key)}
                  alt={images.shikhara.alt}
                  className="w-full aspect-[16/10.4] object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>

            <div className="relative z-10 flex items-start justify-between gap-4 sm:gap-7 -mt-8 sm:-mt-11 pl-3 sm:pl-7">
              <motion.div
                initial={{ opacity: 0, y: 26, x: -12 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-[44%] shrink-0"
              >
                <div className="relative border border-[var(--primary-bg,#E8871E)]/55 overflow-hidden bg-[var(--hero-bg,#1A0705)] shadow-[0_20px_48px_rgba(0,0,0,0.8)]">
                  <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                    src={getImageSrc(images.carving.key)}
                    alt={images.carving.alt}
                    className="w-full aspect-[4/3.3] object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28, x: 12 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-[49%] shrink-0 mt-8 sm:mt-12"
              >
                <div className="relative border border-[var(--primary-bg,#E8871E)]/55 overflow-hidden bg-[var(--hero-bg,#1A0705)] shadow-[0_20px_48px_rgba(0,0,0,0.8)]">
                  <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                    src={getImageSrc(images.diya.key)}
                    alt={images.diya.alt}
                    className="w-full aspect-[4/3.3] object-cover object-center scale-125 transition-transform duration-700 hover:scale-[1.32]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "about",
  "eyebrow": "ABOUT US",
  "titleLine1": "A LEGACY OF",
  "titleLine2": "DEVOTION",
  "tagline": "A sacred home of worship, seva and sanskar since 1998.",
  "description": "Devalaya Mandir welcomes every devotee to daily darshan, aarti and puja. Our priests keep Vedic traditions alive through festivals, annadan and community seva, so that each generation can find peace and belonging here.",
  "stats": [
    {
      "id": "years-of-seva",
      "target": 25,
      "suffix": "+",
      "line1": "Years of",
      "line2": "Seva"
    },
    {
      "id": "daily-aartis",
      "target": 5,
      "suffix": "",
      "line1": "Daily",
      "line2": "Aartis"
    },
    {
      "id": "annual-utsavs",
      "target": 40,
      "suffix": "+",
      "line1": "Annual",
      "line2": "Utsavs"
    }
  ],
  "cta": {
    "label": "CONTACT US",
    "href": "#contact"
  },
  "images": {
    "shikhara": {
      "key": "assets/images/about-shikhara.webp",
      "alt": "Carved stone shikhara of a Hindu temple against a blue sky"
    },
    "carving": {
      "key": "assets/images/about-carving.webp",
      "alt": "Stone sculpture carved on a temple wall"
    },
    "diya": {
      "key": "assets/images/about-diya.webp",
      "alt": "Lit oil diyas glowing inside the temple"
    }
  }
};
export default function DevalayaAbout1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.about = data; const view = <AboutSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(DevalayaAbout1 as any).editorFields = ["sectionId","eyebrow","titleLine1","titleLine2","tagline","description","stats","cta","images"];
(DevalayaAbout1 as any).defaults = DEFAULTS;
