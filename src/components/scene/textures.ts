import * as THREE from "three";

/** Small seeded generator, so textures are identical on every load. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function canvas(size: number) {
  const el = document.createElement("canvas");
  el.width = size;
  el.height = size;
  return { el, ctx: el.getContext("2d")! };
}

/** Writes text around a circle, reading clockwise from the top. */
function arcText(
  ctx: CanvasRenderingContext2D,
  text: string,
  radius: number,
  centreAngle: number,
  spacing: number,
  flip = false,
) {
  const widths = [...text].map((c) => ctx.measureText(c).width + spacing);
  const total = widths.reduce((a, b) => a + b, 0) / radius;
  let angle = centreAngle + (flip ? total / 2 : -total / 2);
  [...text].forEach((char, i) => {
    const half = widths[i] / radius / 2;
    angle += flip ? -half : half;
    ctx.save();
    ctx.rotate(angle);
    ctx.translate(0, flip ? radius : -radius);
    ctx.fillText(char, 0, 0);
    ctx.restore();
    angle += flip ? -half : half;
  });
}

function drawLettering(
  ctx: CanvasRenderingContext2D,
  size: number,
  font: string,
  fill: string,
) {
  const r = size / 2;
  ctx.save();
  ctx.translate(r, r);
  ctx.fillStyle = fill;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `${size * 0.128}px ${font}`;
  arcText(ctx, "JAMES FINN", r * 0.7, 0, size * 0.014);
  ctx.font = `${size * 0.1}px ${font}`;
  arcText(ctx, "HULL", r * 0.7, 0, size * 0.03, true);
  ctx.font = `${size * 0.115}px ${font}`;
  ctx.fillText("20", -r * 0.64, -size * 0.022);
  ctx.fillText("20", r * 0.64, -size * 0.022);
  ctx.font = `${size * 0.05}px ${font}`;
  ctx.fillText("KG", -r * 0.64, size * 0.052);
  ctx.fillText("KG", r * 0.64, size * 0.052);
  ctx.restore();
}

/** Colour, height and roughness maps for the face of a cast plate. */
export function makePlateFace(size: number, font: string) {
  const rand = seeded(7);

  const colour = canvas(size);
  colour.ctx.fillStyle = "#373737";
  colour.ctx.fillRect(0, 0, size, size);
  drawLettering(colour.ctx, size, font, "#ffffff");

  const height = canvas(size);
  height.ctx.fillStyle = "#4a4a4a";
  height.ctx.fillRect(0, 0, size, size);
  const grains = Math.round((size * size) / 420);
  for (let i = 0; i < grains; i++) {
    const v = 58 + Math.floor(rand() * 34);
    height.ctx.fillStyle = `rgba(${v},${v},${v},0.55)`;
    height.ctx.beginPath();
    height.ctx.arc(
      rand() * size,
      rand() * size,
      (0.0012 + rand() * 0.0028) * size,
      0,
      Math.PI * 2,
    );
    height.ctx.fill();
  }
  height.ctx.filter = `blur(${size / 560}px)`;
  drawLettering(height.ctx, size, font, "#d8d8d8");

  const rough = canvas(size);
  rough.ctx.fillStyle = "#8a8a8a";
  rough.ctx.fillRect(0, 0, size, size);
  drawLettering(rough.ctx, size, font, "#4a4a4a");

  const map = new THREE.CanvasTexture(colour.el);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(height.el);
  const roughnessMap = new THREE.CanvasTexture(rough.el);
  for (const t of [map, bumpMap, roughnessMap]) t.anisotropy = 8;
  return { map, bumpMap, roughnessMap };
}

/** Diamond knurling, tiled along the bar. */
export function makeKnurl() {
  const size = 64;
  const { el, ctx } = canvas(size);
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const a = Math.abs((((x + y) / size) % 1) - 0.5) * 2;
      const b = Math.abs((((x - y + size) / size) % 1) - 0.5) * 2;
      const v = Math.min(a, b) * 255;
      const i = (y * size + x) * 4;
      image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const t = new THREE.CanvasTexture(el);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** Soft round falloff, used for the light pool behind the equipment. */
export function makeGlow() {
  const size = 256;
  const { el, ctx } = canvas(size);
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.42)");
  g.addColorStop(0.7, "rgba(255,255,255,0.09)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(el);
}
