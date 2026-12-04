import type { Metadata } from "next";
import {
  Noto_Sans_Devanagari,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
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
      className={`${playfair.variable} ${jakarta.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-espresso font-sans selection:bg-maroon selection:text-ivory overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
