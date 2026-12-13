import { useSeason } from "../store";
import { useMainPage } from "../utils";
import { SCENES } from "../data/scenes";

export function HeroScene() {
  const season = useSeason();
  const main = useMainPage();
  if (!season || !main) return null;
  return (
    <div className={`th-scene th-scene-${season}`} aria-hidden="true">
      {SCENES[season].map(([e, x, y, s, a, d], i) => (
        <span
          key={i}
          className={`th-si${a ? ` a-${a}` : ""}`}
          style={{
            right: `${x}%`,
            top: `${y}%`,
            fontSize: `${s}rem`,
            animationDelay: `${d ?? 0}s, ${0.2 + i * 0.08}s`,
          }}
        >
          {e === "OPERA" ? <OperaHouse /> : e}
        </span>
      ))}
    </div>
  );
}

function OperaHouse() {
  return (
    <svg className="th-opera" viewBox="0 0 120 64" aria-hidden="true">
      <defs>
        <linearGradient id="sail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffc2de" />
        </linearGradient>
      </defs>
      <rect x="2" y="50" width="116" height="7" rx="2" fill="#c9789f" />
      <rect
        x="0"
        y="56"
        width="120"
        height="8"
        rx="2"
        fill="#8f3f68"
        opacity="0.8"
      />
      <g fill="url(#sail)" stroke="#e7a3c4" strokeWidth="0.8">
        <path d="M8 50 C12 30 22 18 34 12 C30 26 30 40 34 50 Z" />
        <path d="M26 50 C32 28 44 12 58 6 C52 24 52 40 56 50 Z" />
        <path d="M50 50 C56 30 68 18 80 14 C75 28 76 40 80 50 Z" />
        <path d="M74 50 C80 34 90 26 100 23 C96 33 97 42 100 50 Z" />
        <path d="M94 50 C98 40 106 34 114 33 C110 40 111 45 113 50 Z" />
      </g>
      <g stroke="#f3c3da" strokeWidth="0.5" fill="none" opacity="0.8">
        <path d="M14 48 C18 34 24 24 32 17" />
        <path d="M34 48 C40 30 48 18 56 11" />
        <path d="M58 48 C62 34 70 24 78 19" />
        <path d="M80 48 C84 38 90 31 98 28" />
      </g>
    </svg>
  );
}
