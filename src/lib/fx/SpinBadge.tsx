export function SpinBadge({
  text,
  onClick,
  icon = "fa-arrow-down",
  label = "Scroll down",
}: {
  text: string;
  onClick?: () => void;
  icon?: string;
  label?: string;
}) {
  const chars = text.split("");
  return (
    <button className="fx-spin fx-magnet" onClick={onClick} aria-label={label}>
      <span className="fx-spin-ring" aria-hidden="true">
        {chars.map((c, i) => (
          <span
            key={i}
            style={{ transform: `rotate(${(360 / chars.length) * i}deg)` }}
          >
            {c}
          </span>
        ))}
      </span>
      <i className={`fa-solid ${icon}`} />
    </button>
  );
}
