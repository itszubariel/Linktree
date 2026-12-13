import { useSeason } from "../store";
import { useMainPage } from "../utils";
import { HANG } from "../data/decor";

export function Baubles() {
  const season = useSeason();
  const main = useMainPage();
  if (!season || !main) return null;
  const items = HANG[season];
  return (
    <div className={`wx-baubles wx-baubles-${season}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={`wx-bauble b${i}${items ? " emoji" : ""}`}>
          <i>{items?.[i]}</i>
        </span>
      ))}
    </div>
  );
}
