import type { CSSProperties } from "react";

export const GOOEY = {
  theme: "dark" as const,
  color: "#0033ff",
  activeTextColor: "#ffffff",
  colors: ["#977dff", "#0033ff", "#f2e6ee"],
  frame: false,
  style: {
    "--gn-ink": "#ffffff",
    "--gn-muted": "rgb(255 255 255 / 0.82)",
    "--gn-font": "var(--nav-font)",
    "--gn-x": "var(--nav-x)",
    "--gn-y": "var(--nav-y)",
    "--gn-gap": "var(--nav-gap)",
  } as CSSProperties,
};

export const NAV_PILL =
  "rounded-full border border-mist/10 bg-void/60 p-1.5 [--nav-font:13px] [--nav-gap:2px] [--nav-x:8px] [--nav-y:8px] md:[--nav-font:15px] md:[--nav-gap:6px] md:[--nav-x:20px] md:[--nav-y:10px] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)] backdrop-blur-xl";
