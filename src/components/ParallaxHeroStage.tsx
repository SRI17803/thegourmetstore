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

  const smoothX = useSpring(mouseX, { stiffness: 95, damping: 24, mass: 0.75 });
  const smoothY = useSpring(mouseY, { stiffness: 95, damping: 24, mass: 0.75 });

  // Scroll-responsive multi-plane parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const scrollArchY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const scrollTypeY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  // 2.5D pointer depth transforms
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.2, 3.2]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2.4, -2.4]);

  const archX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const typeX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const typeY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const curtainShiftX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const subjectX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const subjectY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);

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
      className="relative w-full overflow-hidden bg-[#110709] text-ivory border-b border-champagne/25 select-none"
      style={{ perspective: "1400px" }}
    >
      {/* LAYER 0 (Desktop Full-Bleed Atmospheric Palace Backdrop): Seamless Royal Interior */}
      <div aria-hidden="true" className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src="/env/palace-arch.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[74%_center] opacity-55 scale-[1.04] blur-[1.2px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(17,7,9,0.97) 0%, rgba(17,7,9,0.92) 38%, rgba(28,10,14,0.62) 64%, rgba(17,7,9,0.35) 100%), linear-gradient(180deg, rgba(17,7,9,0.58) 0%, rgba(17,7,9,0.05) 32%, rgba(17,7,9,0.84) 100%)",
          }}
        />
      </div>

      {/* Subtle Warm Volumetric Key Light Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 62% 52% at 68% 36%, rgba(216,174,94,0.16) 0%, rgba(107,24,41,0.22) 45%, rgba(17,7,9,0) 78%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-2.5 sm:pt-5 lg:pt-7 pb-6 sm:pb-10">
        {/* Compact Single-Line Editorial Kicker + Direct Phone Line */}
        <div className="relative z-30 flex items-center justify-between gap-2 pb-2 sm:pb-3 border-b border-ivory/12 text-[9.5px] min-[390px]:text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.2em] text-champagne/95 font-medium">
          <span className="truncate">Opp. Alkapuri Hotel, Suryabagh · Vizag</span>
          <a
            href={`tel:+${STORE_INFO.phoneRaw}`}
            className="inline-flex items-center gap-1 text-ivory hover:text-champagne transition-colors tabular-nums font-semibold shrink-0"
          >
            <Phone className="w-3 h-3 text-champagne" />
            <span>{STORE_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* Royal Palace Hero Stage + Luxury Editorial Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-5 lg:gap-8 items-end pt-1.5 sm:pt-4">
          {/* UPPER / RIGHT COMPOSITED ROYAL PALACE ENVIRONMENT STAGE */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { rotateX, rotateY, transformStyle: "preserve-3d" }
            }
            className="lg:col-span-7 lg:order-2 relative -mx-3.5 sm:-mx-6 lg:mx-0 flex items-end justify-center min-h-[218px] min-[390px]:min-h-[242px] min-[430px]:min-h-[270px] sm:min-h-[395px] lg:min-h-[465px] overflow-hidden lg:rounded-2xl lg:border lg:border-champagne/25 lg:shadow-[0_32px_72px_-20px_rgba(0,0,0,0.88)]"
          >
            {/* STAGE LAYER 1: Carved Indian Royal Palace Archway Interior */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: archX, y: scrollArchY, transformStyle: "preserve-3d" }
              }
              className="absolute inset-[-4%] pointer-events-none"
            >
              <Image
                src="/env/palace-arch.jpg"
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover object-center brightness-[0.94] contrast-[1.05] lg:blur-[0.5px]"
              />
              {/* Warm golden sanctuary halo inside the carved archway behind family */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 46% 58% at 50% 48%, rgba(245,215,140,0.22) 0%, rgba(216,174,94,0.08) 44%, rgba(17,7,9,0.52) 100%)",
                }}
              />
              {/* Subtle volumetric top-down light cone */}
              <div
                className="absolute inset-x-[18%] top-0 h-[78%] opacity-45"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 75% at 50% 8%, rgba(255,224,158,0.28) 0%, rgba(216,174,94,0.06) 55%, transparent 100%)",
                }}
              />
            </motion.div>

            {/* STAGE LAYER 2: Subtle Floating Golden Light Motes / Bokeh */}
            {!prefersReducedMotion && (
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
                <motion.span
                  animate={{ y: [0, -14, 0], opacity: [0.28, 0.72, 0.28] }}
                  transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
                  className="absolute top-[24%] left-[22%] w-1.5 h-1.5 rounded-full bg-champagne shadow-[0_0_12px_3px_rgba(245,215,140,0.65)]"
                />
                <motion.span
                  animate={{ y: [0, -18, 0], opacity: [0.22, 0.68, 0.22] }}
                  transition={{ repeat: Infinity, duration: 7.2, ease: "easeInOut", delay: 1.2 }}
                  className="absolute top-[30%] right-[23%] w-2 h-2 rounded-full bg-[#FFE39F] shadow-[0_0_16px_4px_rgba(216,174,94,0.6)]"
                />
                <motion.span
                  animate={{ y: [0, -11, 0], opacity: [0.18, 0.55, 0.18] }}
                  transition={{ repeat: Infinity, duration: 6.4, ease: "easeInOut", delay: 2.3 }}
                  className="absolute top-[16%] left-[44%] w-1 h-1 rounded-full bg-[#FFE9B8] shadow-[0_0_10px_2px_rgba(245,215,140,0.7)]"
                />
              </div>
            )}

            {/* STAGE LAYER 3: Stacked Dimensional "THE / GOURMET" Architectural Typography Centered Inside Arch */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: typeX, y: typeY, translateY: scrollTypeY, transformStyle: "preserve-3d" }
              }
              animate={prefersReducedMotion ? undefined : { z: isHovered ? -14 : 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              aria-hidden="true"
              className="absolute inset-x-0 top-[4.5%] sm:top-[6.5%] z-10 flex flex-col items-center justify-center pointer-events-none text-center"
            >
              {/* Soft warm atmospheric glow behind letters */}
              <div
                className="absolute w-[62%] h-[130%] -top-[15%] rounded-full blur-2xl opacity-35 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse at center, rgba(248,220,148,0.45) 0%, transparent 72%)",
                }}
              />

              {/* Stacked Line 1: "THE" */}
              <div className="relative flex items-center justify-center gap-2 sm:gap-3 mb-0.5 sm:mb-1 opacity-80">
                <span className="w-5 sm:w-9 h-[1px] bg-gradient-to-r from-transparent to-champagne/65" />
                <span className="font-sans font-semibold tracking-[0.5em] pl-[0.5em] text-[10px] sm:text-xs lg:text-sm text-[#F8E7BE] drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                  THE
                </span>
                <span className="w-5 sm:w-9 h-[1px] bg-gradient-to-l from-transparent to-champagne/65" />
              </div>

              {/* Stacked Line 2: Dimensional Raised Gold "GOURMET" Seated Between Lanterns */}
              <div className="relative">
                {/* Extruded Stone Relief Back Shadow */}
                <span
                  className="block font-serif font-bold tracking-[0.1em] leading-none text-[#0B0305]/80 blur-[1.4px] translate-y-[2.5px] sm:translate-y-[4px] whitespace-nowrap select-none"
                  style={{ fontSize: "clamp(1.7rem, 7.6vw, 4.55rem)" }}
                >
                  GOURMET
                </span>
                {/* Raised Foil Highlight Foreground */}
                <span
                  className="absolute inset-0 block font-serif font-bold tracking-[0.1em] leading-none gold-emboss-3d opacity-75 whitespace-nowrap"
                  style={{ fontSize: "clamp(1.7rem, 7.6vw, 4.55rem)" }}
                >
                  GOURMET
                </span>
              </div>
            </motion.div>

            {/* STAGE LAYER 4: Left & Right Symmetrical Burgundy Velvet Curtains Framing Doorway */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: curtainShiftX, transformOrigin: "top left" }
              }
              className="absolute top-[-4px] left-[-6px] sm:left-[-4px] bottom-0 z-25 w-[52px] min-[390px]:w-[58px] min-[430px]:w-[64px] sm:w-[100px] lg:w-[114px] pointer-events-none"
            >
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { rotate: [0, 0.8, 0, -0.5, 0], x: [0, 2, 0, -1.5, 0] }
                }
                transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
                style={{ transformOrigin: "top left" }}
                className="relative w-full h-full"
              >
                <Image
                  src="/env/curtain-left.png"
                  alt=""
                  width={346}
                  height={1230}
                  priority
                  className="w-full h-full object-cover object-left-top drop-shadow-[8px_0_18px_rgba(0,0,0,0.82)]"
                />
              </motion.div>
            </motion.div>

            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: curtainShiftX, transformOrigin: "top right" }
              }
              className="absolute top-[-4px] right-[-6px] sm:right-[-4px] bottom-0 z-25 w-[52px] min-[390px]:w-[58px] min-[430px]:w-[64px] sm:w-[100px] lg:w-[114px] pointer-events-none"
            >
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { rotate: [0, -0.8, 0, 0.5, 0], x: [0, -2, 0, 1.5, 0] }
                }
                transition={{ repeat: Infinity, duration: 9.5, ease: "easeInOut", delay: 0.9 }}
                style={{ transformOrigin: "top right" }}
                className="relative w-full h-full"
              >
                <div className="relative w-full h-full -scale-x-100 origin-center">
                  <Image
                    src="/env/curtain-left.png"
                    alt=""
                    width={346}
                    height={1230}
                    priority
                    className="w-full h-full object-cover object-left-top drop-shadow-[8px_0_18px_rgba(0,0,0,0.82)]"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* STAGE LAYER 5: Brass Hanging Lanterns (Left & Right) Attached Inside Archway */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [-1.3, 1.4, -1.3] }
              }
              transition={{ repeat: Infinity, duration: 6.8, ease: "easeInOut" }}
              style={{ transformOrigin: "top center" }}
              className="absolute top-[-2px] left-[24px] min-[390px]:left-[28px] sm:left-[50px] lg:left-[58px] z-25 w-[28px] min-[390px]:w-[32px] sm:w-[52px] lg:w-[58px] pointer-events-none"
            >
              <div className="relative">
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.55, 0.9, 0.55], scale: [0.95, 1.08, 0.95] }
                  }
                  transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
                  className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[180%] aspect-square rounded-full blur-lg pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,212,120,0.68) 0%, rgba(216,174,94,0.22) 48%, transparent 74%)",
                  }}
                />
                <Image
                  src="/env/brass-lantern.png"
                  alt=""
                  width={335}
                  height={1193}
                  priority
                  className="relative w-full h-auto object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.72)]"
                />
              </div>
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [1.3, -1.4, 1.3] }
              }
              transition={{ repeat: Infinity, duration: 7.4, ease: "easeInOut", delay: 0.7 }}
              style={{ transformOrigin: "top center" }}
              className="absolute top-[-2px] right-[24px] min-[390px]:right-[28px] sm:right-[50px] lg:right-[58px] z-25 w-[28px] min-[390px]:w-[32px] sm:w-[52px] lg:w-[58px] pointer-events-none"
            >
              <div className="relative">
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.5, 0.88, 0.5], scale: [0.95, 1.08, 0.95] }
                  }
                  transition={{ repeat: Infinity, duration: 4.1, ease: "easeInOut", delay: 0.5 }}
                  className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[180%] aspect-square rounded-full blur-lg pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,212,120,0.68) 0%, rgba(216,174,94,0.22) 48%, transparent 74%)",
                  }}
                />
                <Image
                  src="/env/brass-lantern.png"
                  alt=""
                  width={335}
                  height={1193}
                  priority
                  className="relative w-full h-auto object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.72)]"
                />
              </div>
            </motion.div>

            {/* STAGE LAYER 6: Preserved Central Family Portrait (Original Proportions + Original Basket & Bowls Untouched) */}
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
                      z: isHovered ? 24 : 0,
                      scale: isHovered ? 1.018 : 1,
                    }
              }
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="relative z-20 w-[76%] min-[390px]:w-[75%] sm:w-[76%] lg:w-[78%] max-w-[545px] mx-auto pt-9 sm:pt-14 pb-2 sm:pb-5"
            >
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: [0, 3.5, 0, -3.5, 0],
                        y: [0, -2.5, 0, 2, 0],
                      }
                }
                transition={{
                  repeat: Infinity,
                  duration: 9,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/gourmet-family-heritage.png"
                  alt="The Gourmet Store Family — Suryabagh, Visakhapatnam"
                  width={1536}
                  height={991}
                  priority
                  className="w-full h-auto object-contain drop-shadow-[0_22px_38px_rgba(0,0,0,0.85)]"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 98% 97% at 50% 48%, black 83%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 98% 97% at 50% 48%, black 83%, transparent 100%)",
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Atmospheric Lower Stage Blend (Melts Table & Curtains Smoothly Into Editorial Headline Space) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] z-25"
              style={{
                background:
                  "linear-gradient(180deg, rgba(17,7,9,0) 0%, rgba(17,7,9,0.58) 58%, rgba(17,7,9,1) 100%)",
              }}
            />
          </motion.div>

          {/* LOWER / LEFT LUXURY EDITORIAL COPY & DIMENSIONAL 3D GOLD EMBOSSED TYPOGRAPHY */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-5 lg:order-1 relative z-20 space-y-2.5 sm:space-y-4.5 pb-1"
          >
            {/* Physical Deep-Raspberry Velvet Gift-Box Embossed Crest Plaque */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full velvet-emboss-plaque border border-champagne/35">
              <span className="w-1.5 h-1.5 rounded-full bg-champagne shadow-[0_0_8px_rgba(216,174,94,0.9)]" />
              <span className="text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.22em] font-semibold gold-emboss-3d">
                The Gourmet Store · Suryabagh
              </span>
            </div>

            <h1
              className="font-serif font-semibold text-ivory leading-[1.04] tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
              style={{ fontSize: "clamp(1.68rem, 5.1vw, 3.35rem)" }}
            >
              {title1}{" "}
              <span className="italic font-semibold gold-emboss-3d inline-block">
                {title2}
              </span>
            </h1>

            <p className="text-[11.5px] min-[390px]:text-[12.5px] sm:text-[15px] text-ivory/82 leading-snug sm:leading-relaxed max-w-lg">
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

            {/* Primary Gold & Glassmorphic Secondary CTAs (Side-by-Side Above Bottom Dock on Mobile) */}
            <div className="grid grid-cols-2 min-[430px]:flex min-[430px]:flex-row items-stretch min-[430px]:items-center gap-2 sm:gap-3 pt-0.5 sm:pt-1">
              <a
                href="#catalog"
                className="min-h-[40px] sm:min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-champagne hover:bg-[#E4BD70] text-espresso font-semibold text-[11px] min-[390px]:text-xs sm:text-sm text-center leading-tight transition-colors shadow-[0_8px_24px_-6px_rgba(216,174,94,0.45)] sm:whitespace-nowrap"
              >
                <span>{ctaPrimary}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </a>
              <a
                href="#wedding-bulk"
                className="min-h-[40px] sm:min-h-[44px] inline-flex items-center justify-center px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-ivory/8 backdrop-blur-md border border-champagne/35 hover:border-champagne text-ivory font-medium text-[11px] min-[390px]:text-xs sm:text-sm text-center leading-tight transition-colors sm:whitespace-nowrap"
              >
                {ctaSecondary}
              </a>
            </div>

            {/* Editorial Quick Jump Links */}
            <div className="pt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] sm:text-xs text-ivory/75">
              <span className="uppercase tracking-[0.14em] text-[9.5px] sm:text-[10px] text-champagne font-semibold">
                Explore:
              </span>
              <button
                type="button"
                onClick={onSelectUnder500}
                className="hover:text-champagne underline underline-offset-4 decoration-ivory/25 cursor-pointer transition-colors"
              >
                Under ₹500
              </button>
              <button
                type="button"
                onClick={onSelectUnder1000}
                className="hover:text-champagne underline underline-offset-4 decoration-ivory/25 cursor-pointer transition-colors"
              >
                Under ₹1,000
              </button>
              <button
                type="button"
                onClick={onSelectFamilyPacks}
                className="hover:text-champagne underline underline-offset-4 decoration-ivory/25 cursor-pointer transition-colors"
              >
                1kg Savers (-12%)
              </button>
              <button
                type="button"
                onClick={onSelectTreats}
                className="hover:text-champagne underline underline-offset-4 decoration-ivory/25 cursor-pointer transition-colors"
              >
                Kunafa &amp; Brittle
              </button>
            </div>
          </motion.div>
        </div>

        {/* Hairline Editorial Ledger Strip */}
        <div className="relative z-20 mt-4 sm:mt-8 pt-3.5 sm:pt-6 border-t border-ivory/12 grid grid-cols-3 gap-3 sm:gap-8">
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
