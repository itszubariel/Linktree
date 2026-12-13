import { useEffect, useState } from "react";
import { TESTIMONIALS } from "./testimonials";

export function Quotes() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = TESTIMONIALS[i];

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(
      () => setI((n) => (n + 1) % TESTIMONIALS.length),
      7000,
    );
    return () => window.clearTimeout(id);
  }, [i, paused]);

  return (
    <div
      className={`pfq${paused ? " paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pfq-stage">
        <span className="pfq-count mono">
          {String(i + 1).padStart(2, "0")} /{" "}
          {String(TESTIMONIALS.length).padStart(2, "0")}
        </span>
        <blockquote className="pfq-quote" key={i}>
          {t.quote.split(" ").map((w, k) => (
            <span
              key={k}
              className="pfq-w"
              style={{ animationDelay: `${k * 0.018}s` }}
            >
              {w}{" "}
            </span>
          ))}
        </blockquote>
        <div className="pfq-arrows">
          <button
            aria-label="Previous"
            onClick={() =>
              setI((n) => (n - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
            }
          >
            <i className="fa-solid fa-arrow-left" />
          </button>
          <button
            aria-label="Next"
            onClick={() => setI((n) => (n + 1) % TESTIMONIALS.length)}
          >
            <i className="fa-solid fa-arrow-right" />
          </button>
        </div>
      </div>

      <ul className="pfq-people">
        {TESTIMONIALS.map((p, k) => (
          <li key={p.name}>
            <div
              role="button"
              tabIndex={0}
              aria-pressed={k === i}
              className={`pfq-person${k === i ? " on" : ""}`}
              onClick={() => setI(k)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setI(k);
                }
              }}
            >
              <Avatar src={p.img} name={p.name} />
              <span className="pfq-who">
                <span className="pfq-name">{p.name}</span>
                <span className="pfq-role">{p.role}</span>
              </span>
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pfq-link"
                  aria-label={`${p.name}'s profile`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </a>
              )}
              {k === i && <span className="pfq-bar" key={`${i}-bar`} />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Avatar({ src, name }: { src: string | null; name: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed)
    return (
      <span className="pf-cap-img pf-cap-initials" aria-hidden="true">
        {initials(name)}
      </span>
    );
  return (
    <img
      src={src}
      alt={name}
      className="pf-cap-img"
      onError={() => setFailed(true)}
    />
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
