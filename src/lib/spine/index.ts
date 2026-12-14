import type { Palette, Platform } from "@/lib/types";
import { contrast, mix, readableInk } from "./color";

export const SHELF_HEIGHT = 280;

export const SPINE_FONTS = {
  anton: { family: "var(--font-anton)", weight: 400, uppercase: true, factor: 0.5, tracking: "0.01em" },
  bebas: { family: "var(--font-bebas)", weight: 400, uppercase: true, factor: 0.42, tracking: "0.05em" },
  serif: { family: "var(--font-dm-serif)", weight: 400, uppercase: false, factor: 0.5, tracking: "0em" },
  mono: { family: "var(--font-space-mono)", weight: 700, uppercase: true, factor: 0.66, tracking: "0.02em" },
  syne: { family: "var(--font-syne)", weight: 800, uppercase: false, factor: 0.62, tracking: "-0.01em" },
  fraunces: { family: "var(--font-fraunces)", weight: 600, uppercase: false, factor: 0.52, tracking: "-0.01em" },
} as const;

export type SpineFontKey = keyof typeof SPINE_FONTS;

const FONT_KEYS = Object.keys(SPINE_FONTS) as SpineFontKey[];

export const SPINE_LAYOUTS = ["plain", "band", "split", "label", "stripes"] as const;

export type SpineLayout = (typeof SPINE_LAYOUTS)[number];

export type SpineInput = {
  slug: string;
  title: string;
  palette: Palette;
  rating: number | null;
  hours: number | null;
};

export type SpineStyle = {
  font: SpineFontKey;
  layout: SpineLayout;
  base: string;
  ink: string;
  shade: string;
  shadeInk: string;
  accent: string;
  accentInk: string;
  label: string;
  labelInk: string;
  width: number;
  heightRatio: number;
  titleSize: number;
};

const PLATFORM_CODES: Record<Platform, string> = {
  PC: "PC",
  PS5: "PS5",
  PS4: "PS4",
  Switch: "NSW",
  Xbox: "XBX",
};

const PLATFORM_CAPS: Record<Platform, { background: string; ink: string; label: string }> = {
  PC: { background: "#1b2838", ink: "#c7d5e0", label: "PC" },
  PS5: { background: "#f4f4f4", ink: "#0b0b0b", label: "PS5" },
  PS4: { background: "#003791", ink: "#ffffff", label: "PS4" },
  Switch: { background: "#e60012", ink: "#ffffff", label: "NSW" },
  Xbox: { background: "#107c10", ink: "#ffffff", label: "XBOX" },
};

export function platformCap(platform: Platform | null) {
  return platform ? PLATFORM_CAPS[platform] : { background: "#1f1d1b", ink: "#8a857d", label: "—" };
}

export function platformCode(platform: Platform | null) {
  return platform ? PLATFORM_CODES[platform] : "—";
}

function hash(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function spineWidth(hours: number | null) {
  if (hours === null) return 30;
  return Math.round(clamp(26 + Math.log2(hours + 1) * 6, 30, 72));
}

export function spineHeightRatio(rating: number | null, seed: number) {
  if (rating === null) return 0.74 + (seed % 7) / 100;
  return 0.55 + (rating / 5) * 0.45;
}

export function buildSpine(input: SpineInput, shelfHeight = SHELF_HEIGHT): SpineStyle {
  const seed = hash(input.slug);
  const font = FONT_KEYS[seed % FONT_KEYS.length];
  const layout = SPINE_LAYOUTS[(seed >>> 4) % SPINE_LAYOUTS.length];
  const base = input.palette.base;
  const ink = readableInk(base);
  const shade = mix(base, "#000000", 0.32);
  const accent = contrast(input.palette.accent, base) < 1.5 ? mix(base, ink, 0.45) : input.palette.accent;
  const width = spineWidth(input.hours);
  const heightRatio = spineHeightRatio(input.rating, seed);
  const height = shelfHeight * heightRatio;
  const reserved =
    layout === "band" ? height * 0.22 + 34 : layout === "split" ? height * 0.24 + 34 : layout === "label" ? 84 : 68;
  const titleSize = clamp(
    Math.min(width * 0.56, (height - reserved) / (input.title.length * SPINE_FONTS[font].factor)),
    9,
    30,
  );

  return {
    font,
    layout,
    base,
    ink,
    shade,
    shadeInk: readableInk(shade),
    accent,
    accentInk: readableInk(accent),
    label: "#f3eee4",
    labelInk: "#1b1a18",
    width,
    heightRatio,
    titleSize,
  };
}
