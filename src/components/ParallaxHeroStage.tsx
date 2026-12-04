"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, Gift, Sparkles } from "lucide-react";
import type { Lang } from "@/data/storeData";

interface ParallaxHeroStageProps {
  lang: Lang;
  pillText: string;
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
  onSelectBulk: () => void;
  onSelectStore: () => void;
  onSelectUnder500: () => void;
  onSelectUnder1000: () => void;
  onSelectFamilyPacks: () => void;
}

export function ParallaxHeroStage({
  lang,
  pillText,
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
  onSelectBulk,
  onSelectStore,
  onSelectUnder500,
  onSelectUnder1000,
  onSelectFamilyPacks,
}: ParallaxHeroStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 130, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 130, damping: 24, mass: 0.6 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const bgX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const typeX = useTransform(smoothX, [-0.5, 0.5], [26, -26]);
  const typeY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const subjectX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const subjectY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const accentMidX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const accentMidY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  const accentNearX = useTransform(smoothX, [-0.5, 0.5], [-34, 34]);
  const accentNearY = useTransform(smoothY, [-0.5, 0.5], [-24, 24]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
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
      className="relative w-full overflow-hidden border-b border-champagne/30 select-none"
      style={{
        perspective: "1350px",
        background:
          "radial-gradient(ellipse 90% 65% at 50% 34%, #5A151C 0%, #2D0C10 48%, #140809 100%)",
      }}
    >
      {/* LAYER 0: Masked Heritage Lattice + Warm Champagne Studio Key Light */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        animate={{ scale: isHovered ? 1.04 : 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="w-full h-full maroon-lattice opacity-90"
          style={{
            maskImage: "radial-gradient(ellipse 80% 68% at 50% 38%, black 30%, transparent 82%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 68% at 50% 38%, black 30%, transparent 82%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(217,168,78,0.28)_0%,rgba(217,168,78,0.06)_38%,transparent_72%)]"
        />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-7 pb-10 sm:pb-14">
        {/* Top Trust Bar */}
        <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/35 backdrop-blur-md border border-champagne/35">
            <span className="w-2 h-2 rounded-full bg-cardamom animate-pulse" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-wide text-champagne uppercase">
              {pillText}
            </span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory/8 backdrop-blur-sm border border-champagne/25 text-[11px] font-medium text-ivory/85">
            <Sparkles className="w-3 h-3 text-champagne" />
            <span>{isHovered ? "3D Layered Depth Active" : "Move cursor to explore 3D depth"}</span>
          </span>
        </div>

        {/* Mobile-Only Quick Tag Chips above Portrait (clean, never overlapping faces) */}
        <div className="sm:hidden relative z-30 flex items-center justify-center gap-2 mb-2">
          <button
            type="button"
            onClick={onSelectBulk}
            className="px-2.5 py-1 rounded-full bg-cardamom text-white text-[10px] font-bold tracking-wider uppercase shadow-md border border-white/20"
          >
            400+ GAIL Boxes
          </button>
          <button
            type="button"
            onClick={onSelectTreats}
            className="px-2.5 py-1 rounded-full bg-champagne text-espresso text-[10px] font-bold tracking-wider uppercase shadow-md"
          >
            Dubai Kunafa · Brittle
          </button>
        </div>

        {/* UNIFIED BORDERLESS 3D PARALLAX STAGE */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative flex flex-col items-center justify-end min-h-[215px] sm:min-h-[360px] lg:min-h-[430px]"
        >
          {/* LAYER 1: Giant Editorial Display Typography ("GOURMET") behind the family */}
          <motion.div
            style={{ x: typeX, y: typeY, transformStyle: "preserve-3d" }}
            animate={{
              z: isHovered ? -22 : 0,
              scale: isHovered ? 0.98 : 1,
            }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            aria-hidden="true"
            className="absolute inset-x-0 top-[4%] sm:top-[2%] flex flex-col items-center justify-center pointer-events-none"
          >
            <span
              className="font-serif font-bold tracking-[0.04em] leading-none text-ivory/90 drop-shadow-[0_14px_40px_rgba(0,0,0,0.65)] whitespace-nowrap"
              style={{
                fontSize: "clamp(3.3rem, 15vw, 11.4rem)",
                maskImage: "linear-gradient(to bottom, black 55%, rgba(0,0,0,0.35) 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 55%, rgba(0,0,0,0.35) 100%)",
              }}
            >
              GOURMET
            </span>
            <span className="text-[8px] sm:text-xs font-bold tracking-[0.42em] uppercase text-champagne/85 mt-1">
              THE GOURMET STORE · SURYABAGH, VIZAG
            </span>
          </motion.div>

          {/* LAYER 2: Transparent Family Portrait with bottom CSS mask melting into the stage */}
          <motion.div
            style={{ x: subjectX, y: subjectY, transformStyle: "preserve-3d" }}
            animate={{
              z: isHovered ? 36 : 0,
              scale: isHovered ? 1.03 : 1,
            }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative z-20 w-full max-w-[360px] sm:max-w-[540px] lg:max-w-[660px] mx-auto pt-8 sm:pt-14"
          >
            <Image
              src="/gourmet-family-heritage.png"
              alt="The Gourmet Store Family — Suryabagh, Visakhapatnam"
              width={1536}
              height={991}
              priority
              className="w-full h-auto object-contain drop-shadow-[0_24px_44px_rgba(0,0,0,0.7)]"
              style={{
                maskImage: "radial-gradient(ellipse 94% 94% at 50% 46%, black 74%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 94% 94% at 50% 46%, black 74%, transparent 100%)",
              }}
            />
          </motion.div>

          {/* LAYER 3A: Floating Gourmet Dry Fruit Accents (Desktop/Tablet) */}
          <motion.div
            style={{ x: accentMidX, y: accentMidY, transformStyle: "preserve-3d" }}
            animate={{
              z: isHovered ? 60 : 0,
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="hidden sm:block absolute inset-0 pointer-events-none z-30"
          >
            <svg
              viewBox="0 0 64 40"
              className="w-14 h-9 absolute top-[20%] left-[7%] -rotate-18 drop-shadow-xl"
              aria-hidden="true"
            >
              <path
                d="M6 20 C16 4 46 3 58 20 C46 36 16 36 6 20Z"
                fill="#C88142"
                stroke="#F1D48F"
                strokeWidth="1.2"
              />
              <path d="M14 19 Q32 13 50 19 M18 25 Q32 22 46 25" stroke="#5E2D0D" strokeWidth="1.3" fill="none" />
            </svg>

            <svg
              viewBox="0 0 64 48"
              className="w-14 h-11 absolute top-[16%] right-[9%] rotate-12 drop-shadow-xl"
              aria-hidden="true"
            >
              <g stroke="#E12D39" strokeWidth="2.5" strokeLinecap="round" fill="none">
                <path d="M8 28 C20 12 36 24 54 10" />
                <path d="M12 36 C28 20 42 32 56 20" />
                <path d="M18 14 C30 26 40 34 50 40" />
              </g>
            </svg>

            <svg
              viewBox="0 0 56 44"
              className="w-12 h-10 absolute bottom-[20%] left-[4%] -rotate-12 drop-shadow-xl"
              aria-hidden="true"
            >
              <ellipse cx="28" cy="22" rx="22" ry="15" fill="#B87E4E" stroke="#F1D48F" strokeWidth="1.2" />
              <ellipse cx="28" cy="22" rx="7" ry="5" fill="#6E4223" opacity="0.7" />
            </svg>

            <svg
              viewBox="0 0 56 40"
              className="w-12 h-9 absolute bottom-[22%] right-[6%] rotate-15 drop-shadow-xl"
              aria-hidden="true"
            >
              <ellipse cx="28" cy="20" rx="21" ry="13" fill="#F6ECD9" stroke="#C7B393" strokeWidth="1.2" />
              <ellipse cx="31" cy="20" rx="13" ry="8" fill="#5D8936" />
            </svg>
          </motion.div>

          {/* LAYER 3B: Interactive Tilted Sticker Tags (Desktop/Tablet) */}
          <motion.div
            style={{ x: accentNearX, y: accentNearY, transformStyle: "preserve-3d" }}
            animate={{
              z: isHovered ? 88 : 0,
              scale: isHovered ? 1.06 : 1,
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="hidden sm:block absolute inset-0 pointer-events-none z-30"
          >
            <button
              type="button"
              onClick={onSelectBulk}
              className="pointer-events-auto absolute top-[28%] left-[12%] -rotate-6 px-3 py-1 rounded-md bg-cardamom text-white text-xs font-bold tracking-wider uppercase shadow-2xl border border-white/25 hover:scale-105 transition-transform cursor-pointer"
            >
              400+ GAIL Boxes
            </button>

            <button
              type="button"
              onClick={onSelectTreats}
              className="pointer-events-auto absolute top-[24%] right-[11%] rotate-6 px-3 py-1 rounded-md bg-champagne text-espresso text-xs font-bold tracking-wider uppercase shadow-2xl border border-white/40 hover:scale-105 transition-transform cursor-pointer"
            >
              Dubai Kunafa · Brittle
            </button>

            <button
              type="button"
              onClick={onSelectStore}
              className="pointer-events-auto absolute bottom-[18%] right-[12%] -rotate-3 px-3 py-1 rounded-md bg-ivory text-maroon text-[11px] font-bold tracking-wider uppercase shadow-2xl border border-brass/40 hover:scale-105 transition-transform cursor-pointer"
            >
              Opp. Alkapuri Hotel
            </button>
          </motion.div>
        </motion.div>

        {/* BLENDED LUXURY LOWER HERO: High-Contrast Ivory & Champagne on Velvet Espresso */}
        <div className="relative z-30 pt-4 sm:pt-5 border-t border-champagne/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
              <h1 className="font-serif text-2xl sm:text-4xl lg:text-[44px] font-bold text-ivory leading-[1.14] tracking-tight">
                {title1} <span className="text-champagne italic font-semibold">{title2}</span>
              </h1>

              <p className="text-xs sm:text-base text-ivory/80 leading-relaxed max-w-2xl">
                {lang === "en" ? (
                  <>
                    Visit our newly renovated{" "}
                    <strong className="text-ivory font-semibold">Suryabagh, Visakhapatnam</strong> store opposite
                    Alkapuri Hotel—featuring selenium-rich{" "}
                    <strong className="text-champagne font-semibold">Brazil Nuts</strong>,{" "}
                    <strong className="text-champagne font-semibold">Kashmiri Mamra Badam</strong>, viral{" "}
                    <strong className="text-champagne font-semibold">Dubai Kunafa</strong>, signature{" "}
                    <strong className="text-champagne font-semibold">Almond Brittle</strong>, and corporate hampers
                    trusted by <strong className="text-ivory font-semibold">GAIL India</strong>.
                  </>
                ) : (
                  <>
                    सूर्याबाग, विशाखापत्तनम में अलकापुरी होटल के सामने स्थित हमारे नए रेनोवेटेड स्टोर पर पधारें—जहां{" "}
                    <strong className="text-champagne font-semibold">ब्राज़ील नट्स</strong>,{" "}
                    <strong className="text-champagne font-semibold">कश्मीरी मामरा बादाम</strong>,{" "}
                    <strong className="text-champagne font-semibold">दुबई कुनाफ़ा</strong>,{" "}
                    <strong className="text-champagne font-semibold">आलमंड ब्रिटल</strong> और{" "}
                    <strong className="text-ivory font-semibold">GAIL India</strong> द्वारा भरोसेमंद कॉर्पोरेट गिफ्ट
                    हैम्पर्स उपलब्ध हैं।
                  </>
                )}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                <a
                  href="#catalog"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-champagne hover:bg-[#E6B860] text-espresso font-bold text-sm sm:text-base shadow-lg transition-all"
                >
                  <span>{ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#wedding-bulk"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ivory/10 hover:bg-ivory/18 backdrop-blur-sm border border-champagne/45 text-ivory font-semibold text-sm sm:text-base transition-all"
                >
                  <Gift className="w-4 h-4 text-champagne" />
                  <span>{ctaSecondary}</span>
                </a>
              </div>
            </div>

            {/* Right-aligned Metrics + Quick Budget Pills */}
            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 border-champagne/20">
                <div>
                  <p className="font-serif text-lg sm:text-2xl font-bold text-champagne tabular-nums">400+</p>
                  <p className="text-[11px] sm:text-[13px] font-medium text-ivory/75 mt-0.5">{metric1Label}</p>
                </div>
                <div className="border-l border-champagne/20 pl-3 sm:pl-5">
                  <p className="font-serif text-lg sm:text-2xl font-bold text-champagne">{metric2Val}</p>
                  <p className="text-[11px] sm:text-[13px] font-medium text-ivory/75 mt-0.5">{metric2Label}</p>
                </div>
                <div className="border-l border-champagne/20 pl-3 sm:pl-5">
                  <p className="font-serif text-base sm:text-xl font-bold text-champagne">{metric3Val}</p>
                  <p className="text-[11px] sm:text-[13px] font-medium text-ivory/75 mt-0.5">{metric3Label}</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-champagne/85 mb-2">
                  Quick Filter · Shop by Budget &amp; Treats
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { label: "Under ₹500 →", onClick: onSelectUnder500 },
                    { label: "Under ₹1,000 →", onClick: onSelectUnder1000 },
                    { label: "1kg Savers (-12%) →", onClick: onSelectFamilyPacks },
                    { label: "Dubai Kunafa & Brittle →", onClick: onSelectTreats },
                  ].map((pill) => (
                    <button
                      key={pill.label}
                      type="button"
                      onClick={pill.onClick}
                      className="min-h-[38px] px-3 py-1.5 rounded-full bg-ivory/10 hover:bg-champagne hover:text-espresso border border-champagne/35 text-xs font-semibold text-ivory whitespace-nowrap transition-colors cursor-pointer"
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
