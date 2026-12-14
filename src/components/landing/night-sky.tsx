function seeded(seed: number) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const STAR_COLORS = ["#f2f1ff", "#f2f1ff", "#f2f1ff", "#f2f1ff", "#c9bdf5", "#a68cff", "#00f0ff", "#7ff7ff"];

const random = seeded(20261214);

const STARS = Array.from({ length: 220 }, (_, i) => ({
  id: i,
  x: Math.round(random() * 14400) / 10,
  y: Math.round(random() * 9000) / 10,
  r: Math.round((0.7 + random() * 1.8) * 10) / 10,
  color: STAR_COLORS[Math.floor(random() * STAR_COLORS.length)],
  twinkle: random() > 0.7,
  delay: Math.round(random() * 30) / 10,
}));

const SPARKLES = [
  { x: 300, y: 70, s: 18 },
  { x: 1180, y: 610, s: 26 },
  { x: 90, y: 800, s: 16 },
  { x: 760, y: 240, s: 12 },
  { x: 1340, y: 300, s: 14 },
];

function sparklePath(x: number, y: number, s: number) {
  const w = s * 0.18;
  return `M${x} ${y - s} Q${x + w} ${y - w} ${x + s} ${y} Q${x + w} ${y + w} ${x} ${y + s} Q${x - w} ${y + w} ${x - s} ${y} Q${x - w} ${y - w} ${x} ${y - s}Z`;
}

export function NightSky() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="glow-daisy" cx="0.12" cy="0.95" r="0.6">
          <stop offset="0" stopColor="#5b36a6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#5b36a6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow-cyan" cx="0.92" cy="1" r="0.45">
          <stop offset="0" stopColor="#00f0ff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#00f0ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moon-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.55" stopColor="#8b6bd9" stopOpacity="0.35" />
          <stop offset="1" stopColor="#8b6bd9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="900" fill="#0a0e27" />
      <rect width="1440" height="900" fill="url(#glow-daisy)" />
      <rect width="1440" height="900" fill="url(#glow-cyan)" />
      <path
        d="M-40 120 C 180 60, 420 210, 640 150 S 980 40, 1120 140 S 1400 260, 1500 200 L 1500 330 C 1300 380, 1120 300, 900 360 S 520 300, 300 380 S 40 330, -40 380 Z"
        fill="#141a45"
        fillOpacity="0.9"
      />
      <path
        d="M-40 470 C 160 420, 330 520, 560 470 S 860 360, 1040 430 S 1330 540, 1500 480 L 1500 640 C 1280 700, 1060 600, 820 660 S 420 610, 220 680 S 10 660, -40 700 Z"
        fill="#1a1550"
        fillOpacity="0.85"
      />
      <path
        d="M560 700 C 720 640, 900 720, 1080 690 S 1380 610, 1500 650 L 1500 900 L 420 900 C 460 820, 500 740, 560 700 Z"
        fill="#21185a"
        fillOpacity="0.8"
      />
      <path d="M760 560 C 860 520, 960 560, 1040 540 C 990 600, 880 610, 760 560 Z" fill="#070a1d" />
      <path d="M240 260 C 330 240, 410 270, 500 250 C 440 300, 330 300, 240 260 Z" fill="#070a1d" />

      {STARS.map((star) => (
        <circle
          key={star.id}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill={star.color}
          className={star.twinkle ? "twinkle" : undefined}
          style={star.twinkle ? { animationDelay: `${star.delay}s` } : undefined}
        />
      ))}

      {SPARKLES.map((sparkle, i) => (
        <path
          key={i}
          d={sparklePath(sparkle.x, sparkle.y, sparkle.s)}
          fill="#e6fdff"
          className="twinkle"
          style={{ animationDelay: `${i * 0.7}s`, animationDuration: "4.5s" }}
        />
      ))}

      <circle cx="1200" cy="120" r="96" fill="url(#moon-halo)" />
      <circle cx="1200" cy="120" r="46" fill="#ddd6ff" />
      <circle cx="1184" cy="102" r="9" fill="#b3a6e8" />
      <circle cx="1218" cy="128" r="12" fill="#b3a6e8" />
      <circle cx="1190" cy="140" r="5" fill="#b3a6e8" />
      <circle cx="1222" cy="100" r="4" fill="#b3a6e8" />
    </svg>
  );
}
