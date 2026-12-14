"use client";

import { useState } from "react";
import AeroShards from "@/components/backgrounds/aero-shards";

export function HeroBackground() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className="h-full w-full bg-[radial-gradient(ellipse_55%_70%_at_85%_45%,rgb(91_54_166/0.55),transparent_70%),radial-gradient(ellipse_30%_40%_at_95%_90%,rgb(166_140_255/0.25),transparent_70%)]"
      />
    );
  }

  return (
    <AeroShards
      shardColor="#5b36a6"
      accentColor="#a68cff"
      backgroundColor="#0a0e27"
      placement="right"
      markers="plus"
      onError={(error) => {
        console.warn(`Aero Shards background disabled: ${error.message}`);
        setFailed(true);
      }}
    />
  );
}
