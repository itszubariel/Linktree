export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Head({
  n,
  kicker,
  title,
  aside,
}: {
  n: string;
  kicker: string;
  title: string;
  aside?: string;
}) {
  return (
    <div className="section-head pfx-head">
      <div>
        <p className="kicker">
          <span className="pfx-n">{n}</span> // {kicker}
        </p>
        <h2>{title}</h2>
      </div>
      {aside && <span className="count">{aside}</span>}
    </div>
  );
}
