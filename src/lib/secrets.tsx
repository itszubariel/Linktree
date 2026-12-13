import { useCallback, useEffect, useRef, useState } from "react";
import { getSeason, setSeason } from "./season";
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
  {
    id: "zub",
    name: "Negative",
    hint: "type  z u b  on your keyboard (anywhere on the site)",
    done: "typed “zub” and flipped the colours",
  },
  {
    id: "spin",
    name: "Barrel roll",
    hint: "type the word  spin",
    done: "typed “spin”",
  },
  {
    id: "sudo",
    name: "Nice try",
    hint: "type  sudo  (like you're hacking in)",
    done: "typed “sudo”",
  },
  { id: "mom", name: "Missing", hint: "type  mom", done: "typed “mom”" },
  {
    id: "konami",
    name: "Gravity",
    hint: "press ↑ ↑ ↓ ↓ ← → ← → B A  (or type konami below)",
    done: "entered the konami code",
  },
  {
    id: "poke",
    name: "Ow",
    hint: "click my little profile pic in the top-left 5 times, fast",
    done: "poked the nav avatar 5 times",
  },
  {
    id: "shatter",
    name: "Fragile",
    hint: "on the home page, triple-click the giant “Zubariel”",
    done: "triple-clicked the big name",
  },
  {
    id: "idle",
    name: "Patient",
    hint: "on the home page, don't touch anything for 30 seconds",
    done: "waited 30s and the name fell asleep",
  },
];

const STORE = "zub-secrets";
const KONAMI = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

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
    if (Math.random() < 0.6)
      paths.push(crackPath(lx, ly, ang + 0.35, len * 0.55));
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
            {
              transform: `translate(${vx * 0.5}px, ${-up}px) rotate(${rot * 0.4}deg)`,
              opacity: 1,
              offset: 0.3,
            },
            {
              transform: `translate(${vx}px, ${window.innerHeight}px) rotate(${rot}deg)`,
              opacity: 0.6,
            },
          ],
          {
            duration: 1300 + Math.random() * 700,
            easing: "cubic-bezier(0.3, 0, 0.7, 1)",
            fill: "forwards",
          },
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

const motionOk = () =>
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function shake(el: Element | null, px = 12) {
  el?.animate(
    [0, -px, px, -px * 0.8, px * 0.6, -px * 0.3, 0].map((x) => ({
      transform: `translateX(${x}px)`,
    })),
    { duration: 500, easing: "ease-out" },
  );
}

function sudoTerm() {
  if (document.querySelector(".sx-sudo")) return;
  const box = document.createElement("div");
  box.className = "sx-sudo";
  box.innerHTML = `<div class="sx-sudo-bar"><i></i><i></i><i></i><span>visitor@zubs.me: ~</span></div><pre></pre>`;
  const pre = box.querySelector("pre")!;
  document.body.appendChild(box);
  const timers: number[] = [];
  const at = (ms: number, fn: () => void) =>
    timers.push(window.setTimeout(fn, ms));
  const close = () => {
    timers.forEach(clearTimeout);
    box.classList.add("out");
    setTimeout(() => box.remove(), 400);
  };
  box.addEventListener("click", close);

  let t = 0;
  const line = (text: string, gap = 350) => {
    t += gap;
    at(t, () => (pre.textContent += text));
  };
  const typeStars = (n: number) => {
    for (let i = 0; i < n; i++) {
      t += 70;
      at(t, () => (pre.textContent += "*"));
    }
  };
  line("$ sudo make me admin\n", 200);
  line("[sudo] password for visitor: ");
  typeStars(8);
  line("\nSorry, try again.\n", 450);
  line("[sudo] password for visitor: ");
  typeStars(14);
  line("\nSorry, try again.\n", 450);
  line("[sudo] password for visitor: ");
  typeStars(3);
  line(
    "\n\nvisitor is not in the sudoers file.\nThis incident will be reported.\n",
    500,
  );
  t += 400;
  at(t, () => shake(box, 16));
  for (let i = 1; i <= 10; i++) {
    t += 110;
    at(t, () => {
      const bar = "█".repeat(i) + "░".repeat(10 - i);
      pre.textContent =
        pre.textContent!.replace(/\nreporting to zub.*$/s, "") +
        `\nreporting to zub ${bar} ${i * 10}%`;
    });
  }
  line("\n\nreported. he's very disappointed in you.", 300);
  t += 2600;
  at(t, close);
}

const OUCH = ["ow", "hey", "stop", "OW!!", ""];

function bubble(el: HTMLElement, text: string) {
  document.querySelectorAll(".sx-bubble").forEach((old) => old.remove());
  const r = el.getBoundingClientRect();
  const b = document.createElement("span");
  b.className = "sx-bubble";
  b.textContent = text;
  b.style.left = `${r.right + 6}px`;
  b.style.top = `${r.top - 6}px`;
  document.body.appendChild(b);
  b.animate(
    [
      { opacity: 0, transform: "translateY(6px) scale(0.6)" },
      { opacity: 1, transform: "none", offset: 0.15 },
      { opacity: 1, transform: "none", offset: 0.75 },
      { opacity: 0, transform: "translateY(-10px)" },
    ],
    { duration: 1100, easing: "ease-out" },
  ).finished.then(() => b.remove());
}

function doze(): () => void {
  const name = document.querySelector<HTMLElement>(".hx-name");
  if (!name || !motionOk()) return () => {};
  const chars = Array.from(name.querySelectorAll<HTMLElement>(".fx-char"));
  const anims = chars.map((c, i) =>
    c.animate(
      [
        { transform: "none" },
        {
          transform: `translateY(${10 + (i % 3) * 6}px) rotate(${(i % 2 ? 1 : -1) * (6 + i)}deg)`,
        },
      ],
      {
        duration: 1400,
        delay: i * 90,
        easing: "cubic-bezier(0.5, 0, 0.3, 1)",
        fill: "forwards",
      },
    ),
  );
  const zs = document.createElement("span");
  zs.className = "sx-zzz";
  zs.innerHTML = "<i>z</i><i>z</i><i>Z</i>";
  name.appendChild(zs);
  return () => {
    zs.remove();
    chars.forEach((c, i) => {
      anims[i].cancel();
      c.animate(
        [
          {
            transform: `translateY(-30px) rotate(${(i % 2 ? -1 : 1) * 12}deg)`,
          },
          { transform: "none" },
        ],
        {
          duration: 700,
          delay: i * 25,
          easing: "cubic-bezier(0.34, 1.6, 0.64, 1)",
          fill: "backwards",
        },
      );
    });
  };
}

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
          window.scrollTo({ top: 0, behavior: "smooth" });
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
