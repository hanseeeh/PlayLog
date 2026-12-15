import type { Metadata } from "next";
import { StatsView } from "@/components/dashboard/stats/stats-view";

export const metadata: Metadata = { title: "Stats" };

export default function StatsPage() {
  return (
    <>
      <h1 className="wordmark text-[clamp(2.2rem,5.8vw,5rem)] uppercase leading-[0.9] tracking-[-0.04em]">Stats</h1>
      <StatsView />
    </>
  );
}
