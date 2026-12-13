export function crackPath(x: number, y: number, angle: number, len: number) {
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

export function breakName(name: HTMLElement, cx: number, cy: number) {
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
