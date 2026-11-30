/** Deterministic random */
export function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Torn/wavy section edge. Returns [fillPath, edgePath] for viewBox 0 0 1440 H */
export function tornEdge(seed: number, H = 180, amp = 46): [string, string] {
  const r = rng(seed);
  const pts: [number, number][] = [];
  const n = 46;
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * 1440;
    const base =
      H * 0.5 +
      Math.sin(i * 0.33 + seed) * amp * 0.55 +
      Math.sin(i * 0.9 + seed * 2) * amp * 0.22 +
      (r() - 0.5) * amp * 0.28;
    pts.push([x, Math.max(14, Math.min(H - 14, base))]);
  }
  let d = `M0 ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [x, y] = pts[i];
    const mx = (px + x) / 2;
    d += ` Q ${px.toFixed(1)} ${py.toFixed(1)} ${mx.toFixed(1)} ${((py + y) / 2).toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` T ${last[0]} ${last[1].toFixed(1)}`;
  const fill = `${d} L1440 ${H} L0 ${H} Z`;
  return [fill, d];
}

/** Closed smooth blob in 0..1 box (objectBoundingBox) */
export function blobPath(seed: number, n = 11, min = 0.38, max = 0.5): string {
  const r = rng(seed);
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rad = min + r() * (max - min);
    pts.push([0.5 + Math.cos(a) * rad, 0.5 + Math.sin(a) * rad]);
  }
  const c = (i: number) => pts[(i + n) % n];
  let d = `M${c(0)[0].toFixed(3)} ${c(0)[1].toFixed(3)}`;
  for (let i = 0; i < n; i++) {
    const p0 = c(i - 1), p1 = c(i), p2 = c(i + 1), p3 = c(i + 2);
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(3)} ${c1y.toFixed(3)} ${c2x.toFixed(3)} ${c2y.toFixed(3)} ${p2[0].toFixed(3)} ${p2[1].toFixed(3)}`;
  }
  return d + "Z";
}

/** Rough torn-paper rectangle in a w x h viewBox */
export function tornRect(seed: number, w = 400, h = 200, j = 7): string {
  const r = rng(seed);
  const pts: string[] = [];
  const step = 16;
  const jit = () => (r() - 0.5) * 2 * j;
  for (let x = 0; x <= w; x += step) pts.push(`${x},${(j + jit()).toFixed(1)}`);
  for (let y = 0; y <= h; y += step * 1.4) pts.push(`${(w - j + jit()).toFixed(1)},${y}`);
  for (let x = w; x >= 0; x -= step) pts.push(`${x},${(h - j + jit() * 1.3).toFixed(1)}`);
  for (let y = h; y >= 0; y -= step * 1.4) pts.push(`${(j + jit()).toFixed(1)},${y}`);
  return "M" + pts.join(" L") + "Z";
}
