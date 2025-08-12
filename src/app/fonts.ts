// src/app/fonts.ts
import { Inter, Roboto } from "next/font/google";
import localFont from "next/font/local";

export const interDisplay = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter-display",
});

export const roboto = Roboto({
  subsets: ["latin", "cyrillic"],
  weight: ["400"],
  display: "swap",
  variable: "--font-roboto",
});

export const signPainter = localFont({
  src: [{ path: "../assets/fonts/signpainter-housescript-webfont.woff2", weight: "400", style: "normal" }],
  display: "swap",
  variable: "--font-signpainter",
});
