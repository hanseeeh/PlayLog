import { Archivo, Geist_Mono } from "next/font/google";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const fontVariables = [archivo, geistMono].map((font) => font.variable).join(" ");
