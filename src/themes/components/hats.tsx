export function WinterHat() {
  return (
    <>
      <defs>
        <linearGradient id="hat-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7cc1ff" />
          <stop offset="0.55" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#1e3a8a" />
        </linearGradient>
        <radialGradient id="hat-fur" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d6e8ff" />
        </radialGradient>
      </defs>
      <path
        d="M10 46 C12 28 22 10 40 6 C52 3 62 10 64 22 C58 17 50 17 46 23 C42 29 44 39 48 46 Z"
        fill="url(#hat-body)"
      />
      <path
        d="M20 40 C24 26 32 14 44 10"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="63" cy="24" r="7" fill="url(#hat-fur)" />
      <rect x="3" y="42" width="52" height="14" rx="7" fill="url(#hat-fur)" />
    </>
  );
}

export function WitchHat() {
  return (
    <>
      <defs>
        <linearGradient id="witch" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6b3fa0" />
          <stop offset="1" stopColor="#1b0b2e" />
        </linearGradient>
      </defs>
      <path
        d="M22 46 L34 14 C36 8 42 3 50 2 C46 6 44 10 45 16 L46 46 Z"
        fill="url(#witch)"
      />
      <ellipse cx="34" cy="48" rx="32" ry="8" fill="#241038" />
      <ellipse cx="34" cy="46.5" rx="31" ry="6" fill="#3a1b5c" />
      <path d="M24 38 L45 38 L45.6 44 L23 44 Z" fill="#ff8a2b" />
      <rect
        x="31"
        y="38.5"
        width="7"
        height="5"
        rx="1"
        fill="none"
        stroke="#ffd36b"
        strokeWidth="1.4"
      />
    </>
  );
}

export function PartyHat() {
  return (
    <>
      <defs>
        <linearGradient id="party" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffd36b" />
          <stop offset="1" stopColor="#ff9f1c" />
        </linearGradient>
        <clipPath id="party-cone">
          <path d="M14 52 L36 6 L58 52 Z" />
        </clipPath>
      </defs>
      <path d="M14 52 L36 6 L58 52 Z" fill="url(#party)" />
      <g clipPath="url(#party-cone)" fill="#ff5fa8">
        <rect
          x="0"
          y="16"
          width="80"
          height="6"
          transform="rotate(-18 36 30)"
        />
        <rect
          x="0"
          y="30"
          width="80"
          height="6"
          transform="rotate(-18 36 30)"
        />
        <rect
          x="0"
          y="44"
          width="80"
          height="6"
          transform="rotate(-18 36 30)"
        />
      </g>
      <g fill="#7fd6ff">
        <circle cx="30" cy="40" r="2" />
        <circle cx="42" cy="28" r="2" />
        <circle cx="46" cy="44" r="2" />
      </g>
      <circle cx="36" cy="6" r="6" fill="#fff" />
      <path
        d="M30 2 L36 6 L42 1 M36 6 L35 -2"
        stroke="#ffd36b"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="12"
        y="50"
        width="48"
        height="5"
        rx="2.5"
        fill="#fff"
        opacity="0.9"
      />
    </>
  );
}

export function SunHat() {
  return (
    <>
      <ellipse cx="36" cy="44" rx="35" ry="10" fill="#e8c27a" />
      <ellipse cx="36" cy="42" rx="33" ry="8" fill="#f3d699" />
      <path d="M18 42 C18 24 26 16 36 16 C46 16 54 24 54 42 Z" fill="#e9c47f" />
      <path d="M18 38 L54 38 L54 43 L18 43 Z" fill="#ff6b6b" />
      <path
        d="M50 40 C58 44 62 52 60 58"
        stroke="#ff6b6b"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <g stroke="#c99a4a" strokeWidth="0.8" opacity="0.6">
        <path d="M22 30 L50 30" />
        <path d="M20 35 L52 35" />
        <path d="M26 24 L46 24" />
      </g>
      <circle cx="26" cy="38" r="4" fill="#ffd1dc" />
      <circle cx="26" cy="38" r="1.6" fill="#ffd36b" />
    </>
  );
}

export function Beanie() {
  return (
    <>
      <defs>
        <linearGradient id="beanie" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2702b" />
          <stop offset="1" stopColor="#9c3f12" />
        </linearGradient>
      </defs>
      <path
        d="M10 44 C10 22 22 10 36 10 C50 10 62 22 62 44 Z"
        fill="url(#beanie)"
      />
      <g stroke="rgba(0,0,0,0.18)" strokeWidth="2">
        <path d="M22 16 L22 44" />
        <path d="M30 11 L30 44" />
        <path d="M38 10 L38 44" />
        <path d="M46 12 L46 44" />
        <path d="M54 18 L54 44" />
      </g>
      <rect x="6" y="40" width="60" height="14" rx="5" fill="#f2c94c" />
      <g stroke="rgba(0,0,0,0.15)" strokeWidth="2">
        <path d="M14 41 L14 53" />
        <path d="M22 41 L22 53" />
        <path d="M30 41 L30 53" />
        <path d="M38 41 L38 53" />
        <path d="M46 41 L46 53" />
        <path d="M54 41 L54 53" />
        <path d="M62 41 L62 53" />
      </g>
      <circle cx="36" cy="8" r="8" fill="#f7e2b0" />
      <path d="M50 22 C54 18 58 18 60 20 C58 24 54 25 50 22 Z" fill="#c0392b" />
    </>
  );
}
