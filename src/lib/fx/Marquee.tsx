import { themeDef, useSeason } from "../../themes";

export function Marquee({
  items,
  reverse = false,
  className = "",
  icons,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
  icons?: Record<string, string>;
}) {
  const def = themeDef(useSeason());
  const love = def?.marquee;
  const list = love
    ? items.flatMap((t, i) => [t, love[i % love.length]])
    : items;
  const row = (hidden: boolean) => (
    <div className="fx-marquee-row" aria-hidden={hidden || undefined}>
      {list.map((t, i) => (
        <span key={i} className="fx-marquee-item">
          {icons?.[t] && <i className={`${icons[t]} fx-marquee-icon`} />}
          {t}
          <i className="fx-marquee-star">{star}</i>
        </span>
      ))}
    </div>
  );
  const star = def?.star ?? "✦";
  return (
    <div
      className={`fx-marquee ${reverse ? "rev" : ""} ${className}`}
      aria-label={items.join(", ")}
    >
      <div className="fx-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
