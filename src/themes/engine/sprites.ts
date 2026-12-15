const sprites = new Map<string, HTMLCanvasElement>();

export function sprite(glyph: string, size = 48) {
  const key = glyph + size;
  let c = sprites.get(key);
  if (c) return c;
  c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d")!;
  x.font = `${size * 0.8}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText(glyph, size / 2, size / 2 + size * 0.05);
  sprites.set(key, c);
  return c;
}

export type Shape = "heart" | "bow" | "sparkle" | "note";

const shapes = new Map<string, HTMLCanvasElement>();

function heartPath(x: CanvasRenderingContext2D, r: number) {
  x.beginPath();
  x.moveTo(0, r * 0.9);
  x.bezierCurveTo(-r * 1.35, -r * 0.05, -r * 0.8, -r * 1.1, 0, -r * 0.45);
  x.bezierCurveTo(r * 0.8, -r * 1.1, r * 1.35, -r * 0.05, 0, r * 0.9);
  x.closePath();
}

function sparklePath(x: CanvasRenderingContext2D, r: number) {
  x.beginPath();
  x.moveTo(0, -r);
  x.quadraticCurveTo(r * 0.12, -r * 0.12, r, 0);
  x.quadraticCurveTo(r * 0.12, r * 0.12, 0, r);
  x.quadraticCurveTo(-r * 0.12, r * 0.12, -r, 0);
  x.quadraticCurveTo(-r * 0.12, -r * 0.12, 0, -r);
  x.closePath();
}

function hex(c: string): [number, number, number] | null {
  const m = /^#([0-9a-f]{6})$/i.exec(c);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mix(c: string, to: number, t: number) {
  const v = hex(c);
  if (!v) return c;
  const [r, g, b] = v.map((x) => Math.round(x + (to - x) * t));
  return `rgb(${r},${g},${b})`;
}

function shade(x: CanvasRenderingContext2D, r: number, c: string) {
  const g = x.createLinearGradient(-r * 0.8, -r, r * 0.6, r);
  g.addColorStop(0, mix(c, 255, 0.3));
  g.addColorStop(0.45, c);
  g.addColorStop(1, mix(c, 0, 0.25));
  return g;
}

export function shapeSprite(shape: Shape, color: string, size = 64) {
  const key = shape + color + size;
  let c = shapes.get(key);
  if (c) return c;
  c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d")!;
  const r = size * 0.34;
  x.translate(size / 2, size / 2);
  x.shadowColor = color;
  x.shadowBlur = size * 0.16;

  switch (shape) {
    case "heart": {
      heartPath(x, r);
      x.fillStyle = shade(x, r, color);
      x.fill();
      x.shadowBlur = 0;
      x.globalAlpha = 0.55;
      x.fillStyle = "#fff";
      x.beginPath();
      x.ellipse(-r * 0.42, -r * 0.42, r * 0.18, r * 0.1, -0.7, 0, Math.PI * 2);
      x.fill();
      break;
    }
    case "sparkle": {
      sparklePath(x, r * 1.05);
      x.fillStyle = color;
      x.fill();
      x.shadowBlur = 0;
      x.fillStyle = "#fff";
      sparklePath(x, r * 0.45);
      x.fill();
      break;
    }
    case "bow": {
      x.fillStyle = shade(x, r, color);
      for (const s of [-1, 1]) {
        x.beginPath();
        x.moveTo(0, 0);
        x.bezierCurveTo(
          s * r * 0.4,
          -r * 0.9,
          s * r * 1.25,
          -r * 0.7,
          s * r * 1.1,
          0,
        );
        x.bezierCurveTo(s * r * 1.25, r * 0.7, s * r * 0.4, r * 0.6, 0, 0);
        x.fill();
        x.beginPath();
        x.moveTo(s * r * 0.08, r * 0.1);
        x.lineTo(s * r * 0.55, r * 1.05);
        x.lineTo(s * r * 0.3, r * 0.95);
        x.lineTo(s * r * 0.02, r * 0.25);
        x.fill();
      }
      x.shadowBlur = 0;
      x.fillStyle = color;
      x.beginPath();
      x.ellipse(0, 0, r * 0.26, r * 0.32, 0, 0, Math.PI * 2);
      x.fill();
      x.globalAlpha = 0.5;
      x.fillStyle = "#fff";
      x.beginPath();
      x.ellipse(-r * 0.7, -r * 0.25, r * 0.16, r * 0.08, -0.5, 0, Math.PI * 2);
      x.fill();
      break;
    }
    case "note": {
      x.fillStyle = color;
      x.strokeStyle = color;
      x.lineWidth = r * 0.16;
      x.lineCap = "round";
      x.beginPath();
      x.ellipse(-r * 0.3, r * 0.6, r * 0.38, r * 0.27, -0.45, 0, Math.PI * 2);
      x.fill();
      x.beginPath();
      x.moveTo(r * 0.04, r * 0.55);
      x.lineTo(r * 0.04, -r * 0.95);
      x.quadraticCurveTo(r * 0.3, -r * 0.45, r * 0.75, -r * 0.35);
      x.quadraticCurveTo(r * 0.6, -r * 0.1, r * 0.5, r * 0.05);
      x.stroke();
      break;
    }
  }
  shapes.set(key, c);
  return c;
}
