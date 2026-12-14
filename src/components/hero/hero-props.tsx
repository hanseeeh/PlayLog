import type { CSSProperties, ReactNode } from "react";

const VOID = "#0a0e27";
const DAISY = "#5b36a6";
const DAISY_LIGHT = "#8b6bd9";
const CYAN = "#00f0ff";
const MIST = "#e9e8ff";

function Controller() {
  return (
    <svg viewBox="0 0 164 104" className="h-auto w-full">
      <path
        d="M32 22H132C152 22 160 42 160 62C160 88 148 100 134 100C121 100 115 88 107 80H57C49 88 43 100 30 100C16 100 4 88 4 62C4 42 12 22 32 22Z"
        fill={DAISY}
        stroke={MIST}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M60 22C62 12 70 6 82 6C94 6 102 12 104 22" fill="none" stroke={MIST} strokeWidth="5" />
      <rect x="28" y="52" width="32" height="11" rx="2" fill={MIST} />
      <rect x="38.5" y="41.5" width="11" height="32" rx="2" fill={MIST} />
      <circle cx="122" cy="46" r="7" fill={CYAN} />
      <circle cx="136" cy="59" r="7" fill={MIST} />
      <circle cx="108" cy="59" r="7" fill={MIST} />
      <circle cx="122" cy="72" r="7" fill={CYAN} />
      <circle cx="68" cy="72" r="9" fill={VOID} stroke={MIST} strokeWidth="4" />
      <circle cx="96" cy="72" r="9" fill={VOID} stroke={MIST} strokeWidth="4" />
    </svg>
  );
}

function GameCase() {
  return (
    <svg viewBox="0 0 104 144" className="h-auto w-full">
      <rect x="4" y="4" width="96" height="136" rx="6" fill={MIST} stroke={VOID} strokeWidth="5" />
      <rect x="4" y="4" width="16" height="136" rx="4" fill={DAISY} />
      <rect x="4" y="4" width="96" height="16" rx="4" fill={CYAN} />
      <rect x="30" y="30" width="60" height="70" rx="3" fill={DAISY_LIGHT} />
      <circle cx="74" cy="48" r="8" fill={CYAN} />
      <path d="M30 100L50 68L62 84L72 72L90 100Z" fill={DAISY} />
      <rect x="30" y="110" width="52" height="7" rx="2" fill={VOID} />
      <rect x="30" y="122" width="34" height="5" rx="2" fill={VOID} opacity="0.5" />
    </svg>
  );
}

function Cartridge() {
  return (
    <svg viewBox="0 0 112 124" className="h-auto w-full">
      <path d="M6 6H86L106 26V118H6Z" fill={DAISY} stroke={MIST} strokeWidth="5" strokeLinejoin="round" />
      <rect x="20" y="28" width="72" height="56" rx="4" fill={MIST} />
      <path d="M44 46H52V42H60V46H68V54H64V62H60V66H52V62H48V54H44Z" fill={CYAN} />
      <path d="M30 100H82M30 108H82" stroke={MIST} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Handheld() {
  return (
    <svg viewBox="0 0 92 144" className="h-auto w-full">
      <rect x="4" y="4" width="84" height="136" rx="12" fill={CYAN} stroke={VOID} strokeWidth="5" />
      <rect x="15" y="16" width="62" height="52" rx="4" fill={VOID} />
      <path d="M22 60L36 40L46 52L54 44L70 60Z" fill={DAISY_LIGHT} />
      <circle cx="60" cy="28" r="5" fill={MIST} />
      <rect x="16" y="90" width="26" height="9" rx="2" fill={VOID} />
      <rect x="24.5" y="81.5" width="9" height="26" rx="2" fill={VOID} />
      <circle cx="66" cy="88" r="6" fill={VOID} />
      <circle cx="56" cy="102" r="6" fill={VOID} />
      <path d="M34 124H58" stroke={VOID} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Prop({
  style,
  tilt,
  delay,
  children,
}: {
  style: CSSProperties;
  tilt: number;
  delay: number;
  children: ReactNode;
}) {
  return (
    <div aria-hidden="true" className="drop-in absolute" style={{ ...style, animationDelay: `${delay}ms` }}>
      <div
        style={{ transform: `rotate(${tilt}deg)` }}
        className="origin-bottom drop-shadow-[0_0.04em_0.06em_rgb(0_0_0/0.45)]"
      >
        {children}
      </div>
    </div>
  );
}

export function HeroProps() {
  return (
    <>
      <Prop style={{ left: "-0.34em", bottom: "-0.03em", width: "0.52em" }} tilt={-11} delay={150}>
        <GameCase />
      </Prop>
      <Prop style={{ left: "1.3em", top: "-0.6em", width: "0.9em" }} tilt={-7} delay={300}>
        <Controller />
      </Prop>
      <Prop style={{ right: "0.95em", top: "-0.66em", width: "0.4em" }} tilt={9} delay={450}>
        <Handheld />
      </Prop>
      <Prop style={{ right: "-0.36em", bottom: "-0.03em", width: "0.5em" }} tilt={10} delay={600}>
        <Cartridge />
      </Prop>
    </>
  );
}
