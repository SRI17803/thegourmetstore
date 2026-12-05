"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import { STORE_INFO, type Lang } from "@/data/storeData";

interface ParallaxHeroStageProps {
  lang: Lang;
  title1: string;
  title2: string;
  ctaPrimary: string;
  ctaSecondary: string;
  metric1Label: string;
  metric2Val: string;
  metric2Label: string;
  metric3Val: string;
  metric3Label: string;
  onSelectTreats: () => void;
  onSelectUnder500: () => void;
  onSelectUnder1000: () => void;
  onSelectFamilyPacks: () => void;
}

export function ParallaxHeroStage({
  lang,
  title1,
  title2,
  ctaPrimary,
  ctaSecondary,
  metric1Label,
  metric2Val,
  metric2Label,
  metric3Val,
  metric3Label,
  onSelectTreats,
  onSelectUnder500,
  onSelectUnder1000,
  onSelectFamilyPacks,
}: ParallaxHeroStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 105, damping: 26, mass: 0.7 });
  const smoothY = useSpring(mouseY, { stiffness: 105, damping: 26, mass: 0.7 });

  // Scroll-responsive subtle parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const scrollArchY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const scrollTypeY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

  const archX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const typeX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const typeY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const subjectX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const subjectY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  }

  function handleMouseLeave() {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden bg-[#110709] text-ivory border-b border-champagne/20 select-none"
      style={{ perspective: "1400px" }}
    >
      {/* Atmospheric Depth: Obsidian + Deep Raspberry + Royal Emerald & Volumetric Golden Key Light */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 66% 38%, rgba(216,174,94,0.19) 0%, rgba(107,24,41,0.34) 36%, rgba(19,80,54,0.16) 64%, rgba(17,7,9,0.96) 100%)",
        }}
      />

      {/* Subtle Warm Brass Lantern Ambient Blooms (Desktop outer wings, calm atmospheric light) */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.45, 0.72, 0.45], scale: [1, 1.05, 1] }
        }
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="hidden lg:block absolute top-14 left-[6%] w-48 h-48 rounded-full bg-radial from-champagne/14 via-champagne/4 to-transparent blur-2xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.55, 0.85, 0.55], scale: [1, 1.06, 1] }
        }
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut", delay: 1.5 }}
        className="hidden lg:block absolute top-10 right-[6%] w-56 h-56 rounded-full bg-radial from-champagne/18 via-maroon/10 to-transparent blur-2xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 sm:pt-7 lg:pt-9 pb-7 sm:pb-12">
        {/* Editorial Kicker + Direct Phone Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4 border-b border-ivory/10 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.22em] text-champagne/90 font-medium">
          <span className="truncate">Opp. Alkapuri Hotel, Suryabagh · Visakhapatnam</span>
          <a
            href={`tel:+${STORE_INFO.phoneRaw}`}
            className="inline-flex items-center gap-1.5 text-ivory hover:text-champagne transition-colors tabular-nums font-semibold shrink-0"
          >
            <Phone className="w-3 h-3 text-champagne" />
            <span>{STORE_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* Blended Royal Atelier Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end pt-4 sm:pt-7">
          {/* Upper Hero Image Stage: Palace Archway + Embossed Watermark + Preserved Family Portrait */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { rotateX, rotateY, transformStyle: "preserve-3d" }
            }
            className="lg:col-span-7 lg:order-2 relative flex items-end justify-center min-h-[170px] min-[375px]:min-h-[205px] sm:min-h-[350px] lg:min-h-[420px]"
          >
            {/* Layer 0.5: Fine-line Royal Jharokha Palace Archway receding in background */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: archX, y: scrollArchY, transformStyle: "preserve-3d" }
              }
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <svg
                viewBox="0 0 480 380"
                className="w-full max-w-[340px] sm:max-w-[490px] lg:max-w-[540px] h-auto opacity-30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="archGold" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F5E1B0" stopOpacity="0.85" />
                    <stop offset="65%" stopColor="#D8AE5E" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#D8AE5E" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Outer Cusped Palace Arch */}
                <path
                  d="M240 16 C210 46 155 60 132 108 C116 140 118 190 118 360 M240 16 C270 46 325 60 348 108 C364 140 362 190 362 360"
                  stroke="url(#archGold)"
                  strokeWidth="1.4"
                />
                {/* Inner Delicate Arch */}
                <path
                  d="M240 34 C216 58 168 72 148 114 C134 144 136 192 136 356 M240 34 C264 58 312 72 332 114 C346 144 344 192 344 356"
                  stroke="url(#archGold)"
                  strokeWidth="0.9"
                  strokeDasharray="3 5"
                />
                {/* Crown Finial */}
                <circle cx="240" cy="14" r="3" fill="#D8AE5E" fillOpacity="0.7" />
              </svg>
            </motion.div>

            {/* Layer 1: Dimensional Champagne-Gold Foil "GOURMET" Typography */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: typeX, y: typeY, translateY: scrollTypeY, transformStyle: "preserve-3d" }
              }
              animate={prefersReducedMotion ? undefined : { z: isHovered ? -18 : 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              aria-hidden="true"
              className="absolute inset-x-0 top-[6%] sm:top-[10%] flex flex-col items-center justify-center pointer-events-none"
            >
              <span
                className="font-serif font-bold tracking-[0.06em] leading-none gold-foil-text opacity-30 whitespace-nowrap drop-shadow-[0_10px_28px_rgba(0,0,0,0.7)]"
                style={{ fontSize: "clamp(2.85rem, 13.5vw, 9.6rem)" }}
              >
                GOURMET
              </span>
            </motion.div>

            {/* Layer 2: Preserved Family Portrait (Original Proportions + Atmospheric Edge Melt) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: subjectX, y: subjectY, transformStyle: "preserve-3d" }
              }
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      z: isHovered ? 26 : 0,
                      scale: isHovered ? 1.02 : 1,
                    }
              }
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="relative z-20 w-full max-w-[275px] min-[375px]:max-w-[315px] sm:max-w-[500px] lg:max-w-[590px] mx-auto pt-4 sm:pt-10"
            >
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: [0, 5, 0, -5, 0],
                        y: [0, -4, 0, 3, 0],
                      }
                }
                transition={{
                  repeat: Infinity,
                  duration: 8,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/gourmet-family-heritage.png"
                  alt="The Gourmet Store Family — Suryabagh, Visakhapatnam"
                  width={1536}
                  height={991}
                  priority
                  className="w-full h-auto object-contain drop-shadow-[0_24px_42px_rgba(0,0,0,0.7)]"
                  style={{
                    maskImage: "radial-gradient(ellipse 96% 96% at 50% 48%, black 78%, transparent 100%)",
                    WebkitMaskImage: "radial-gradient(ellipse 96% 96% at 50% 48%, black 78%, transparent 100%)",
                  }}
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Left-Anchored Luxury Editorial Copy & CTAs (Zero blocking delay) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-5 lg:order-1 space-y-3.5 sm:space-y-5 pb-1"
          >
            <h1
              className="font-serif font-semibold text-ivory leading-[1.06] tracking-tight"
              style={{ fontSize: "clamp(1.85rem, 5.4vw, 3.35rem)" }}
            >
              {title1}{" "}
              <span className="italic font-medium gold-foil-text">{title2}</span>
            </h1>

            <p className="text-xs min-[375px]:text-[13px] sm:text-[15px] text-ivory/78 leading-relaxed max-w-lg">
              {lang === "en" ? (
                <>
                  Renovated flagship in Suryabagh, Vizag—curating unpolished{" "}
                  <strong className="text-ivory font-semibold">Kashmiri Mamra Badam</strong>, selenium-rich{" "}
                  <strong className="text-ivory font-semibold">Brazil Nuts</strong>,{" "}
                  <strong className="text-ivory font-semibold">Dubai Kunafa</strong>, signature{" "}
                  <strong className="text-ivory font-semibold">Almond Brittle</strong>, and corporate hampers trusted by{" "}
                  <strong className="text-ivory font-semibold">GAIL India</strong>.
                </>
              ) : (
                <>
                  सूर्याबाग, विशाखापत्तनम में हमारा नया रेनोवेटेड स्टोर—जहां{" "}
                  <strong className="text-ivory font-semibold">कश्मीरी मामरा बादाम</strong>,{" "}
                  <strong className="text-ivory font-semibold">ब्राज़ील नट्स</strong>,{" "}
                  <strong className="text-ivory font-semibold">दुबई कुनाफ़ा</strong>,{" "}
                  <strong className="text-ivory font-semibold">आलमंड ब्रिटल</strong> और{" "}
                  <strong className="text-ivory font-semibold">GAIL India</strong> के लिए कॉर्पोरेट गिफ्ट हैम्पर्स
                  उपलब्ध हैं।
                </>
              )}
            </p>

            {/* Primary Gold & Glassmorphic Secondary CTAs */}
            <div className="flex flex-col min-[380px]:flex-row items-stretch min-[380px]:items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#catalog"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-champagne hover:bg-[#E4BD70] text-espresso font-semibold text-xs sm:text-sm transition-colors shadow-[0_8px_24px_-6px_rgba(216,174,94,0.45)]"
              >
                <span>{ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#wedding-bulk"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-ivory/8 backdrop-blur-md border border-champagne/30 hover:border-champagne text-ivory font-medium text-xs sm:text-sm transition-colors"
              >
                {ctaSecondary}
              </a>
            </div>

            {/* Editorial Quick Jump Links */}
            <div className="pt-1 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[11px] sm:text-xs text-ivory/70">
              <span className="uppercase tracking-[0.16em] text-[10px] text-champagne font-semibold">Explore:</span>
              <button
                type="button"
                onClick={onSelectUnder500}
                className="hover:text-champagne underline underline-offset-4 decoration-ivory/20 cursor-pointer transition-colors"
              >
                Under ₹500
              </button>
              <button
                type="button"
                onClick={onSelectUnder1000}
                className="hover:text-champagne underline underline-offset-4 decoration-ivory/20 cursor-pointer transition-colors"
              >
                Under ₹1,000
              </button>
              <button
                type="button"
                onClick={onSelectFamilyPacks}
                className="hover:text-champagne underline underline-offset-4 decoration-ivory/20 cursor-pointer transition-colors"
              >
                1kg Savers (-12%)
              </button>
              <button
                type="button"
                onClick={onSelectTreats}
                className="hover:text-champagne underline underline-offset-4 decoration-ivory/20 cursor-pointer transition-colors"
              >
                Kunafa &amp; Brittle
              </button>
            </div>
          </motion.div>
        </div>

        {/* Hairline Editorial Ledger Strip */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-ivory/12 grid grid-cols-3 gap-3 sm:gap-8">
          <div>
            <p className="font-serif text-lg sm:text-2xl font-bold text-champagne tabular-nums">400+</p>
            <p className="text-[10px] sm:text-xs text-ivory/70 mt-0.5 leading-tight">{metric1Label}</p>
          </div>
          <div className="border-l border-ivory/12 pl-3 sm:pl-8">
            <p className="font-serif text-lg sm:text-2xl font-bold text-champagne">{metric2Val}</p>
            <p className="text-[10px] sm:text-xs text-ivory/70 mt-0.5 leading-tight">{metric2Label}</p>
          </div>
          <div className="border-l border-ivory/12 pl-3 sm:pl-8">
            <p className="font-serif text-base sm:text-2xl font-bold text-champagne">{metric3Val}</p>
            <p className="text-[10px] sm:text-xs text-ivory/70 mt-0.5 leading-tight">{metric3Label}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
