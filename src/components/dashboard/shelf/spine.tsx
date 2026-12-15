import { MAX_RATING, type PlayLog, type Status } from "@/lib/games";

export const SPINE_COLORS: Record<Status, string> = {
  Playing: "gradient-3 text-mist",
  Completed: "bg-lilac text-void",
  Backlog: "bg-cobalt text-mist",
  Dropped: "bg-indigo text-lilac",
  Wishlist: "bg-mist text-indigo",
};

export function Spine({ title, status, log }: { title: string; status: Status; log?: PlayLog }) {
  const height = log?.rating ? 52 + (log.rating / MAX_RATING) * 48 : 46;
  const width = Math.min(84, 34 + Math.log2((log?.hours ?? 0) + 1) * 6);
  return (
    <span
      style={{ height: `${height}%`, width }}
      className={`flex shrink-0 items-center justify-center rounded-t-[4px] py-3 transition-[height,width] duration-300 ${SPINE_COLORS[status]}`}
    >
      <span className="wordmark max-h-full min-h-0 rotate-180 truncate text-[14px] uppercase leading-none tracking-[-0.02em] [writing-mode:vertical-rl] md:text-[16px]">
        {title}
      </span>
    </span>
  );
}
