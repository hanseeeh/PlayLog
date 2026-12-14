import { Electrolize, Geist, Geist_Mono, Geist_Pixel } from "next/font/google";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const geistPixel = Geist_Pixel({ variable: "--font-geist-pixel", subsets: ["latin"], adjustFontFallback: false });

const electrolize = Electrolize({ variable: "--font-electrolize", weight: "400", subsets: ["latin"] });

export const fontVariables = [geist, geistMono, geistPixel, electrolize].map((font) => font.variable).join(" ");
