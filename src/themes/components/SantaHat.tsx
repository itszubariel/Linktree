import type { ReactElement } from "react";
import { useSeason } from "../store";
import type { Season } from "../types";
import { EMOJI_HATS } from "../data/decor";
import { Beanie, PartyHat, SunHat, WinterHat, WitchHat } from "./hats";

const SVG_HATS: Partial<Record<Season, () => ReactElement>> = {
  summer: SunHat,
  autumn: Beanie,
  halloween: WitchHat,
  winter: WinterHat,
  nye: PartyHat,
};

export function SantaHat({ className = "" }: { className?: string }) {
  const season = useSeason();
  if (!season) return null;
  const Svg = SVG_HATS[season];
  if (Svg)
    return (
      <svg
        className={`santa-hat hat-${season} ${className}`}
        viewBox="0 0 72 60"
        aria-hidden="true"
      >
        <Svg />
      </svg>
    );
  const e = EMOJI_HATS[season];
  if (!e) return null;
  return (
    <span
      className={`santa-hat hat-emoji hat-${season} ${className}`}
      aria-hidden="true"
    >
      {e}
    </span>
  );
}
