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


import React from "react";
import { motion } from "framer-motion";
type SocialIconProps = { className?: string; strokeWidth?: number };

const InstagramIcon = ({ className = "w-4 h-4" }: SocialIconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className = "w-4 h-4" }: SocialIconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = ({ className = "w-4 h-4" }: SocialIconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const TwitterIcon = ({ className = "w-4 h-4" }: SocialIconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }: SocialIconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const WhatsappIcon = ({ className = "w-4 h-4" }: SocialIconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const SOCIAL_ICON_MAP: Record<string, React.ComponentType<SocialIconProps>> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
  twitter: TwitterIcon,
  x: TwitterIcon,
  linkedin: LinkedinIcon,
  whatsapp: WhatsappIcon,
};

function Footer() {
  const footer = live.footer; const brand = live.brand;
  const logoSrc = getImageSrc(footer.logoImage || footer.image || footer.logo);

  const handleSectionLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const targetId = href.slice(1);
    if (targetId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.replaceState(null, "", href);
  };

  return (
    <footer className="relative bg-[#6E1C12] border-t border-[var(--primary-bg,#E8871E)]/50 overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 pt-8 sm:pt-9 pb-6 sm:pb-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 lg:gap-8">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-4 flex flex-col items-start"
          >
            <a
              href={footer.homeHref}
              onClick={(e) => handleSectionLinkClick(e, footer.homeHref)}
              aria-label={footer.homeAriaLabel}
              className="inline-flex items-center focus:outline-none"
            >
              <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                src={logoSrc} data-editor-media-role="logo" data-editor-media-src={logoSrc}
                alt={footer.logoAlt}
                className="h-16 sm:h-20 lg:h-24 w-auto object-contain"
              />
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#F5E1C8] max-w-sm">
              {footer.description}
            </p>

            {/* Social links */}
            <div className="mt-4 flex items-center gap-3">
              {footer.socialLinks.map((item) => {
                const iconKey = String(item.icon || item.label || "instagram").toLowerCase().trim();
                const Icon = SOCIAL_ICON_MAP[iconKey] || InstagramIcon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${footer.socialAriaPrefix} ${item.label}`}
                    className="w-9 h-9 flex items-center justify-center rounded-full border border-[var(--primary-bg,#E8871E)]/65 bg-[var(--hero-bg,#1A0705)]/25 text-[var(--primary-bg,#F7B84B)] hover:bg-[var(--primary-bg,#E8871E)] hover:border-[var(--primary-bg,#E8871E)] hover:text-[var(--hero-bg,#1A0705)] transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.7} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Explore column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-2 lg:col-start-6"
          >
            <h3
              className={`${DEVALAYA_FONTS.classes.heading} text-base uppercase tracking-[0.12em] text-[var(--primary-bg,#F7B84B)] mb-3`}
            >
              {footer.exploreTitle}
            </h3>
            <ul className="space-y-2">
              {footer.exploreLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleSectionLinkClick(e, item.href)}
                    className="text-sm text-[#FFFFFF]/90 hover:text-[var(--primary-bg,#F7B84B)] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Maison column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-2"
          >
            <h3
              className={`${DEVALAYA_FONTS.classes.heading} text-base uppercase tracking-[0.12em] text-[var(--primary-bg,#F7B84B)] mb-3`}
            >
              {footer.visitTitle}
            </h3>
            <ul className="space-y-2">
              {footer.visitLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleSectionLinkClick(e, item.href)}
                    className="text-sm text-[#FFFFFF]/90 hover:text-[var(--primary-bg,#F7B84B)] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Atelier column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-3"
          >
            <h3
              className={`${DEVALAYA_FONTS.classes.heading} text-base uppercase tracking-[0.12em] text-[var(--primary-bg,#F7B84B)] mb-3`}
            >
              {footer.addressTitle}
            </h3>
            <div className="space-y-2 text-sm leading-relaxed text-[#F5E1C8]">
              <p>{brand.fullAddress}</p>
              <p>
                <a
                  href={`tel:${String(brand.phone || "+10000000000").replace(/\s+/g, "")}`}
                  className="text-[#F5E1C8] hover:text-[var(--primary-bg,#F7B84B)] transition-colors"
                >
                  {brand.phone || "+10000000000"}
                </a>
              </p>
              <p>
                <a
                  href={brand.emailHref}
                  className="text-[var(--primary-bg,#F7B84B)] hover:text-[#FFFFFF] transition-colors"
                >
                  {brand.email}
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Copyright strip */}
      <div className="border-t border-[var(--primary-bg,#E8871E)]/30 py-3 px-4 xl:px-6 bg-[var(--hero-bg,#1A0705)]/25">
        <p className="text-center text-sm leading-relaxed text-[#F5E1C8]">
          {footer.copyrightPrefix} {new Date().getFullYear()}{" "}
          {footer.copyrightCompany}{" "}
          <span className="mx-1.5 text-[var(--primary-bg,#E8871E)]" aria-hidden="true">
            |
          </span>{" "}
          {footer.designedByPrefix}{" "}
          <a
            href={footer.designedByHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--primary-bg,#F7B84B)] font-medium hover:text-[#FFFFFF] underline underline-offset-4 decoration-[var(--primary-bg,#E8871E)]/70 transition-colors"
          >
            {footer.designedByName}
          </a>
        </p>
      </div>
    </footer>
  );
}

const DEFAULTS = {
  "logo": "assets/images/devalaya-logo.svg",
  "logoAlt": "Devalaya Mandir",
  "homeHref": "#home",
  "homeAriaLabel": "Devalaya Mandir Home",
  "description": "A place of daily darshan, aarti, festivals and seva, keeping Vedic traditions alive for every family since 1998.",
  "socialAriaPrefix": "Devalaya",
  "socialLinks": [
    {
      "id": "instagram",
      "label": "Instagram",
      "href": "https://instagram.com",
      "icon": "instagram"
    },
    {
      "id": "facebook",
      "label": "Facebook",
      "href": "https://facebook.com",
      "icon": "facebook"
    },
    {
      "id": "youtube",
      "label": "YouTube",
      "href": "https://youtube.com",
      "icon": "youtube"
    },
    {
      "id": "twitter",
      "label": "Twitter",
      "href": "https://x.com",
      "icon": "twitter"
    }
  ],
  "exploreTitle": "Explore",
  "exploreLinks": [
    {
      "id": "footer-home",
      "label": "Home",
      "href": "#home"
    },
    {
      "id": "footer-about",
      "label": "About Us",
      "href": "#about"
    },
    {
      "id": "footer-sevas",
      "label": "Daily Sevas",
      "href": "#sevas"
    },
    {
      "id": "footer-heritage",
      "label": "Heritage",
      "href": "#heritage"
    }
  ],
  "visitTitle": "Worship",
  "visitLinks": [
    {
      "id": "footer-festivals",
      "label": "Festivals",
      "href": "#festivals"
    },
    {
      "id": "footer-special-puja",
      "label": "Special Puja",
      "href": "#special-puja"
    },
    {
      "id": "footer-darshan",
      "label": "Darshan",
      "href": "#darshan"
    },
    {
      "id": "footer-contact",
      "label": "Contact Us",
      "href": "#contact"
    }
  ],
  "addressTitle": "Visit the Temple",
  "copyrightPrefix": "Copyright ©",
  "copyrightCompany": "Devalaya Mandir. All Rights Reserved.",
  "designedByPrefix": "Designed by",
  "designedByName": "Lestow",
  "designedByHref": "https://lestow.com",
  "logoImage": "assets/images/devalaya-logo.svg",
  "image": "assets/images/devalaya-logo.svg",
  "brand": {
    "phone": "+910000000000",
    "email": "info@xyz.com",
    "emailHref": "mailto:info@xyz.com",
    "fullAddress": "Temple Road, Varanasi, Uttar Pradesh 221001, India"
  }
};
export default function DevalayaFooter1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.footer = data; live.brand = data.brand; const view = <Footer />;
  return <MotionProvider>{view}</MotionProvider>;
}
(DevalayaFooter1 as any).editorFields = ["logo","logoAlt","homeHref","homeAriaLabel","description","socialAriaPrefix","socialLinks","exploreTitle","exploreLinks","visitTitle","visitLinks","addressTitle","copyrightPrefix","copyrightCompany","logoImage","image","brand"];
(DevalayaFooter1 as any).defaults = DEFAULTS;
