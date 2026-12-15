import { COVER_BOX, ShelfItem } from "@/components/shared/library/shelf";

const SPINES = ["h-3 bg-lilac", "h-5 bg-cobalt", "h-4 bg-mist", "h-5 bg-lilac"];

export function SpineLoader() {
  return (
    <span aria-hidden="true" className="inline-flex h-6 items-end gap-[3px]">
      {SPINES.map((spine, index) => (
        <span
          key={index}
          className={`spine-bounce w-[5px] rounded-[2px] ${spine}`}
          style={{ animationDelay: `${index * 120}ms` }}
        />
      ))}
    </span>
  );
}

export function ShelfSkeletons({ count }: { count: number }) {
  return Array.from({ length: count }, (_, index) => (
    <ShelfItem key={index} hidden cover={<div className={`${COVER_BOX} skeleton`} />}>
      <div className="skeleton h-4 w-4/5 rounded-full" />
      <div className="skeleton mt-3 h-3 w-1/2 rounded-full" />
      <div className="skeleton mt-6 h-11 rounded-full" />
    </ShelfItem>
  ));
}
