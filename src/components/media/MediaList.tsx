import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BigHero } from "../shared/BigHero";
import { Marquee } from "../../lib/fx";
import type { Entry, MediaConfig } from "./types";

const FALLBACK_IMG = "https://placehold.co/200x300/111/444?text=No+Image";

const STEP = 36;

const img = (e: Entry) => e.image_url || FALLBACK_IMG;

const onImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.src = FALLBACK_IMG;
};

export function MediaList({ cfg }: { cfg: MediaConfig }) {
  const [data, setData] = useState<Entry[]>([]);
  const [updated, setUpdated] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [genre, setGenre] = useState("all");
  const [sort, setSort] = useState("def");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [shown, setShown] = useState(STEP);
  const [sel, setSel] = useState<number | null>(null);

  useEffect(() => {
    fetch(`/${cfg.file}`)
      .then((r) => r.json())
      .then((cache) => {
        setUpdated(cache.last_updated || "");
        setData(
          (cache[cfg.key] as Record<string, unknown>[]).map((a) => {
            const st = a.status as string;
            return {
              title: a.title as string,
              japanese_title: (a.japanese_title as string) || "",
              status: cfg.statusAlias?.[st] ?? st,
              genres: (a.genres as string[]) || [],
              rating: a.rating as number | undefined,
              count: a[cfg.countField] as number | undefined,
              image_url: a.image_url as string,
              synopsis: (a.synopsis as string) || "",
              mal_score: a.mal_score as number | undefined,
              type: (a.type as string) || "",
              year: a.year as number | undefined,
            };
          }),
        );
      })
      .catch((err) => console.error(`Failed to load ${cfg.file}:`, err))
      .finally(() => setLoaded(true));
  }, [cfg]);

  const stats = useMemo(() => {
    const rated = data.filter((a) => a.rating);
    const avg = rated.length
      ? (rated.reduce((s, r) => s + (r.rating || 0), 0) / rated.length).toFixed(
          1,
        )
      : "0";
    const byStatus: Record<string, number> = {};
    for (const a of data) byStatus[a.status] = (byStatus[a.status] || 0) + 1;
    const byGenre: Record<string, number> = {};
    for (const a of data)
      for (const g of a.genres) byGenre[g] = (byGenre[g] || 0) + 1;
    const genres = Object.entries(byGenre).sort((a, b) => b[1] - a[1]);
    const units = data.reduce((s, a) => s + (a.count || 0), 0);
    return { total: data.length, avg, byStatus, genres, units };
  }, [data]);

  const top = useMemo(
    () =>
      [...data]
        .filter((a) => a.rating)
        .sort(
          (a, b) =>
            (b.rating || 0) - (a.rating || 0) ||
            (b.mal_score || 0) - (a.mal_score || 0),
        )
        .slice(0, 10),
    [data],
  );

  const filtered = useMemo(() => {
    let list = [...data];
    if (status !== "all") list = list.filter((a) => a.status === status);
    if (genre !== "all") list = list.filter((a) => a.genres.includes(genre));
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.japanese_title.toLowerCase().includes(q),
      );
    }
    if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "za") list.sort((a, b) => b.title.localeCompare(a.title));
    if (sort === "top") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    if (sort === "low") list.sort((a, b) => (a.rating || 0) - (b.rating || 0));
    if (sort === "count") list.sort((a, b) => (b.count || 0) - (a.count || 0));
    if (sort === "new") list.sort((a, b) => (b.year || 0) - (a.year || 0));
    return list;
  }, [data, query, status, genre, sort]);

  useEffect(() => setShown(STEP), [query, status, genre, sort]);

  const items = filtered.slice(0, shown);
  const current = sel === null ? null : (filtered[sel] ?? null);

  const open = useCallback(
    (a: Entry) => {
      const i = filtered.indexOf(a);
      if (i >= 0) setSel(i);
      else {
        setQuery("");
        setStatus("all");
        setGenre("all");
        setSort("def");
        setSel(data.indexOf(a));
      }
    },
    [filtered, data],
  );

  useEffect(() => {
    if (sel === null) return;
    document.body.style.overflow = "hidden";
    document.querySelector(".fx-preview")?.classList.remove("on");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSel(null);
      if (e.key === "ArrowRight")
        setSel((s) => (s === null ? s : (s + 1) % filtered.length));
      if (e.key === "ArrowLeft")
        setSel((s) =>
          s === null ? s : (s - 1 + filtered.length) % filtered.length,
        );
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [sel, filtered.length]);

  const statuses = ["all", ...Object.keys(cfg.statusLabels)].filter(
    (s) => s === "all" || stats.byStatus[s],
  );
  const label = (s: string) => cfg.statusLabels[s] || s;
  const maxGenre = stats.genres[0]?.[1] || 1;
  const Kind = cfg.kind === "anime" ? "Anime" : "Manga";

  return (
    <main className="ml">
      <BigHero
        kicker={`// personal collection · since 2015`}
        lines={[`My ${Kind}`, <span className="pfx-dim">List.</span>]}
        stats={
          loaded
            ? [
                { value: stats.total, label: "titles" },
                { value: stats.byStatus.completed || 0, label: "completed" },
                { value: stats.avg, label: "avg score" },
              ]
            : undefined
        }
        sub={
          <>
            Every {cfg.kind} {cfg.verb}, dropped, or queued, tracked since 2015.
            That's{" "}
            <b className="ml-hl">
              {stats.units.toLocaleString()} {cfg.unitLong.toLowerCase()}
            </b>{" "}
            and counting.
          </>
        }
      >
        <Link className="btn btn-ghost ml-other" to={cfg.other.to}>
          {cfg.other.label} <i className="fa-solid fa-arrow-right" />
        </Link>
      </BigHero>

      {top.length > 0 && (
        <div className="fx-cross ml-cross">
          <Marquee items={top.map((t) => t.title)} className="fx-cross-a" />
        </div>
      )}

      {top.length > 0 && (
        <section className="ml-sec">
          <div className="ml-head section-head">
            <span className="mono ml-kick">// 01 · top shelf</span>
            <h2 className="ml-h2">
              The ten I'd <span className="pfx-dim">defend.</span>
            </h2>
          </div>
          <div className="ml-shelf">
            {top.map((a, i) => (
              <button
                key={a.title}
                className="ml-shelf-item"
                onClick={() => open(a)}
                data-cursor="big"
              >
                <span className="ml-rank" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="ml-shelf-img" data-tilt>
                  <img
                    src={img(a)}
                    alt={a.title}
                    loading="lazy"
                    onError={onImgError}
                  />
                  <span className="ml-shelf-score">{a.rating}</span>
                </span>
                <span className="ml-shelf-title">{a.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {loaded && data.length > 0 && (
        <section className="ml-sec ml-taste">
          <div className="ml-head section-head">
            <span className="mono ml-kick">// 02 · taste profile</span>
            <h2 className="ml-h2">
              By the <span className="pfx-dim">numbers.</span>
            </h2>
          </div>

          <div className="ml-taste-grid">
            <div className="ml-genres fx-reveal">
              {stats.genres.slice(0, 9).map(([g, n], i) => (
                <button
                  key={g}
                  className={`ml-gbar${genre === g ? " on" : ""}`}
                  style={
                    {
                      "--w": `${(n / maxGenre) * 100}%`,
                      "--d": `${i * 0.06}s`,
                    } as React.CSSProperties
                  }
                  onClick={() => {
                    setGenre(genre === g ? "all" : g);
                    document
                      .getElementById("ml-browse")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  title={`Show only ${g}`}
                >
                  <span className="ml-gbar-name">{g}</span>
                  <span className="ml-gbar-n mono">{n}</span>
                </button>
              ))}
            </div>

            <div className="ml-side fx-reveal">
              <div className="ml-split" aria-label="Status breakdown">
                {Object.keys(cfg.statusLabels)
                  .filter((s) => stats.byStatus[s])
                  .map((s) => (
                    <span
                      key={s}
                      className={`ml-split-seg s-${s}`}
                      style={{ flexGrow: stats.byStatus[s] }}
                      title={`${label(s)}: ${stats.byStatus[s]}`}
                    />
                  ))}
              </div>
              <div className="ml-split-key mono">
                {Object.keys(cfg.statusLabels)
                  .filter((s) => stats.byStatus[s])
                  .map((s) => (
                    <span key={s}>
                      <i className={`s-${s}`} /> {label(s).toLowerCase()}{" "}
                      <b>{stats.byStatus[s]}</b>
                    </span>
                  ))}
              </div>

              <dl className="ml-facts">
                {cfg.taste.map(([k, v]) => (
                  <div key={k}>
                    <dt className="mono">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
                {updated && (
                  <div>
                    <dt className="mono">last updated</dt>
                    <dd>
                      {new Date(updated).toLocaleDateString("en-AU", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </section>
      )}

      <section className="ml-sec" id="ml-browse">
        <div className="ml-head section-head">
          <span className="mono ml-kick">// 03 · the whole list</span>
          <h2 className="ml-h2">
            Dig <span className="pfx-dim">in.</span>
          </h2>
        </div>

        <div className="ml-bar">
          <div className="ml-bar-in">
            <label className="ml-search">
              <i className="fa-solid fa-magnifying-glass" />
              <input
                type="text"
                placeholder="search titles…"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear search">
                  ✕
                </button>
              )}
            </label>
            <div className="ml-pills">
              {statuses.map((s) => (
                <button
                  key={s}
                  className={status === s ? "on" : ""}
                  onClick={() => setStatus(s)}
                >
                  {s === "all" ? "All" : label(s)}
                  <span className="mono">
                    {s === "all" ? stats.total : stats.byStatus[s]}
                  </span>
                </button>
              ))}
            </div>
            <div className="ml-tools">
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                aria-label="Genre"
              >
                <option value="all">all genres</option>
                {stats.genres.map(([g]) => (
                  <option key={g} value={g}>
                    {g.toLowerCase()}
                  </option>
                ))}
              </select>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort"
              >
                <option value="def">default order</option>
                <option value="top">top rated</option>
                <option value="low">lowest rated</option>
                <option value="az">a → z</option>
                <option value="za">z → a</option>
                <option value="count">most {cfg.unitLong.toLowerCase()}</option>
                <option value="new">newest</option>
              </select>
              <div className="ml-view" role="group" aria-label="View">
                <button
                  className={view === "grid" ? "on" : ""}
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                >
                  <i className="fa-solid fa-grip" />
                </button>
                <button
                  className={view === "list" ? "on" : ""}
                  onClick={() => setView("list")}
                  aria-label="List view"
                >
                  <i className="fa-solid fa-list" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="ml-count mono">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          {genre !== "all" && (
            <button onClick={() => setGenre("all")}>
              {genre.toLowerCase()} ✕
            </button>
          )}
        </p>

        {!loaded ? (
          <div className="ml-empty mono">loading {cfg.kind} list…</div>
        ) : !items.length ? (
          <div className="ml-empty">
            <span className="ml-empty-big">nothing.</span>
            <span className="mono">
              no {cfg.kind} matched. try other filters.
            </span>
          </div>
        ) : view === "grid" ? (
          <div className="ml-grid" key={`${status}${genre}${sort}${query}`}>
            {items.map((a, i) => (
              <button
                key={a.title}
                className="ml-card"
                style={{ "--i": i % STEP } as React.CSSProperties}
                onClick={() => setSel(i)}
              >
                <span className="ml-card-img">
                  <img
                    src={img(a)}
                    alt={a.title}
                    loading="lazy"
                    decoding="async"
                    onError={onImgError}
                  />
                  {a.rating ? (
                    <span className="ml-card-score">{a.rating}</span>
                  ) : null}
                  <span className={`ml-card-status s-${a.status}`}>
                    {label(a.status)}
                  </span>
                  <span className="ml-card-over">
                    <span className="mono">
                      {a.count ? `${a.count} ${cfg.unit}` : "ongoing"}
                      {a.year ? ` · ${a.year}` : ""}
                    </span>
                    <span className="ml-card-genres">
                      {a.genres.slice(0, 3).join(" / ")}
                    </span>
                  </span>
                </span>
                <span className="ml-card-title">{a.title}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="ml-list" key={`${status}${genre}${sort}${query}`}>
            {items.map((a, i) => (
              <button
                key={a.title}
                className="ml-row"
                style={{ "--i": i % STEP } as React.CSSProperties}
                data-preview={img(a)}
                onClick={() => setSel(i)}
              >
                <span className="ml-row-n mono">
                  {String(i + 1).padStart(3, "0")}
                </span>
                <span className="ml-row-main">
                  <span className="ml-row-title">{a.title}</span>
                  <span className="ml-row-jp">{a.japanese_title}</span>
                </span>
                <span className="ml-row-genres mono">
                  {a.genres.slice(0, 3).join(" · ").toLowerCase()}
                </span>
                <span className="ml-row-meta mono">
                  {a.count ? `${a.count} ${cfg.unit}` : "—"}
                </span>
                <span className="ml-row-score">
                  <span
                    className="ml-row-meter"
                    style={
                      { "--s": (a.rating || 0) / 10 } as React.CSSProperties
                    }
                  />
                  <b>{a.rating ?? "–"}</b>
                </span>
              </button>
            ))}
          </div>
        )}

        {shown < filtered.length && (
          <div className="ml-more-wrap">
            <button
              className="ml-more fx-magnet"
              onClick={() => setShown((s) => s + STEP)}
            >
              load {Math.min(STEP, filtered.length - shown)} more
              <span className="mono">{filtered.length - shown} left</span>
            </button>
          </div>
        )}
      </section>

      {current && (
        <div
          className="ml-ovl"
          onClick={() => setSel(null)}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <img
            className="ml-ovl-bg"
            src={img(current)}
            alt=""
            aria-hidden="true"
          />
          <div
            className="ml-detail"
            key={current.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="ml-x"
              onClick={() => setSel(null)}
              aria-label="Close"
            >
              ✕
            </button>
            <div className="ml-d-poster">
              <img
                src={img(current)}
                alt={current.title}
                onError={onImgError}
              />
            </div>
            <div className="ml-d-body">
              <div className="ml-d-tags mono">
                <span className={`s-${current.status}`}>
                  {label(current.status)}
                </span>
                {current.type && <span>{current.type}</span>}
                {current.year && <span>{current.year}</span>}
              </div>
              <h2 className="ml-d-title">{current.title}</h2>
              {current.japanese_title && (
                <p className="ml-d-jp">{current.japanese_title}</p>
              )}
              <div className="ml-d-stats">
                <div>
                  <b>{current.rating ?? "–"}</b>
                  <span className="mono">my score</span>
                </div>
                <div>
                  <b>{current.mal_score ?? "–"}</b>
                  <span className="mono">mal</span>
                </div>
                <div>
                  <b>{current.count ?? "?"}</b>
                  <span className="mono">{cfg.unitLong.toLowerCase()}</span>
                </div>
              </div>
              <p className="ml-d-desc">
                {current.synopsis || "No description available."}
              </p>
              <div className="ml-d-genres">
                {current.genres.map((g) => (
                  <span key={g}>{g}</span>
                ))}
              </div>
              <div className="ml-d-links">
                <a
                  className="btn btn-primary"
                  href={`https://myanimelist.net/search/all?q=${encodeURIComponent(current.title)}&cat=${cfg.kind}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  MyAnimeList{" "}
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </a>
                <a
                  className="btn btn-ghost"
                  href={`https://www.google.com/search?q=${encodeURIComponent(`${current.title} ${cfg.kind}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Search
                </a>
              </div>
              <div className="ml-d-nav mono">
                <button
                  onClick={() =>
                    setSel((sel! - 1 + filtered.length) % filtered.length)
                  }
                  aria-label="Previous"
                >
                  ← prev
                </button>
                <span>
                  {sel! + 1} / {filtered.length}
                </span>
                <button
                  onClick={() => setSel((sel! + 1) % filtered.length)}
                  aria-label="Next"
                >
                  next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
