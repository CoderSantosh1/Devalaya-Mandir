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


import React, { useState } from "react";
import { motion } from "framer-motion";

function FestivalsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleContactRedirect = (
    e: React.MouseEvent<HTMLAnchorElement>,
    idx: number
  ) => {
    e.preventDefault();
    setActiveIndex(idx);
    document
      .getElementById(live.contact.sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${live.contact.sectionId}`);
  };

  return (
    <section
      id={live.festivals.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#6E1C12] overflow-hidden"
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 pt-8 sm:pt-10 pb-2 sm:pb-3"
      >
        <div className="flex flex-col items-center text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.18em] text-[var(--primary-bg,#F7B84B)] font-medium">
            {live.festivals.eyebrow}
          </p>
          <h2
            className={`${DEVALAYA_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.12em] text-[#FFFFFF] leading-tight`}
          >
            {live.festivals.title}
          </h2>
          <div
            className="mt-2.5 flex flex-col items-center gap-1"
            aria-hidden="true"
          >
            <span className="w-16 h-[1.5px] bg-[var(--primary-bg,#F7B84B)]" />
            <span className="w-8 h-px bg-[var(--hero-bg,#1A0705)]/45" />
          </div>
        </div>
      </motion.div>

      {/* Collection cards */}
      <div className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 py-4 sm:py-6 pb-8 sm:pb-14 lg:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-5 lg:gap-6">
          {live.festivals.items.map((col, idx) => {
            const isActive = idx === activeIndex;
            const isCenterCard = idx === 1;

            return (
              <motion.article
                key={col.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative min-w-0 aspect-[4/3.8] sm:aspect-[4/4.2] lg:aspect-[4/4.4] overflow-hidden bg-[var(--hero-bg,#1A0705)] border transition-all duration-500 cursor-pointer ${
                  isCenterCard ? "md:mt-8 lg:mt-10" : ""
                } ${
                  isActive
                    ? "border-[var(--primary-bg,#F7B84B)] shadow-[0_24px_55px_rgba(26,7,5,0.55)]"
                    : "border-[var(--primary-bg,#E8871E)]/40 hover:border-[var(--primary-bg,#F7B84B)] shadow-[0_14px_34px_rgba(26,7,5,0.4)]"
                }`}
              >
                <a
                  href={`#${live.contact.sectionId}`}
                  onClick={(e) => handleContactRedirect(e, idx)}
                  aria-label={`Contact us about ${col.title}`}
                  className="absolute inset-0 block"
                >
                  <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                    src={getImageSrc(col.image)}
                    alt={col.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--hero-bg,#1A0705)]/95 via-[var(--hero-bg,#1A0705)]/45 to-transparent pointer-events-none" />

                  {isActive && (
                    <motion.div
                      layoutId="collection-active-top-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 top-0 h-[2px] bg-[var(--primary-bg,#F7B84B)] z-20 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}

                  <div className="absolute bottom-6 left-6 sm:bottom-7 sm:left-7 z-10 pointer-events-none">
                    <h3
                      className={`${DEVALAYA_FONTS.classes.heading} text-xl sm:text-[1.45rem] xl:text-[1.65rem] font-normal uppercase tracking-[0.06em] text-[#FFFFFF] group-hover:text-[var(--primary-bg,#F7B84B)] transition-colors`}
                    >
                      {col.title}
                    </h3>
                    {isActive && (
                      <motion.div
                        layoutId="collection-active-underline"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="mt-2 h-[1.5px] w-14 bg-[var(--primary-bg,#F7B84B)]"
                      />
                    )}
                  </div>
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "festivals",
  "eyebrow": "UTSAV CALENDAR",
  "title": "FESTIVALS",
  "items": [
    {
      "id": "rath-yatra",
      "title": "RATH YATRA",
      "image": "assets/images/festival-rathyatra.webp",
      "alt": "Decorated chariot during Rath Yatra"
    },
    {
      "id": "navratri",
      "title": "NAVRATRI",
      "image": "assets/images/festival-navratri.webp",
      "alt": "Goddess Durga decorated for Navratri"
    },
    {
      "id": "diwali",
      "title": "DIWALI",
      "image": "assets/images/festival-diwali.webp",
      "alt": "Clay diyas lit for Diwali"
    }
  ]
};
export default function DevalayaFestivals1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.festivals = data; if (!live.contact) live.contact = { sectionId: "contact" }; const view = <FestivalsSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(DevalayaFestivals1 as any).editorFields = ["sectionId","eyebrow","title","items"];
(DevalayaFestivals1 as any).defaults = DEFAULTS;
