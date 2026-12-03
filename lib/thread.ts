/**
 * Geometry for Concept B's thread: one cotton fibre bundle that runs down the
 * left edge of the home page. Loose and grey at the top (raw cotton), drawn
 * parallel through the mill, and spun into a tight Veola-teal yarn by the time
 * the visitor reaches the yarn chapter. Deterministic: same input, same drawing.
 */

export const THREAD_W = 64;

export const GREY = "#8A8C8C"; // fibre grey from brand/patterns/yarn_strand.svg
export const TEAL = "#14A8A6"; // Veola teal: graphics only, never text
export const TEAL_DARK = "#0B6E6C"; // twist grooves: --veola-teal-deep

export type ThreadStops = {
  /** y (px) where the loose cotton starts to be drawn into a sliver */
  loose: number;
  /** y (px) where the yarn is fully spun */
  spun: number;
};

export type ThreadGeo = {
  width: number;
  height: number;
  stops: ThreadStops;
  /** the loose parallel fibres of the bundle, grey */
  strands: string;
  /** stray fibres sticking out of the bundle, grey */
  fibres: string;
  /** variable-width core outline, filled with the grey→teal gradient */
  core: string;
  /** twist grooves across the core */
  twist: string;
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a || 1));
  return t * t * (3 - 2 * t);
};
const r1 = (n: number) => Math.round(n * 10) / 10;

export function buildThread(height: number, stops: ThreadStops, seed = 1975): ThreadGeo {
  const rand = mulberry32(seed);
  const W = THREAD_W;
  const cx = W / 2;
  const H = Math.max(200, Math.round(height));
  const { loose, spun } = stops;

  /** 1 = loose raw cotton, 0 = spun */
  const fuzz = (y: number) => 1 - smooth(loose, spun, y);
  /** half-width of the loose bundle */
  const spread = (y: number) => lerp(0.6, W * 0.34, Math.pow(fuzz(y), 0.85));
  /** 0 = no twist yet, 1 = fully spun */
  const twistAmt = (y: number) => smooth(lerp(loose, spun, 0.45), spun, y);

  // ---- loose parallel strands, converging into the core ----
  const strandEnd = Math.min(H, spun + 24);
  const N = 11;
  let strands = "";
  for (let i = 0; i < N; i++) {
    const o = (i / (N - 1)) * 2 - 1 + (rand() - 0.5) * 0.16;
    const lambda = lerp(110, 240, rand());
    const phase = rand() * Math.PI * 2;
    const amp = lerp(2, 6, rand());
    let d = "";
    for (let y = 0; y <= strandEnd; y += 8) {
      const f = fuzz(y);
      const x = cx + o * spread(y) + amp * f * Math.sin((y / lambda) * Math.PI * 2 + phase);
      d += `${d ? "L" : "M"}${r1(clamp(x, 1, W - 1))} ${y}`;
    }
    strands += d;
  }

  // ---- stray fibres: density follows the fuzz ----
  let fibres = "";
  for (let y = 4; y < spun; y += 5) {
    const f = fuzz(y);
    if (rand() > Math.pow(f, 1.3) * 0.9) continue;
    const s = spread(y);
    const x0 = cx + (rand() * 2 - 1) * s * 0.8;
    const side = x0 >= cx ? 1 : -1;
    const len = lerp(6, 24, rand()) * (0.35 + 0.65 * f);
    const ang = lerp(-1.1, 1.1, rand());
    const x1 = x0 + side * Math.cos(ang) * len;
    const y1 = y + Math.sin(ang) * len;
    const qx = (x0 + x1) / 2 + (rand() - 0.5) * len * 0.9;
    const qy = (y + y1) / 2 + (rand() - 0.5) * len * 0.9;
    fibres += `M${r1(x0)} ${r1(y)}Q${r1(clamp(qx, 0, W))} ${r1(qy)} ${r1(clamp(x1, 0, W))} ${r1(y1)}`;
  }

  // ---- core: a filled outline whose width grows as the twist sets ----
  const coreStart = lerp(loose, spun, 0.2);
  const coreW = (y: number) => lerp(0.8, 6.4, twistAmt(y));
  const left: string[] = [];
  const right: string[] = [];
  for (let y = coreStart; y <= H; y += 12) {
    const w = coreW(y) / 2;
    left.push(`${r1(cx - w)} ${r1(y)}`);
    right.unshift(`${r1(cx + w)} ${r1(y)}`);
  }
  const core = left.length ? `M${left.join("L")}L${right.join("L")}Z` : "";

  // ---- twist grooves: tighter as the yarn is spun ----
  let twist = "";
  let y = lerp(loose, spun, 0.45);
  while (y < H - 4) {
    const t = twistAmt(y);
    if (t > 0.05) {
      const w = coreW(y) / 2;
      const slant = lerp(4, 8, t);
      twist += `M${r1(cx - w)} ${r1(y + slant / 2)}L${r1(cx + w)} ${r1(y - slant / 2)}`;
    }
    y += lerp(11, 7, t);
  }

  return { width: W, height: H, stops, strands, fibres, core, twist };
}
