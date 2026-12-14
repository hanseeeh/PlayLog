import { Anton, Bebas_Neue, DM_Serif_Display, Fraunces, Geist, Geist_Mono, Space_Mono, Syne } from "next/font/google";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });

const bebas = Bebas_Neue({ variable: "--font-bebas", weight: "400", subsets: ["latin"] });

const dmSerif = DM_Serif_Display({ variable: "--font-dm-serif", weight: "400", subsets: ["latin"] });

const spaceMono = Space_Mono({ variable: "--font-space-mono", weight: ["400", "700"], subsets: ["latin"] });

const syne = Syne({ variable: "--font-syne", weight: ["700", "800"], subsets: ["latin"] });

export const fontVariables = [geist, geistMono, fraunces, anton, bebas, dmSerif, spaceMono, syne]
  .map((font) => font.variable)
  .join(" ");
