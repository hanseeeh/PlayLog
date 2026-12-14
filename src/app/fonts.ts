import { Archivo } from "next/font/google";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const fontVariables = archivo.variable;
