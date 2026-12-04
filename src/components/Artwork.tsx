"use client";

import { useId } from "react";
import type { ArtworkId } from "@/data/storeData";

export function BrandLogoSvg({
  className = "w-8 h-8",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const strokeColor = variant === "dark" ? "#D9A84E" : "#6E1B22";
  const fillColor = variant === "dark" ? "#FDF9F2" : "#6E1B22";
  const seamColor = variant === "dark" ? "#6E1B22" : "#D9A84E";

  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24 4C20.5 7.8 14 9.5 11.5 15.5C9.5 20.3 10 26 10 38H38C38 26 38.5 20.3 36.5 15.5C34 9.5 27.5 7.8 24 4Z"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M7 41.5H41"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {variant === "light" && <circle cx="24" cy="4" r="2" fill="#9C6B19" />}
      <path
        d="M24 13.5C19.2 19 17.6 24.4 17.6 28.4C17.6 32.1 20.4 34.8 24 34.8C27.6 34.8 30.4 32.1 30.4 28.4C30.4 24.4 28.8 19 24 13.5Z"
        fill={fillColor}
      />
      <path
        d="M24 17.5V31.8"
        stroke={seamColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {variant === "light" && (
        <path
          d="M21.2 25.5C21.2 28 22.3 30 24 31"
          stroke="#D9A84E"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
      )}
    </svg>
  );
}

export function RoyalPlatterSvg() {
  const uid = useId().replace(/:/g, "");
  const ids = {
    platterBrass: `${uid}-pb`,
    platterInner: `${uid}-pi`,
    bowlMaroon: `${uid}-bm`,
    bowlCream: `${uid}-bc`,
    almondGrad: `${uid}-ag`,
    cashewGrad: `${uid}-cg`,
    pistaGreen: `${uid}-pg`,
    figGrad: `${uid}-fg`,
    softShadow: `${uid}-ss`,
    bowlShadow: `${uid}-bs`,
  };

  return (
    <svg
      viewBox="0 0 540 410"
      className="w-full h-auto drop-shadow-sm select-none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Royal Brass Tasting Platter featuring Kashmiri Mamra Almonds, Goan W180 Cashews, Roasted Pistachios, Afghani Figs, and Kashmiri Saffron"
    >
      <defs>
        <radialGradient id={ids.platterBrass} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#F1D48F" />
          <stop offset="55%" stopColor="#C9963D" />
          <stop offset="100%" stopColor="#8B5A14" />
        </radialGradient>
        <radialGradient id={ids.platterInner} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="75%" stopColor="#F6EBD8" />
          <stop offset="100%" stopColor="#E5D1B1" />
        </radialGradient>
        <radialGradient id={ids.bowlMaroon} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#8F2831" />
          <stop offset="70%" stopColor="#6E1B22" />
          <stop offset="100%" stopColor="#481015" />
        </radialGradient>
        <radialGradient id={ids.bowlCream} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="75%" stopColor="#F3E8D6" />
          <stop offset="100%" stopColor="#D8C3A4" />
        </radialGradient>
        <linearGradient id={ids.almondGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C88246" />
          <stop offset="55%" stopColor="#9A5724" />
          <stop offset="100%" stopColor="#6B3712" />
        </linearGradient>
        <linearGradient id={ids.cashewGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF9EB" />
          <stop offset="65%" stopColor="#F2DFB9" />
          <stop offset="100%" stopColor="#D5B682" />
        </linearGradient>
        <linearGradient id={ids.pistaGreen} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9AC162" />
          <stop offset="65%" stopColor="#5E8A38" />
          <stop offset="100%" stopColor="#3F6024" />
        </linearGradient>
        <radialGradient id={ids.figGrad} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#D6A979" />
          <stop offset="65%" stopColor="#A67449" />
          <stop offset="100%" stopColor="#764C2C" />
        </radialGradient>
        <filter id={ids.softShadow} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#231416" floodOpacity="0.16" />
        </filter>
        <filter id={ids.bowlShadow} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#231416" floodOpacity="0.18" />
        </filter>
      </defs>

      <ellipse cx="270" cy="212" rx="212" ry="178" fill="#231416" opacity="0.08" />

      <g filter={`url(#${ids.softShadow})`}>
        <circle cx="270" cy="204" r="184" fill={`url(#${ids.platterBrass})`} />
        <circle
          cx="270"
          cy="204"
          r="172"
          fill="none"
          stroke="#FFF4D6"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          opacity="0.7"
        />
        <circle cx="270" cy="204" r="165" fill={`url(#${ids.platterInner})`} />
        <circle cx="270" cy="204" r="158" fill="none" stroke="#C9963D" strokeWidth="1" opacity="0.55" />
      </g>

      {/* BOWL 1: Kashmiri Mamra Badam */}
      <g transform="translate(178, 128)" filter={`url(#${ids.bowlShadow})`}>
        <circle cx="0" cy="0" r="64" fill={`url(#${ids.bowlMaroon})`} stroke="#D9A84E" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="56" fill="#4E1419" />
        <g transform="rotate(-24) translate(-24,-14)">
          <ellipse rx="19" ry="10.5" fill={`url(#${ids.almondGrad})`} />
          <path d="M-12 0 Q0 -4 12 0" stroke="#5A2C0E" strokeWidth="1.1" fill="none" opacity="0.6" />
        </g>
        <g transform="rotate(18) translate(16,-22)">
          <ellipse rx="19" ry="10.5" fill={`url(#${ids.almondGrad})`} />
          <path d="M-11 1 Q0 -3 11 1" stroke="#5A2C0E" strokeWidth="1.1" fill="none" opacity="0.6" />
        </g>
        <g transform="rotate(62) translate(14,16)">
          <ellipse rx="19" ry="10.5" fill={`url(#${ids.almondGrad})`} />
          <path d="M-10 0 Q0 -3 10 0" stroke="#5A2C0E" strokeWidth="1.1" fill="none" opacity="0.6" />
        </g>
        <g transform="rotate(-68) translate(-18,16)">
          <ellipse rx="19" ry="10.5" fill={`url(#${ids.almondGrad})`} />
          <path d="M-10 0 Q0 -3 10 0" stroke="#5A2C0E" strokeWidth="1.1" fill="none" opacity="0.6" />
        </g>
        <g transform="rotate(-8) translate(-18,24)">
          <ellipse rx="18" ry="10" fill={`url(#${ids.almondGrad})`} />
        </g>
        <g transform="rotate(30) translate(22,6)">
          <ellipse rx="18" ry="10" fill={`url(#${ids.almondGrad})`} />
        </g>
        <g transform="rotate(-12) translate(0,-4)">
          <ellipse rx="21" ry="11.5" fill="#BA7236" stroke="#6E3914" strokeWidth="0.7" />
          <path
            d="M-14 -1 Q0 -5 14 -1 M-11 3 Q0 1 11 3"
            stroke="#5A2C0E"
            strokeWidth="1"
            fill="none"
            opacity="0.55"
          />
        </g>
        <g transform="rotate(42) translate(-6,12)">
          <ellipse rx="19" ry="10.5" fill={`url(#${ids.almondGrad})`} />
          <path d="M-11 0 Q0 -3 11 0" stroke="#5A2C0E" strokeWidth="1" fill="none" opacity="0.55" />
        </g>
      </g>

      {/* BOWL 2: Goan W180 King Kaju */}
      <g transform="translate(362, 128)" filter={`url(#${ids.bowlShadow})`}>
        <circle cx="0" cy="0" r="64" fill={`url(#${ids.bowlCream})`} stroke="#C9963D" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="56" fill="#E9DAC3" />
        <g transform="translate(-26,-16) rotate(-18)">
          <path
            d="M-10 -8 C2 -18 22 -12 20 4 C18 16 4 20 -4 12 C2 8 6 2 2 -2 C-3 -5 -8 -2 -10 -8Z"
            fill={`url(#${ids.cashewGrad})`}
            stroke="#C9A66E"
            strokeWidth="0.9"
          />
        </g>
        <g transform="translate(18,-20) rotate(58)">
          <path
            d="M-10 -8 C2 -18 22 -12 20 4 C18 16 4 20 -4 12 C2 8 6 2 2 -2 C-3 -5 -8 -2 -10 -8Z"
            fill={`url(#${ids.cashewGrad})`}
            stroke="#C9A66E"
            strokeWidth="0.9"
          />
        </g>
        <g transform="translate(22,16) rotate(132)">
          <path
            d="M-10 -8 C2 -18 22 -12 20 4 C18 16 4 20 -4 12 C2 8 6 2 2 -2 C-3 -5 -8 -2 -10 -8Z"
            fill={`url(#${ids.cashewGrad})`}
            stroke="#C9A66E"
            strokeWidth="0.9"
          />
        </g>
        <g transform="translate(-20,22) rotate(-115)">
          <path
            d="M-10 -8 C2 -18 22 -12 20 4 C18 16 4 20 -4 12 C2 8 6 2 2 -2 C-3 -5 -8 -2 -10 -8Z"
            fill={`url(#${ids.cashewGrad})`}
            stroke="#C9A66E"
            strokeWidth="0.9"
          />
        </g>
        <g transform="translate(2,4) rotate(16)">
          <path
            d="M-12 -10 C2 -21 25 -14 23 4 C20 18 4 23 -6 14 C1 9 6 2 1 -3 C-4 -6 -10 -2 -12 -10Z"
            fill="#FFFDF6"
            stroke="#C9A66E"
            strokeWidth="1"
          />
        </g>
        <g transform="translate(-14,2) rotate(88)">
          <path
            d="M-10 -8 C2 -18 22 -12 20 4 C18 16 4 20 -4 12 C2 8 6 2 2 -2 C-3 -5 -8 -2 -10 -8Z"
            fill={`url(#${ids.cashewGrad})`}
            stroke="#C9A66E"
            strokeWidth="0.9"
          />
        </g>
      </g>

      {/* BOWL 3: Iranian Roasted Pistachios */}
      <g transform="translate(178, 280)" filter={`url(#${ids.bowlShadow})`}>
        <circle cx="0" cy="0" r="64" fill={`url(#${ids.bowlCream})`} stroke="#C9963D" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="56" fill="#E9DAC3" />
        <g transform="translate(-22,-18) rotate(-25)">
          <ellipse rx="16" ry="11" fill="#EFE4CE" stroke="#CBB99B" strokeWidth="1" />
          <ellipse cx="2" cy="0" rx="11" ry="6.5" fill={`url(#${ids.pistaGreen})`} />
        </g>
        <g transform="translate(18,-20) rotate(32)">
          <ellipse rx="16" ry="11" fill="#EFE4CE" stroke="#CBB99B" strokeWidth="1" />
          <ellipse cx="2" cy="0" rx="11" ry="6.5" fill={`url(#${ids.pistaGreen})`} />
        </g>
        <g transform="translate(20,18) rotate(118)">
          <ellipse rx="16" ry="11" fill="#EFE4CE" stroke="#CBB99B" strokeWidth="1" />
          <ellipse cx="2" cy="0" rx="11" ry="6.5" fill={`url(#${ids.pistaGreen})`} />
        </g>
        <g transform="translate(-22,18) rotate(-130)">
          <ellipse rx="16" ry="11" fill="#EFE4CE" stroke="#CBB99B" strokeWidth="1" />
          <ellipse cx="2" cy="0" rx="11" ry="6.5" fill={`url(#${ids.pistaGreen})`} />
        </g>
        <g transform="translate(-4,4) rotate(12)">
          <ellipse rx="18" ry="12" fill="#F8F0DF" stroke="#CBB99B" strokeWidth="1" />
          <ellipse cx="2" cy="0" rx="12.5" ry="7.2" fill={`url(#${ids.pistaGreen})`} />
          <ellipse cx="4" cy="-1" rx="5" ry="2.2" fill="#B5D97D" opacity="0.6" />
        </g>
        <g transform="translate(14,-2) rotate(-55)">
          <ellipse rx="15" ry="10.5" fill="#EFE4CE" stroke="#CBB99B" strokeWidth="1" />
          <ellipse cx="2" cy="0" rx="10" ry="6" fill={`url(#${ids.pistaGreen})`} />
        </g>
      </g>

      {/* BOWL 4: Afghani Jumbo Anjeer */}
      <g transform="translate(362, 280)" filter={`url(#${ids.bowlShadow})`}>
        <circle cx="0" cy="0" r="64" fill={`url(#${ids.bowlMaroon})`} stroke="#D9A84E" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="56" fill="#4E1419" />
        <g transform="translate(-18,-14)">
          <circle r="22" fill={`url(#${ids.figGrad})`} stroke="#6B4324" strokeWidth="0.9" />
          <circle r="7" fill="#6E4122" opacity="0.65" />
          <circle cx="0" cy="0" r="2.2" fill="#D6A979" />
        </g>
        <g transform="translate(18,-10)">
          <circle r="21" fill={`url(#${ids.figGrad})`} stroke="#6B4324" strokeWidth="0.9" />
          <circle r="6.5" fill="#6E4122" opacity="0.65" />
          <circle cx="0" cy="0" r="2" fill="#D6A979" />
        </g>
        <g transform="translate(0,18)">
          <circle r="23" fill={`url(#${ids.figGrad})`} stroke="#6B4324" strokeWidth="1" />
          <circle r="7.5" fill="#6E4122" opacity="0.7" />
          <circle cx="0" cy="0" r="2.4" fill="#E3BC8E" />
        </g>
      </g>

      {/* CENTER MINI BRASS KATORI: Pampore Crimson Kesar */}
      <g transform="translate(270, 204)" filter={`url(#${ids.bowlShadow})`}>
        <circle cx="0" cy="0" r="40" fill={`url(#${ids.platterBrass})`} stroke="#FFF5DA" strokeWidth="2" />
        <circle cx="0" cy="0" r="32" fill="#FFFDF7" />
        <g stroke="#B81D24" strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M-16 -6 C-6 -14 6 -10 15 -14" />
          <path d="M-18 4 C-4 -4 8 6 18 -2" />
          <path d="M-14 14 C-2 8 6 14 16 8" />
          <path d="M-10 -15 C0 -2 4 6 12 16" />
          <path d="M8 -16 C2 -4 -6 4 -12 14" />
        </g>
        <g stroke="#D95D24" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.85">
          <path d="M-12 -10 C-2 -12 8 -2 14 -6" />
          <path d="M-14 8 C-2 2 8 10 14 2" />
        </g>
      </g>

      <text
        x="270"
        y="394"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="#574845"
      >
        Mamra Badam · W180 Kaju · Iranian Pista · Afghani Anjeer · Pampore Kesar
      </text>
    </svg>
  );
}

export function ProductArtworkSvg({ artId }: { artId: ArtworkId }) {
  const uid = useId().replace(/:/g, "");
  const bg = `${uid}-bg`;
  const fg = `${uid}-fg`;
  const accent = `${uid}-ac`;

  switch (artId) {
    case "badam":
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id={bg} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#FFFDF8" />
              <stop offset="100%" stopColor="#F1E4CF" />
            </radialGradient>
            <linearGradient id={fg} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C88142" />
              <stop offset="60%" stopColor="#98531E" />
              <stop offset="100%" stopColor="#65320E" />
            </linearGradient>
          </defs>
          <rect width="280" height="210" fill={`url(#${bg})`} />
          <ellipse cx="140" cy="158" rx="92" ry="26" fill="#231416" opacity="0.09" />
          <ellipse cx="140" cy="134" rx="88" ry="44" fill="#6E1B22" stroke="#D9A84E" strokeWidth="2.5" />
          <ellipse cx="140" cy="130" rx="79" ry="37" fill="#491116" />
          <g transform="translate(105,118) rotate(-25)">
            <path d="M-24 0 C-14 -14 14 -15 26 0 C14 14 -14 14 -24 0Z" fill={`url(#${fg})`} />
            <path d="M-16 -1 Q0 -6 17 -1 M-12 4 Q0 1 13 4" stroke="#532609" strokeWidth="1.2" fill="none" opacity="0.6" />
          </g>
          <g transform="translate(168,116) rotate(22)">
            <path d="M-24 0 C-14 -14 14 -15 26 0 C14 14 -14 14 -24 0Z" fill={`url(#${fg})`} />
            <path d="M-16 -1 Q0 -6 17 -1 M-12 4 Q0 1 13 4" stroke="#532609" strokeWidth="1.2" fill="none" opacity="0.6" />
          </g>
          <g transform="translate(140,104) rotate(6)">
            <path d="M-26 0 C-15 -15 15 -16 28 0 C15 15 -15 15 -26 0Z" fill="#BA7234" stroke="#6B3611" strokeWidth="0.9" />
            <path d="M-18 -2 Q0 -7 18 -2 M-14 4 Q0 1 14 4" stroke="#532609" strokeWidth="1.2" fill="none" opacity="0.6" />
          </g>
          <g transform="translate(124,136) rotate(14)">
            <path d="M-25 0 C-15 -14 15 -15 27 0 C15 14 -15 14 -25 0Z" fill={`url(#${fg})`} />
            <path d="M-16 0 Q0 -5 16 0" stroke="#532609" strokeWidth="1.2" fill="none" opacity="0.55" />
          </g>
          <g transform="translate(166,138) rotate(-18)">
            <path d="M-25 0 C-15 -14 15 -15 27 0 C15 14 -15 14 -25 0Z" fill="#B56B2E" stroke="#65320E" strokeWidth="0.8" />
            <path d="M-15 0 Q0 -5 15 0" stroke="#532609" strokeWidth="1.2" fill="none" opacity="0.55" />
          </g>
          <g transform="translate(144,122) rotate(-8)">
            <path d="M-27 0 C-16 -15 16 -16 29 0 C16 15 -16 15 -27 0Z" fill="#C98245" stroke="#6D3813" strokeWidth="0.9" />
            <path d="M-18 -2 Q0 -7 18 -2 M-13 4 Q0 2 14 4" stroke="#5E2D0D" strokeWidth="1.2" fill="none" opacity="0.6" />
          </g>
          <g transform="translate(56,166) rotate(-14)">
            <path d="M-19 0 C-11 -10 11 -11 21 0 C11 10 -11 10 -19 0Z" fill={`url(#${fg})`} />
            <path d="M-11 0 Q0 -4 11 0" stroke="#532609" strokeWidth="1" fill="none" opacity="0.55" />
          </g>
          <g transform="translate(226,164) rotate(28)">
            <path d="M-19 0 C-11 -10 11 -11 21 0 C11 10 -11 10 -19 0Z" fill="#B87033" />
            <path d="M-11 0 Q0 -4 11 0" stroke="#532609" strokeWidth="1" fill="none" opacity="0.55" />
          </g>
        </svg>
      );

    case "kaju":
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id={bg} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#FFFDF8" />
              <stop offset="100%" stopColor="#EFE4D2" />
            </radialGradient>
            <linearGradient id={fg} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFDF5" />
              <stop offset="65%" stopColor="#F2DFBA" />
              <stop offset="100%" stopColor="#D4B27B" />
            </linearGradient>
          </defs>
          <rect width="280" height="210" fill={`url(#${bg})`} />
          <ellipse cx="140" cy="158" rx="92" ry="26" fill="#231416" opacity="0.09" />
          <ellipse cx="140" cy="134" rx="88" ry="44" fill="#2D1B1D" stroke="#D9A84E" strokeWidth="2.4" />
          <ellipse cx="140" cy="130" rx="79" ry="37" fill="#1E1112" />
          <g transform="translate(106,120) rotate(-18)">
            <path d="M-14 -11 C2 -24 30 -16 27 5 C24 22 5 26 -6 16 C3 11 8 3 2 -3 C-4 -7 -11 -3 -14 -11Z" fill={`url(#${fg})`} stroke="#C8A26A" strokeWidth="1" />
          </g>
          <g transform="translate(166,116) rotate(48)">
            <path d="M-14 -11 C2 -24 30 -16 27 5 C24 22 5 26 -6 16 C3 11 8 3 2 -3 C-4 -7 -11 -3 -14 -11Z" fill={`url(#${fg})`} stroke="#C8A26A" strokeWidth="1" />
          </g>
          <g transform="translate(136,104) rotate(12)">
            <path d="M-15 -12 C2 -26 32 -17 29 5 C25 23 6 28 -7 17 C3 11 8 3 2 -3 C-4 -7 -12 -3 -15 -12Z" fill="#FFFDF6" stroke="#C8A26A" strokeWidth="1" />
          </g>
          <g transform="translate(126,138) rotate(118)">
            <path d="M-14 -11 C2 -24 30 -16 27 5 C24 22 5 26 -6 16 C3 11 8 3 2 -3 C-4 -7 -11 -3 -14 -11Z" fill={`url(#${fg})`} stroke="#C8A26A" strokeWidth="1" />
          </g>
          <g transform="translate(168,136) rotate(-75)">
            <path d="M-14 -11 C2 -24 30 -16 27 5 C24 22 5 26 -6 16 C3 11 8 3 2 -3 C-4 -7 -11 -3 -14 -11Z" fill="#FDF5E2" stroke="#C8A26A" strokeWidth="1" />
          </g>
          <g transform="translate(142,126) rotate(-10)">
            <path d="M-15 -12 C2 -26 32 -17 29 5 C25 23 6 28 -7 17 C3 11 8 3 2 -3 C-4 -7 -12 -3 -15 -12Z" fill="#FFFDF7" stroke="#C8A26A" strokeWidth="1" />
          </g>
          <g transform="translate(222,162) rotate(22)">
            <path d="M-12 -9 C2 -20 25 -13 22 4 C19 18 4 22 -5 13 C2 9 7 2 2 -2 C-3 -6 -9 -2 -12 -9Z" fill={`url(#${fg})`} stroke="#C8A26A" strokeWidth="0.9" />
          </g>
        </svg>
      );

    case "pista":
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id={bg} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#FDFCF7" />
              <stop offset="100%" stopColor="#EAE6D7" />
            </radialGradient>
            <linearGradient id={fg} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A5CC6A" />
              <stop offset="65%" stopColor="#5D8936" />
              <stop offset="100%" stopColor="#3B5C20" />
            </linearGradient>
          </defs>
          <rect width="280" height="210" fill={`url(#${bg})`} />
          <ellipse cx="140" cy="158" rx="92" ry="26" fill="#231416" opacity="0.09" />
          <ellipse cx="140" cy="134" rx="88" ry="44" fill="#9C6B19" stroke="#F1D48F" strokeWidth="2.2" />
          <ellipse cx="140" cy="130" rx="79" ry="37" fill="#6F4A10" />
          <g transform="translate(106,120) rotate(-20)">
            <ellipse rx="22" ry="14" fill="#F6ECD9" stroke="#C7B393" strokeWidth="1.2" />
            <ellipse cx="3" cy="0" rx="14" ry="8.5" fill={`url(#${fg})`} />
            <path d="M-18 -2 C-8 -12 8 -12 18 -4" stroke="#E0D1B7" strokeWidth="1.5" fill="none" />
          </g>
          <g transform="translate(166,118) rotate(24)">
            <ellipse rx="22" ry="14" fill="#F6ECD9" stroke="#C7B393" strokeWidth="1.2" />
            <ellipse cx="3" cy="0" rx="14" ry="8.5" fill={`url(#${fg})`} />
          </g>
          <g transform="translate(140,104) rotate(5)">
            <ellipse rx="23" ry="15" fill="#FBF4E5" stroke="#C7B393" strokeWidth="1.2" />
            <ellipse cx="2" cy="0" rx="15" ry="9" fill={`url(#${fg})`} />
            <ellipse cx="5" cy="-2" rx="6" ry="2.5" fill="#C2E48C" opacity="0.55" />
          </g>
          <g transform="translate(122,138) rotate(14)">
            <ellipse rx="22" ry="14" fill="#F6ECD9" stroke="#C7B393" strokeWidth="1.2" />
            <ellipse cx="3" cy="0" rx="14" ry="8.5" fill={`url(#${fg})`} />
          </g>
          <g transform="translate(164,138) rotate(-16)">
            <ellipse rx="22" ry="14" fill="#F6ECD9" stroke="#C7B393" strokeWidth="1.2" />
            <ellipse cx="3" cy="0" rx="14" ry="8.5" fill={`url(#${fg})`} />
          </g>
          <g transform="translate(144,124) rotate(-8)">
            <ellipse rx="24" ry="15" fill="#FFF8EA" stroke="#C7B393" strokeWidth="1.2" />
            <ellipse cx="2" cy="0" rx="15.5" ry="9" fill={`url(#${fg})`} />
          </g>
          <g transform="translate(56,164) rotate(-25)">
            <ellipse rx="14" ry="8" fill={`url(#${fg})`} />
            <ellipse cx="-2" cy="-2" rx="5" ry="2" fill="#C7E696" opacity="0.6" />
          </g>
        </svg>
      );

    case "akhrot":
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id={bg} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#FFFDF8" />
              <stop offset="100%" stopColor="#EFE3D3" />
            </radialGradient>
            <linearGradient id={fg} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F1D5A8" />
              <stop offset="60%" stopColor="#C89B62" />
              <stop offset="100%" stopColor="#966A38" />
            </linearGradient>
          </defs>
          <rect width="280" height="210" fill={`url(#${bg})`} />
          <ellipse cx="140" cy="158" rx="92" ry="26" fill="#231416" opacity="0.09" />
          <ellipse cx="140" cy="134" rx="88" ry="44" fill="#521218" stroke="#D9A84E" strokeWidth="2.4" />
          <ellipse cx="140" cy="130" rx="79" ry="37" fill="#3B0D11" />
          <g transform="translate(110,122) rotate(-14)">
            <path d="M0 -14 C-10 -22 -24 -12 -20 0 C-24 12 -10 22 0 14 C10 22 24 12 20 0 C24 -12 10 -22 0 -14Z" fill={`url(#${fg})`} stroke="#8B5E30" strokeWidth="1" />
            <path d="M0 -12 V12 M-12 -5 Q-6 0 -12 6 M12 -5 Q6 0 12 6" stroke="#7A5026" strokeWidth="1.2" fill="none" opacity="0.7" />
          </g>
          <g transform="translate(166,120) rotate(18)">
            <path d="M0 -14 C-10 -22 -24 -12 -20 0 C-24 12 -10 22 0 14 C10 22 24 12 20 0 C24 -12 10 -22 0 -14Z" fill={`url(#${fg})`} stroke="#8B5E30" strokeWidth="1" />
            <path d="M0 -12 V12 M-12 -5 Q-6 0 -12 6 M12 -5 Q6 0 12 6" stroke="#7A5026" strokeWidth="1.2" fill="none" opacity="0.7" />
          </g>
          <g transform="translate(140,108) rotate(4)">
            <path d="M0 -15 C-11 -24 -26 -13 -22 0 C-26 13 -11 24 0 15 C11 24 26 13 22 0 C26 -13 11 -24 0 -15Z" fill="#F5DCB2" stroke="#8B5E30" strokeWidth="1" />
            <path d="M0 -13 V13 M-13 -5 Q-6 0 -13 6 M13 -5 Q6 0 13 6" stroke="#80562B" strokeWidth="1.2" fill="none" opacity="0.7" />
          </g>
          <g transform="translate(140,136) rotate(-6)">
            <path d="M0 -15 C-11 -24 -26 -13 -22 0 C-26 13 -11 24 0 15 C11 24 26 13 22 0 C26 -13 11 -24 0 -15Z" fill={`url(#${fg})`} stroke="#8B5E30" strokeWidth="1" />
            <path d="M0 -13 V13 M-13 -5 Q-6 0 -13 6 M13 -5 Q6 0 13 6" stroke="#7A5026" strokeWidth="1.2" fill="none" opacity="0.7" />
          </g>
        </svg>
      );

    case "anjeer":
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id={bg} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#FFFDF8" />
              <stop offset="100%" stopColor="#EFE2D0" />
            </radialGradient>
            <radialGradient id={fg} cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#DDB282" />
              <stop offset="65%" stopColor="#AE7A4C" />
              <stop offset="100%" stopColor="#7A4F2C" />
            </radialGradient>
          </defs>
          <rect width="280" height="210" fill={`url(#${bg})`} />
          <ellipse cx="140" cy="158" rx="92" ry="26" fill="#231416" opacity="0.09" />
          <ellipse cx="140" cy="134" rx="88" ry="44" fill="#FFFFFF" stroke="#D9A84E" strokeWidth="2.2" />
          <ellipse cx="140" cy="131" rx="79" ry="37" fill="#F6ECDC" />
          <g transform="translate(108,126)">
            <ellipse rx="30" ry="22" fill={`url(#${fg})`} stroke="#6F4525" strokeWidth="1" />
            <ellipse rx="9" ry="6.5" fill="#6F4222" opacity="0.7" />
            <circle r="2.5" fill="#E4BE90" />
          </g>
          <g transform="translate(170,124)">
            <ellipse rx="30" ry="22" fill={`url(#${fg})`} stroke="#6F4525" strokeWidth="1" />
            <ellipse rx="9" ry="6.5" fill="#6F4222" opacity="0.7" />
            <circle r="2.5" fill="#E4BE90" />
          </g>
          <g transform="translate(138,112)">
            <ellipse rx="32" ry="23" fill={`url(#${fg})`} stroke="#6F4525" strokeWidth="1" />
            <ellipse rx="9.5" ry="7" fill="#6F4222" opacity="0.75" />
            <circle r="2.8" fill="#EBC89C" />
          </g>
          <g transform="translate(142,138)">
            <ellipse rx="31" ry="22" fill={`url(#${fg})`} stroke="#6F4525" strokeWidth="1" />
            <ellipse rx="9" ry="6.5" fill="#6F4222" opacity="0.7" />
            <circle r="2.6" fill="#E4BE90" />
          </g>
          <g transform="translate(216,160)">
            <ellipse rx="18" ry="13" fill="#B87E4E" stroke="#6E4223" strokeWidth="1" />
            <ellipse rx="13" ry="9" fill="#9E3B3B" />
            <g fill="#F4D39B">
              <circle cx="-4" cy="-2" r="1.2" />
              <circle cx="3" cy="-3" r="1.2" />
              <circle cx="0" cy="2" r="1.2" />
              <circle cx="-6" cy="3" r="1.1" />
              <circle cx="6" cy="2" r="1.1" />
            </g>
          </g>
        </svg>
      );

    case "brazil":
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id={bg} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#FFFDF8" />
              <stop offset="100%" stopColor="#EFE4D2" />
            </radialGradient>
            <linearGradient id={fg} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF9EC" />
              <stop offset="65%" stopColor="#EBDCBE" />
              <stop offset="100%" stopColor="#C9AE82" />
            </linearGradient>
          </defs>
          <rect width="280" height="210" fill={`url(#${bg})`} />
          <ellipse cx="140" cy="158" rx="92" ry="26" fill="#231416" opacity="0.09" />
          <ellipse cx="140" cy="134" rx="88" ry="44" fill="#1E6B42" stroke="#D9A84E" strokeWidth="2.4" />
          <ellipse cx="140" cy="130" rx="79" ry="37" fill="#144A2D" />
          {/* Smooth creamy crescent-shaped Brazil nuts with dark brown skin edge */}
          <g transform="translate(106,122) rotate(-22)">
            <ellipse rx="24" ry="11" fill={`url(#${fg})`} stroke="#7D522D" strokeWidth="2.2" />
            <path d="M-16 0 Q0 -4 16 0" stroke="#D1BA93" strokeWidth="1" fill="none" />
          </g>
          <g transform="translate(166,118) rotate(24)">
            <ellipse rx="24" ry="11" fill={`url(#${fg})`} stroke="#7D522D" strokeWidth="2.2" />
            <path d="M-16 0 Q0 -4 16 0" stroke="#D1BA93" strokeWidth="1" fill="none" />
          </g>
          <g transform="translate(138,104) rotate(8)">
            <ellipse rx="25" ry="12" fill="#FFFDF6" stroke="#7D522D" strokeWidth="2.2" />
            <path d="M-16 0 Q0 -4 16 0" stroke="#D1BA93" strokeWidth="1" fill="none" />
          </g>
          <g transform="translate(136,136) rotate(-10)">
            <ellipse rx="26" ry="12" fill={`url(#${fg})`} stroke="#7D522D" strokeWidth="2.2" />
            <path d="M-17 0 Q0 -4 17 0" stroke="#D1BA93" strokeWidth="1" fill="none" />
          </g>
          <g transform="translate(58,162) rotate(-18)">
            <ellipse rx="18" ry="8.5" fill={`url(#${fg})`} stroke="#7D522D" strokeWidth="1.8" />
          </g>
        </svg>
      );

    case "kunafa":
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id={bg} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#FFFDF8" />
              <stop offset="100%" stopColor="#F2E2C6" />
            </radialGradient>
            <linearGradient id={fg} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5C321E" />
              <stop offset="60%" stopColor="#3E1E10" />
              <stop offset="100%" stopColor="#261108" />
            </linearGradient>
            <linearGradient id={accent} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8CC152" />
              <stop offset="100%" stopColor="#5E9130" />
            </linearGradient>
          </defs>
          <rect width="280" height="210" fill={`url(#${bg})`} />
          <ellipse cx="140" cy="160" rx="92" ry="20" fill="#231416" opacity="0.12" />
          {/* Artisanal Dubai Kunafa Chocolate Bar */}
          <g transform="rotate(-6 140 108)">
            <rect x="58" y="64" width="164" height="86" rx="12" fill={`url(#${fg})`} stroke="#D9A84E" strokeWidth="2" />
            {/* Chocolate Segments */}
            <rect x="68" y="74" width="44" height="30" rx="4" fill="#4A2515" stroke="#6E3B24" strokeWidth="1" />
            <rect x="118" y="74" width="44" height="30" rx="4" fill="#4A2515" stroke="#6E3B24" strokeWidth="1" />
            <rect x="68" y="110" width="44" height="30" rx="4" fill="#4A2515" stroke="#6E3B24" strokeWidth="1" />
            <rect x="118" y="110" width="44" height="30" rx="4" fill="#4A2515" stroke="#6E3B24" strokeWidth="1" />
            {/* Rich Pistachio Kunafa Filling Cross-Section on Right */}
            <rect x="166" y="72" width="48" height="70" rx="6" fill={`url(#${accent})`} stroke="#D9A84E" strokeWidth="1.5" />
            {/* Crispy Golden Kataifi Strands */}
            <g stroke="#F3C969" strokeWidth="1.6" strokeLinecap="round" fill="none">
              <path d="M172 82 Q186 78 206 84" />
              <path d="M170 94 Q190 98 208 92" />
              <path d="M172 106 Q188 100 206 108" />
              <path d="M170 118 Q190 124 208 116" />
              <path d="M174 130 Q190 126 206 132" />
            </g>
            {/* Gold Foil Drizzle */}
            <path d="M74 80 C88 90 100 76 112 88" stroke="#D9A84E" strokeWidth="1.5" fill="none" opacity="0.8" />
            <path d="M124 122 C136 114 148 128 158 118" stroke="#D9A84E" strokeWidth="1.5" fill="none" opacity="0.8" />
          </g>
        </svg>
      );

    case "brittle":
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id={bg} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#FFFDF8" />
              <stop offset="100%" stopColor="#F2E4CE" />
            </radialGradient>
            <linearGradient id={fg} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2BE63" />
              <stop offset="55%" stopColor="#C97E28" />
              <stop offset="100%" stopColor="#8F4F11" />
            </linearGradient>
          </defs>
          <rect width="280" height="210" fill={`url(#${bg})`} />
          <ellipse cx="140" cy="158" rx="92" ry="24" fill="#231416" opacity="0.1" />
          {/* Ceramic Plate */}
          <ellipse cx="140" cy="134" rx="88" ry="42" fill="#FFFFFF" stroke="#D9A84E" strokeWidth="2.2" />
          <ellipse cx="140" cy="131" rx="79" ry="35" fill="#FBF4E7" />
          {/* Golden Caramelized Almond Brittle Shards */}
          <g transform="translate(105,120) rotate(-14)">
            <polygon points="-28,-12 18,-18 28,8 -16,18" fill={`url(#${fg})`} stroke="#753E0C" strokeWidth="1" />
            <ellipse cx="-6" cy="-2" rx="8" ry="4.5" fill="#FDF2DC" stroke="#8C4F1C" strokeWidth="0.8" />
            <ellipse cx="12" cy="4" rx="7" ry="4" fill="#FDF2DC" stroke="#8C4F1C" strokeWidth="0.8" />
          </g>
          <g transform="translate(168,124) rotate(18)">
            <polygon points="-24,-14 22,-10 26,14 -20,16" fill={`url(#${fg})`} stroke="#753E0C" strokeWidth="1" />
            <ellipse cx="-4" cy="2" rx="8" ry="4.5" fill="#FDF2DC" stroke="#8C4F1C" strokeWidth="0.8" />
            <ellipse cx="12" cy="-3" rx="6.5" ry="3.8" fill="#FDF2DC" stroke="#8C4F1C" strokeWidth="0.8" />
          </g>
          <g transform="translate(138,108) rotate(4)">
            <polygon points="-30,-10 24,-14 30,10 -22,14" fill="#E39A3B" stroke="#753E0C" strokeWidth="1" />
            <ellipse cx="-10" cy="0" rx="8" ry="4.5" fill="#FFF8E8" stroke="#8C4F1C" strokeWidth="0.8" />
            <ellipse cx="10" cy="-2" rx="8" ry="4.5" fill="#FFF8E8" stroke="#8C4F1C" strokeWidth="0.8" />
          </g>
          <g transform="translate(140,140) rotate(-6)">
            <polygon points="-26,-10 22,-12 24,12 -22,10" fill={`url(#${fg})`} stroke="#753E0C" strokeWidth="1" />
            <ellipse cx="0" cy="0" rx="8.5" ry="4.5" fill="#FDF2DC" stroke="#8C4F1C" strokeWidth="0.8" />
          </g>
        </svg>
      );

    case "hamper":
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id={bg} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#FDF8EE" />
              <stop offset="100%" stopColor="#EFE0C6" />
            </radialGradient>
            <linearGradient id={fg} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8A242D" />
              <stop offset="60%" stopColor="#6E1B22" />
              <stop offset="100%" stopColor="#481015" />
            </linearGradient>
            <linearGradient id={accent} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C9963D" />
              <stop offset="50%" stopColor="#F3D891" />
              <stop offset="100%" stopColor="#B07D23" />
            </linearGradient>
          </defs>
          <rect width="280" height="210" fill={`url(#${bg})`} />
          <ellipse cx="140" cy="166" rx="96" ry="18" fill="#231416" opacity="0.12" />
          <rect x="52" y="54" width="176" height="108" rx="12" fill={`url(#${fg})`} stroke="#D9A84E" strokeWidth="2.5" />
          <rect x="62" y="64" width="156" height="88" rx="8" fill="#3D0D11" stroke="#D9A84E" strokeWidth="1" strokeOpacity="0.6" />
          <rect x="68" y="70" width="68" height="36" rx="5" fill="#FDF6EA" stroke="#D9A84E" strokeWidth="1.2" />
          <ellipse cx="88" cy="88" rx="10" ry="5.5" fill="#9E5722" transform="rotate(-15 88 88)" />
          <ellipse cx="106" cy="85" rx="10" ry="5.5" fill="#B86D32" transform="rotate(15 106 85)" />
          <ellipse cx="120" cy="91" rx="9.5" ry="5" fill="#8C491A" transform="rotate(-10 120 91)" />
          <rect x="144" y="70" width="68" height="36" rx="5" fill="#FDF6EA" stroke="#D9A84E" strokeWidth="1.2" />
          <circle cx="164" cy="88" r="8" fill="#F2DFBA" stroke="#C8A26A" />
          <circle cx="180" cy="85" r="8.5" fill="#FFF8EA" stroke="#C8A26A" />
          <circle cx="196" cy="90" r="8" fill="#F2DFBA" stroke="#C8A26A" />
          <rect x="68" y="112" width="68" height="34" rx="5" fill="#FDF6EA" stroke="#D9A84E" strokeWidth="1.2" />
          <ellipse cx="88" cy="129" rx="9" ry="5.5" fill="#6B9840" />
          <ellipse cx="105" cy="126" rx="9" ry="5.5" fill="#85B355" />
          <ellipse cx="121" cy="131" rx="8.5" ry="5" fill="#5A8333" />
          <rect x="144" y="112" width="68" height="34" rx="5" fill="#FDF6EA" stroke="#D9A84E" strokeWidth="1.2" />
          <circle cx="164" cy="129" r="9" fill="#B57E4E" />
          <circle cx="182" cy="127" r="9" fill="#C99462" />
          <circle cx="198" cy="130" r="8.5" fill="#A56F42" />
          <circle cx="140" cy="109" r="14" fill={`url(#${accent})`} stroke="#6E1B22" strokeWidth="2" />
          <path d="M140 101 C137 105 136 108 136 111 C136 113.5 137.8 115 140 115 C142.2 115 144 113.5 144 111 C144 108 143 105 140 101Z" fill="#6E1B22" />
        </svg>
      );
  }
}
