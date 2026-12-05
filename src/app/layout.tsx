import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Gourmet Store, Vizag (@thegourmetstorevizag) — Premium Dry Fruits, Exotic Chocolates & Gift Hampers",
  description:
    "Dry fruit and healthy snacks store in Suryabagh, Visakhapatnam (opposite Alkapuri Hotel). Shop Kashmiri Mamra Badam, Brazil Nuts, Goan W180 Kaju, Dubai Kunafa, Almond Brittle & custom corporate gift hampers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-espresso font-sans selection:bg-maroon selection:text-ivory overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
