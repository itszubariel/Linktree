import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useSeason } from "../store";
import { ThemeTip } from "./ThemeTip";
import { OffscreenPause } from "./OffscreenPause";
import { LoveNote } from "./LoveNote";
import type { Season } from "../types";
import { useMainPage } from "../utils";
import { ENGINES } from "../data/engines";
import { startEngine } from "../engine/startEngine";
import { ThemeFx } from "./ThemeFx";

function Particles({ season, scale }: { season: Season; scale: number }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(
    () =>
      cv.current ? startEngine(cv.current, ENGINES[season], scale) : undefined,
    [season, scale],
  );
  return <canvas ref={cv} className="wx-snow" />;
}

function Extras({ season }: { season: Season }) {
  switch (season) {
    case "halloween":
      return (
        <>
          <div className="wx-moon" />
          <div className="wx-fog">
            <i />
            <i />
          </div>
        </>
      );
    case "summer":
      return (
        <>
          <div className="wx-sun">
            <i />
          </div>
          <div className="wx-heat" />
        </>
      );
    case "space":
      return (
        <>
          <div className="wx-nebula" />
          <div className="wx-planet">
            <i />
          </div>
          <div className="wx-moonlet" />
        </>
      );
    case "spring":
      return <div className="wx-rays" />;
    case "rain":
      return (
        <>
          <div className="wx-clouds">
            <i />
            <i />
            <i />
          </div>
          <div className="wx-mist" />
        </>
      );
    case "valentine":
    case "feli":
    case "aera":
    case "autumn":
    case "lunar":
    case "nye":
      return <div className="wx-glow" />;
    default:
      return null;
  }
}

export function Seasons() {
  const season = useSeason();
  const main = useMainPage();
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const root = document.documentElement;
    for (const c of [...root.classList])
      if (c.startsWith("season-")) root.classList.remove(c);
    if (season) {
      root.classList.remove("fx-invert");
      root.classList.add(`season-${season}`, "season-on");
      if (main) root.classList.add("season-main");
    }
  }, [season, main]);

  if (!season || pathname.replace(/\/+$/, "") === "/mom") return null;
  return (
    <>
      <OffscreenPause />
      <ThemeTip season={season} />
      {(season === "feli" || season === "aera") && (
        <LoveNote key={season} who={season} />
      )}
      <ThemeFx season={season} main={main} />
      <div className="wx" aria-hidden="true">
        <div className="wx-back">
          <Extras season={season} />
        </div>
        <div className="wx-tint" />
        <div className="wx-lift" />
        <div className="wx-frost" />
        <Particles season={season} scale={main ? 1 : 0.4} />
        {season === "rain" && (
          <>
            <div className="wx-glass" />
            <div className="wx-flash" />
          </>
        )}
        {main && season !== "space" && (
          <div className="wx-lights">
            {Array.from({ length: 28 }, (_, i) => (
              <span
                key={i}
                style={{ animationDelay: `${(i * 0.37) % 2.4}s` }}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
