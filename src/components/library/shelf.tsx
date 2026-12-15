import type { ReactNode } from "react";

export const COVER_BOX =
  "relative block aspect-[2/3] overflow-hidden rounded-[6px] shadow-[0_14px_24px_-10px_rgb(0_0_0/0.8)] transition-transform duration-300 motion-safe:group-hover:-translate-y-2.5";

export const ONE_ROW = ["", "", "hidden sm:flex", "hidden lg:flex", "hidden xl:flex", "hidden xl:flex"];

export function Plank({ className = "", tapered = false }: { className?: string; tapered?: boolean }) {
  return (
    <div aria-hidden="true" className={className}>
      <div className={`h-2.5 bg-indigo ${tapered ? "[clip-path:polygon(1.2%_0,98.8%_0,100%_100%,0_100%)]" : ""}`} />
      <div
        className={`h-4 bg-gradient-to-b from-lilac to-cobalt shadow-[0_22px_30px_-10px_rgb(0_0_0/0.8)] ${tapered ? "rounded-b-[4px]" : ""}`}
      />
    </div>
  );
}

export function ShelfRows({ children }: { children: ReactNode }) {
  return (
    <ul className="mt-7 grid grid-cols-2 gap-y-14 overflow-x-clip rounded-[4px] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {children}
    </ul>
  );
}

export function ShelfItem({
  cover,
  children,
  className = "",
  hidden,
}: {
  cover: ReactNode;
  children: ReactNode;
  className?: string;
  hidden?: boolean;
}) {
  return (
    <li aria-hidden={hidden} className={`group/item flex min-w-0 flex-col ${className}`}>
      <div className="group px-[9%]">{cover}</div>
      <Plank className="group-last/item:w-[600%]" />
      <div className="flex flex-1 flex-col px-[9%] pt-5">{children}</div>
    </li>
  );
}
