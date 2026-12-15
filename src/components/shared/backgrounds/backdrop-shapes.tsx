type Shape = {
  className: string;
  rotate?: number;
  drift?: "a" | "b";
};

const SHAPES: Shape[] = [
  { className: "top-[3%] -right-40 h-[460px] w-[460px] rounded-full border-2 border-lilac/20", drift: "a" },
  { className: "top-[5%] right-[6%] h-[300px] w-[300px] rounded-full border border-cobalt/30", drift: "b" },
  { className: "top-[16%] -left-10 h-[320px] w-[86px] rounded-[10px] gradient-3 opacity-25", rotate: -12, drift: "a" },
  { className: "top-[17%] left-[52px] h-[240px] w-[54px] rounded-[8px] bg-indigo opacity-60", rotate: -6, drift: "b" },
  {
    className: "top-[30%] left-[44%] hidden h-[150px] w-[150px] rounded-full gradient-3 opacity-20 md:block",
    drift: "b",
  },
  { className: "top-[38%] -right-16 h-[380px] w-[100px] rounded-[12px] gradient-3 opacity-25", rotate: 14, drift: "a" },
  {
    className: "top-[39%] right-[70px] hidden h-[280px] w-[60px] rounded-[8px] bg-cobalt/25 md:block",
    rotate: 9,
    drift: "b",
  },
  { className: "top-[50%] -left-48 h-[560px] w-[560px] rounded-full border-2 border-lilac/15", drift: "b" },
  {
    className: "top-[56%] left-[8%] hidden h-[44px] w-[44px] rounded-[6px] bg-lilac/40 md:block",
    rotate: 45,
    drift: "a",
  },
  { className: "top-[66%] right-[12%] hidden h-[180px] w-[180px] rounded-full bg-indigo/70 md:block", drift: "a" },
  {
    className: "top-[67%] right-[9%] hidden h-[240px] w-[240px] rounded-full border border-lilac/25 md:block",
    drift: "b",
  },
  { className: "top-[78%] -left-12 h-[300px] w-[80px] rounded-[10px] gradient-3 opacity-20", rotate: -16, drift: "b" },
  {
    className: "top-[84%] right-[30%] hidden h-[32px] w-[32px] rounded-[5px] bg-cobalt/60 md:block",
    rotate: 45,
    drift: "a",
  },
];

export function BackdropShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {SHAPES.map((shape, index) => (
        <div
          key={index}
          className={`absolute ${shape.className} drift-${shape.drift ?? "a"}`}
          style={shape.rotate ? { rotate: `${shape.rotate}deg` } : undefined}
        />
      ))}
    </div>
  );
}
