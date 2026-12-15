'use client';

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Particles = dynamic(() => import("@/components/shared/backgrounds/particles"), { ssr: false });
const GlowCursor = dynamic(() => import("@/components/shared/backgrounds/glow-cursor"), { ssr: false });

function whenIdle(callback: () => void) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(callback, { timeout: 1200 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(callback, 400);
  return () => clearTimeout(id);
}

export function HeroParticles() {
  const [ready, setReady] = useState(false);

  useEffect(() => whenIdle(() => setReady(true)), []);

  return (
    <div className="fade-in absolute inset-0 -z-10">
      {ready && (
        <Particles
          particleCount={220}
          particleSpread={12}
          speed={0.08}
          particleColors={["#f2e6ee", "#977dff", "#0033ff", "#977dff"]}
          particleBaseSize={190}
          alphaParticles
          glow={0.6}
          twinkle={0.4}
          hoverEffect="repel"
          pixelRatio={1}
        />
      )}
    </div>
  );
}

export function PageGlow() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;
    const start = () => setReady(true);
    window.addEventListener("pointermove", start, { once: true, passive: true });
    return () => window.removeEventListener("pointermove", start);
  }, []);

  if (!ready) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <GlowCursor
        color="#977dff"
        secondaryColor="#0033ff"
        intensity={1.4}
        trailWidth={2.5}
        linger={1.2}
        quality="medium"
        maxDevicePixelRatio={1}
      />
    </div>
  );
}
