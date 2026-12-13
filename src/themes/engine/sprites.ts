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
