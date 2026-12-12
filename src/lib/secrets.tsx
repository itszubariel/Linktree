import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IS_WIKI_HOST } from "../pages/wikis/wikiContent";
import { IS_MOM_HOST } from "./host";

interface Secret {
  id: string;
  name: string;
  hint: string;
  done: string;
}

const SECRETS: Secret[] = [
  { id: "zub", name: "Negative", hint: "type  z u b  on your keyboard (anywhere on the site)", done: "typed “zub” and flipped the colours" },
  { id: "spin", name: "Barrel roll", hint: "type the word  spin", done: "typed “spin”" },
  { id: "sudo", name: "Nice try", hint: "type  sudo  (like you're hacking in)", done: "typed “sudo”" },
  { id: "mom", name: "Missing", hint: "type  mom", done: "typed “mom”" },
  { id: "konami", name: "Gravity", hint: "press ↑ ↑ ↓ ↓ ← → ← → B A  (or type konami below)", done: "entered the konami code" },
  { id: "poke", name: "Ow", hint: "click my little profile pic in the top-left 5 times, fast", done: "poked the nav avatar 5 times" },
  { id: "shatter", name: "Fragile", hint: "on the home page, triple-click the giant “Zubariel”", done: "triple-clicked the big name" },
  { id: "idle", name: "Patient", hint: "on the home page, don't touch anything for 40 seconds", done: "waited 40s on the home page" },
];

const STORE = "zub-secrets";
const KONAMI = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];

function loadFound(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORE) || "[]");
  } catch {
    return [];
  }
}

function fall(els: HTMLElement[], hold = 2600) {
  els.forEach((el, i) => {
    const r = (Math.random() - 0.5) * 70;
    const dx = (Math.random() - 0.5) * 30;
    el.style.transition = `transform 1s cubic-bezier(0.55, 0, 1, 0.45) ${i * 0.04}s`;
    el.style.transform = `translate(${dx}vw, 115vh) rotate(${r}deg)`;
  });
  setTimeout(() => {
    els.forEach((el, i) => {
      el.style.transition = `transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.04}s`;
      el.style.transform = "";
    });
    setTimeout(() => els.forEach((el) => (el.style.transition = "")), 1400);
  }, hold);
}

function crackPath(x: number, y: number, angle: number, len: number) {
  let px = x,
    py = y,
    a = angle;
  const pts = [`M${px.toFixed(1)} ${py.toFixed(1)}`];
  const steps = 4 + Math.floor(Math.random() * 3);
  for (let i = 0; i < steps; i++) {
    a += (Math.random() - 0.5) * 0.9;
    const d = (len / steps) * (0.6 + Math.random() * 0.8);
    px += Math.cos(a) * d;
    py += Math.sin(a) * d;
    pts.push(`L${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return pts.join(" ");
}

function breakName(name: HTMLElement, cx: number, cy: number) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  name.dataset.broken = "1";
  const box = name.getBoundingClientRect();
  const lx = cx - box.left;
  const ly = cy - box.top;
  const chars = Array.from(name.querySelectorAll<HTMLElement>(".fx-char"));
  const title = name.closest<HTMLElement>(".hx-title") ?? name;

  title.animate(
    [
      { translate: "0 0" },
      { translate: "-14px 6px" },
      { translate: "12px -8px" },
      { translate: "-8px 4px" },
      { translate: "5px -2px" },
      { translate: "0 0" },
    ],
    { duration: 380, easing: "linear" },
  );

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "fx-cracks");
  svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  const rays = 9;
  for (let i = 0; i < rays; i++) {
    const ang = (i / rays) * Math.PI * 2 + Math.random() * 0.5;
    const len = box.width * (0.18 + Math.random() * 0.32);
    const paths = [crackPath(lx, ly, ang, len)];
    if (Math.random() < 0.6) paths.push(crackPath(lx, ly, ang + 0.35, len * 0.55));
    for (const d of paths) {
      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", d);
      path.setAttribute("pathLength", "1");
      path.style.strokeWidth = `${1.5 + Math.random() * 2.5}`;
      svg.appendChild(path);
      path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: 260 + Math.random() * 160,
        delay: 40 + Math.random() * 80,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
        fill: "backwards",
      });
    }
  }
  name.appendChild(svg);
  const dot = document.createElementNS(NS, "circle");
  dot.setAttribute("cx", `${lx}`);
  dot.setAttribute("cy", `${ly}`);
  dot.setAttribute("r", "7");
  svg.appendChild(dot);

  const BREAK = 620;
  const falls: Animation[] = [];
  const ends: string[] = [];
  chars.forEach((c) => {
    const r = c.getBoundingClientRect();
    const dx = r.left + r.width / 2 - cx;
    const dist = Math.hypot(dx, r.top + r.height / 2 - cy);
    const delay = BREAK + dist * 0.9;
    const side = Math.sign(dx) || (Math.random() < 0.5 ? -1 : 1);
    const spin = side * (40 + Math.random() * 120);
    const drift = side * (40 + Math.random() * 160);
    const end = `translate(${drift}px, ${window.innerHeight + 300}px) rotate(${spin}deg)`;
    ends.push(end);
    c.animate(
      [
        { transform: "none" },
        { transform: `rotate(${-side * 6}deg)` },
        { transform: `rotate(${side * 5}deg)` },
        { transform: `rotate(${-side * 3}deg)` },
        { transform: "none" },
      ],
      { duration: 320, delay: BREAK - 320 + dist * 0.4, easing: "linear" },
    );
    falls.push(
      c.animate(
        [
          { transform: "none", offset: 0 },
          {
            transform: `translate(${drift * 0.15}px, -${18 + Math.random() * 30}px) rotate(${spin * 0.1}deg)`,
            offset: 0.18,
          },
          { transform: end, offset: 1 },
        ],
        {
          duration: 1150 + Math.random() * 250,
          delay,
          easing: "cubic-bezier(0.45, 0, 0.85, 0.4)",
          fill: "forwards",
        },
      ),
    );
  });

  setTimeout(() => {
    for (let i = 0; i < 26; i++) {
      const bit = document.createElement("i");
      bit.className = "fx-debris";
      const size = 4 + Math.random() * 14;
      bit.style.cssText = `left:${cx}px;top:${cy}px;width:${size}px;height:${size}px;clip-path:polygon(${Math.random() * 50}% 0,100% ${Math.random() * 60}%,${Math.random() * 100}% 100%,0 ${30 + Math.random() * 70}%)`;
      document.body.appendChild(bit);
      const vx = (Math.random() - 0.5) * 520;
      const up = 120 + Math.random() * 260;
      const rot = (Math.random() - 0.5) * 900;
      bit
        .animate(
          [
            { transform: "translate(-50%,-50%)", opacity: 1 },
            { transform: `translate(${vx * 0.5}px, ${-up}px) rotate(${rot * 0.4}deg)`, opacity: 1, offset: 0.3 },
            { transform: `translate(${vx}px, ${window.innerHeight}px) rotate(${rot}deg)`, opacity: 0.6 },
          ],
          { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(0.3, 0, 0.7, 1)", fill: "forwards" },
        )
        .finished.then(() => bit.remove());
    }
  }, BREAK - 60);

  svg.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 500,
    delay: BREAK + 150,
    fill: "forwards",
  });

  const REBUILD = BREAK + 2600;
  setTimeout(() => {
    svg.remove();
    let last = 0;
    chars.forEach((c, i) => {
      const delay = (chars.length - 1 - i) * 55;
      last = Math.max(last, delay);
      c.animate([{ transform: ends[i] }, { transform: "none" }], {
        duration: 900,
        delay,
        easing: "cubic-bezier(0.34, 1.45, 0.64, 1)",
        fill: "backwards",
      });
      falls[i].cancel();
    });
    setTimeout(() => {
      title.animate(
        [{ scale: "1" }, { scale: "1.03" }, { scale: "0.99" }, { scale: "1" }],
        { duration: 450, easing: "ease-out" },
      );
      delete name.dataset.broken;
    }, last + 900);
  }, REBUILD);
}

export function Secrets() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [found, setFound] = useState<string[]>(loadFound);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<{ title: string; sub: string; n: number } | null>(null);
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
          next.length === SECRETS.length ? " · you found them all!!" : " · press ? for hints"
        }`,
      );
    },
    [say],
  );

  const run = useCallback(
    (word: string) => {
      const root = document.documentElement;
      const page = document.querySelector<HTMLElement>(".fx-page");
      const replay = (cls: string, ms: number) => {
        if (!page) return;
        page.classList.remove(cls);
        void page.offsetWidth;
        page.classList.add(cls);
        setTimeout(() => page.classList.remove(cls), ms);
      };
      switch (word) {
        case "zub":
          root.classList.toggle("fx-invert");
          unlock("zub", root.classList.contains("fx-invert") ? "lights off" : "lights back on");
          return true;
        case "spin":
          if (page) {
            const top = page.getBoundingClientRect().top;
            page.style.transformOrigin = `50% ${window.innerHeight / 2 - top}px`;
            setTimeout(() => (page.style.transformOrigin = ""), 1300);
          }
          replay("fx-roll", 1300);
          unlock("spin", "wheee");
          return true;
        case "sudo":
          replay("fx-shake", 600);
          unlock("sudo", "nice try. this incident will be reported.");
          return true;
        case "konami":
          fall(Array.from(document.querySelectorAll<HTMLElement>(".fx-page main > *, .header, footer")));
          unlock("konami", "gravity off");
          return true;
        case "mom":
          unlock("mom", "found her. kind of.");
          if (IS_MOM_HOST) return true;
          if (IS_WIKI_HOST) window.location.href = "https://zubs.me/mom";
          else if (pathRef.current !== "/mom") navigate("/mom");
          return true;
      }
      return false;
    },
    [unlock, navigate],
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
      for (const w of ["zub", "spin", "sudo", "mom"])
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
        if (pokes.length >= 5) {
          pokes = [];
          mark.classList.remove("fx-poked");
          void mark.offsetWidth;
          mark.classList.add("fx-poked");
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
    const reset = () => {
      clearTimeout(id);
      id = window.setTimeout(() => {
        if (!document.hidden) unlock("idle", "still here? :)");
      }, 40000);
    };
    const evs = ["pointermove", "keydown", "scroll", "pointerdown"] as const;
    evs.forEach((ev) => window.addEventListener(ev, reset, { passive: true }));
    reset();
    return () => {
      clearTimeout(id);
      evs.forEach((ev) => window.removeEventListener(ev, reset));
    };
  }, [pathname, unlock]);

  const [bubble, setBubble] = useState<string | null>(null);
  useEffect(() => {
    let i = 0;
    const show = () => {
      const left = SECRETS.filter((s) => !foundRef.current.includes(s.id));
      if (!left.length || document.hidden) return;
      setBubble(left[i++ % left.length].hint);
      setTimeout(() => setBubble(null), 7000);
    };
    const first = setTimeout(show, 9000);
    const every = setInterval(show, 40000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, []);

  useEffect(() => {
    console.log(
      "%c✦ psst.%c\nthere are secrets on this site.\npress ? anywhere for hints. (or start by typing my name, the short version)",
      "font: 800 20px sans-serif",
      "font: 12px monospace; color: #888",
    );
  }, []);

  const hidden =
    IS_MOM_HOST || (!IS_WIKI_HOST && pathname.replace(/\/+$/, "") === "/mom");
  const all = found.length === SECRETS.length;

  return (
    <>
      {!hidden && bubble && !open && (
        <button className="sx-bubble mono" onClick={() => setOpen(true)} key={bubble}>
          <b>psst, try this:</b> {bubble}
        </button>
      )}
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
          <div className="sx-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Secrets">
            <button className="sx-x" onClick={() => setOpen(false)} aria-label="Close">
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
                const input = e.currentTarget.elements.namedItem("w") as HTMLInputElement;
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
              <input name="w" placeholder="type a secret word here + enter" autoComplete="off" autoCapitalize="off" spellCheck={false} />
            </form>
            <ul className="sx-list">
              {SECRETS.map((s, i) => {
                const got = found.includes(s.id);
                return (
                  <li key={s.id} className={got ? "got" : ""} style={{ "--i": i } as React.CSSProperties}>
                    <span className="sx-n mono">{String(i + 1).padStart(2, "0")}</span>
                    <span className="sx-body">
                      <b>{got ? s.name : "???"}</b>
                      <span>{got ? s.done : s.hint}</span>
                    </span>
                    <span className="sx-state mono">{got ? "✦ found" : "locked"}</span>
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
