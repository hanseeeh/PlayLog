"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Particles = dynamic(() => import("@/components/backgrounds/particles"), { ssr: false });
const GlowCursor = dynamic(() => import("@/components/backgrounds/glow-cursor"), { ssr: false });

function whenIdle(callback: () => void) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(callback, { timeout: 1200 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(callback, 400);
  return () => clearTimeout(id);
}

export function HeroEffects() {
  const [particles, setParticles] = useState(false);
  const [glow, setGlow] = useState(false);

  useEffect(() => whenIdle(() => setParticles(true)), []);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;
    const start = () => setGlow(true);
    window.addEventListener("pointermove", start, { once: true, passive: true });
    return () => window.removeEventListener("pointermove", start);
  }, []);

  return (
    <>
      <div className="fade-in absolute inset-0 -z-10">
        {particles && (
          <Particles
            particleCount={220}
            particleSpread={12}
            speed={0.08}
            particleColors={["#e9e8ff", "#a68cff", "#5b36a6", "#00f0ff"]}
            particleBaseSize={190}
            alphaParticles
            glow={0.6}
            twinkle={0.4}
            hoverEffect="repel"
            pixelRatio={1}
          />
        )}
      </div>
      {glow && (
        <div className="pointer-events-none absolute inset-0 -z-10">
          <GlowCursor
            color="#00f0ff"
            secondaryColor="#00f0ff"
            intensity={1.4}
            trailWidth={2.5}
            linger={1.2}
            quality="medium"
            maxDevicePixelRatio={1}
          />
        </div>
      )}
    </>
  );
}
