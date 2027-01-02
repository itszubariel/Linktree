import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IS_WIKI_HOST } from "../../pages/wikis/wikiContent";
import { scrollToTop } from "../scroll";
import { IS_MOM_HOST } from "../host";
import { getSeason, setSeason } from "../../themes";
import { KONAMI, SECRETS, STORE, loadFound } from "./data";
import { OUCH, bubble, doze, fall, motionOk, shake, sudoTerm } from "./effects";
import { breakName } from "./breakName";

export function Secrets() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [found, setFound] = useState<string[]>(loadFound);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<{
    title: string;
    sub: string;
    n: number;
  } | null>(null);
  const toastTimer = useRef(0);
  const pathRef = useRef(pathname);
  pathRef.current = pathname;

  const say = useCallback((title: string, sub = "") => {
    clearTimeout(toastTimer.current);
    setToast({ title, sub, n: Date.now() });
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const foundRef = useRef(found);
  const unlock = useCallback(
    (id: string, line?: string) => {
      const prev = foundRef.current;
      if (prev.includes(id)) {
        if (line) say(line);
        return;
      }
      const s = SECRETS.find((x) => x.id === id)!;
      const next = [...prev, id];
      foundRef.current = next;
      localStorage.setItem(STORE, JSON.stringify(next));
      setFound(next);
      say(
        `✦ secret found: ${s.name}`,
        `${line ? line + " · " : ""}${next.length}/${SECRETS.length}${
          next.length === SECRETS.length
            ? " · you found them all!!"
            : " · press ? for hints"
        }`,
      );
    },
    [say],
  );

  const run = useCallback(
    (word: string) => {
      const root = document.documentElement;
      const page = document.querySelector<HTMLElement>(".fx-page");
      switch (word) {
        case "zub":
          if (getSeason() && !root.classList.contains("fx-invert")) {
            unlock("zub", "zub mode only works on the default theme");
            return true;
          }
          root.classList.toggle("fx-invert");
          unlock(
            "zub",
            root.classList.contains("fx-invert")
              ? "lights off"
              : "lights back on",
          );
          return true;
        case "spin":
          if (page && motionOk()) {
            const top = page.getBoundingClientRect().top;
            page.style.transformOrigin = `50% ${window.innerHeight / 2 - top}px`;
            page
              .animate(
                [
                  { transform: "none" },
                  { transform: "rotate(180deg) scale(0.6)" },
                  { transform: "rotate(360deg)" },
                ],
                { duration: 1200, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
              )
              .finished.then(() => (page.style.transformOrigin = ""));
          }
          unlock("spin", "wheee");
          return true;
        case "sudo":
          sudoTerm();
          unlock("sudo", "nice try. this incident will be reported.");
          return true;
        case "konami":
          fall(
            Array.from(
              document.querySelectorAll<HTMLElement>(
                ".fx-page main > *, .header, footer",
              ),
            ),
          );
          unlock("konami", "gravity off");
          return true;
        case "feli":
        case "aera": {
          const on = getSeason() === word;
          setSeason(on ? null : word);
          scrollToTop();
          if (on) say("back to normal", "see u next time");
          else if (word === "feli")
            say("hiii feli 🎀", "everything's pink now, just for u");
          else say("borahae aera 💜", "welcome to ur era");
          return true;
        }
        case "mom":
          unlock("mom", "found her. kind of.");
          if (IS_MOM_HOST) return true;
          if (IS_WIKI_HOST) window.location.href = "https://zubs.me/mom";
          else if (pathRef.current !== "/mom") navigate("/mom");
          return true;
      }
      return false;
    },
    [unlock, navigate, say],
  );

  useEffect(() => {
    let typed = "";
    let seq: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest?.("input, textarea, select, [contenteditable]")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();

      if (e.key === "?") {
        setOpen((o) => !o);
        return;
      }
      if (e.key === "Escape") setOpen(false);

      seq = [...seq, k].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) {
        seq = [];
        run("konami");
        return;
      }

      if (k.length !== 1) return;
      typed = (typed + k).slice(-8);
      for (const w of ["zub", "spin", "sudo", "mom", "feli", "aera"])
        if (typed.endsWith(w)) {
          typed = "";
          run(w);
          return;
        }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [run]);

  useEffect(() => {
    let pokes: number[] = [];
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      const mark = t.closest?.<HTMLElement>(".brand-mark");
      if (mark) {
        const now = Date.now();
        pokes = [...pokes.filter((p) => now - p < 2500), now];
        if (pokes.length > 1) e.preventDefault();
        const n = pokes.length;
        if (n < 5) {
          bubble(mark, OUCH[n - 1]);
          mark.animate(
            [
              { transform: "none" },
              {
                transform: `scale(${1 - n * 0.06}) rotate(${n % 2 ? -n * 6 : n * 6}deg)`,
              },
              { transform: "none" },
            ],
            { duration: 300, easing: "ease-out" },
          );
        } else {
          pokes = [];
          bubble(mark, "THAT'S IT");
          mark.animate(
            [
              { transform: "none" },
              { transform: "scale(2.6) rotate(-200deg)", offset: 0.35 },
              { transform: "scale(2.2) rotate(-560deg)", offset: 0.7 },
              { transform: "rotate(-720deg)" },
            ],
            { duration: 1300, easing: "cubic-bezier(0.34, 1.3, 0.64, 1)" },
          );
          shake(document.querySelector(".header"), 10);
          unlock("poke", "ok ok, i'm awake");
        }
      }
      const name = t.closest?.<HTMLElement>(".hx-name");
      if (name && e.detail === 3 && !name.dataset.broken) {
        breakName(name, e.clientX, e.clientY);
        unlock("shatter", "you broke it. hold on, fixing…");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [unlock]);

  useEffect(() => {
    if (pathname !== "/" || IS_WIKI_HOST || IS_MOM_HOST) return;
    let id = 0;
    let lx = -1,
      ly = -1;
    let wake: (() => void) | null = null;
    const arm = () => {
      clearTimeout(id);
      if (wake) {
        wake();
        wake = null;
        say("oh! you're back", "");
      }
      id = window.setTimeout(() => {
        if (document.hidden) return arm();
        wake = doze();
        unlock("idle", "the name fell asleep. move to wake it.");
      }, 30000);
    };
    const onMove = (e: PointerEvent) => {
      if (Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly) < 4) return;
      lx = e.clientX;
      ly = e.clientY;
      arm();
    };
    const evs = ["keydown", "wheel", "pointerdown", "touchstart"] as const;
    window.addEventListener("pointermove", onMove, { passive: true });
    evs.forEach((ev) => window.addEventListener(ev, arm, { passive: true }));
    arm();
    return () => {
      clearTimeout(id);
      wake?.();
      window.removeEventListener("pointermove", onMove);
      evs.forEach((ev) => window.removeEventListener(ev, arm));
    };
  }, [pathname, unlock, say]);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("zub:secrets", show);
    return () => window.removeEventListener("zub:secrets", show);
  }, []);

  useEffect(() => {
    console.log(
      "%c✦ psst.%c\nthere are secrets on this site.\npress ? anywhere for hints. (or start by typing my name, the short version)",
      "font: 800 20px sans-serif",
      "font: 12px monospace; color: #888",
    );
  }, []);

  const path = pathname.replace(/\/+$/, "");
  const reading = IS_WIKI_HOST
    ? path.split("/").filter(Boolean).length >= 2
    : /^\/wiki\/[^/]+\/[^/]+$/.test(path) || /^\/snippet\/.+/.test(path);
  const hidden = IS_MOM_HOST || reading || (!IS_WIKI_HOST && path === "/mom");
  const all = found.length === SECRETS.length;

  return (
    <>
      {!hidden && (
        <button
          className={`sx-psst mono${all ? " all" : ""}`}
          onClick={() => setOpen(true)}
          aria-label={`Secrets: ${found.length} of ${SECRETS.length} found`}
        >
          <span className="sx-star">✦</span>
          {found.length === 0
            ? `${SECRETS.length} secrets hidden here`
            : `${found.length}/${SECRETS.length} secrets`}
        </button>
      )}

      {toast && (
        <div className="sx-toast" key={toast.n} role="status">
          <b>{toast.title}</b>
          {toast.sub && <span className="mono">{toast.sub}</span>}
        </div>
      )}

      {open && (
        <div className="sx-ovl" onClick={() => setOpen(false)}>
          <div
            className="sx-panel"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Secrets"
          >
            <button
              className="sx-x"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>
            <p className="mono sx-kick">// secrets</p>
            <h2 className="sx-title">
              {found.length}
              <span>/{SECRETS.length}</span>
            </h2>
            <p className="sx-sub">
              {all
                ? "you found every single one. respect."
                : "stuff is hidden around the site. here's exactly how to find it:"}
            </p>
            <form
              className="sx-term"
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.elements.namedItem(
                  "w",
                ) as HTMLInputElement;
                const w = input.value.trim().toLowerCase().replace(/\s+/g, "");
                if (!w) return;
                if (run(w)) {
                  input.value = "";
                  setOpen(false);
                } else {
                  say("nope, not a secret", "try one of the hints below");
                  input.select();
                }
              }}
            >
              <span className="mono">&gt;</span>
              <input
                name="w"
                placeholder="type a secret word here + enter"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
              />
            </form>
            <ul className="sx-list">
              {SECRETS.map((s, i) => {
                const got = found.includes(s.id);
                return (
                  <li
                    key={s.id}
                    className={got ? "got" : ""}
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <span className="sx-n mono">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="sx-body">
                      <b>{got ? s.name : "???"}</b>
                      <span>{got ? s.done : s.hint}</span>
                    </span>
                    <span className="sx-state mono">
                      {got ? "✦ found" : "locked"}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mono sx-foot">
              press <kbd>?</kbd> anytime ·{" "}
              {found.length > 0 && (
                <button
                  onClick={() => {
                    localStorage.removeItem(STORE);
                    foundRef.current = [];
                    setFound([]);
                  }}
                >
                  reset progress
                </button>
              )}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
