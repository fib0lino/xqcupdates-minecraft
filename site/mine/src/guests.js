/* Everyone on the tree without a skin of their own: a plain player in a sweater the colour of their photo,
   who just stands, crosses their arms or sits somewhere in the village. */

// What they do: one of three poses
const up = "idle", arms = "crossed", sit = "sit";
/* Free places as [x, z, pose, on a roof], spread all over the village. The front belongs to the crew. */
const WIDE = [
  // On the roofs
  [58.3, 31.4, sit, true], [42.2, 43.4, sit, true], [43.6, 38.4, up, true], [63, 28, arms, true], [66, 26.6, sit, true], [110.6, 32.4, sit, true],
  // Up the hills at the back
  [69, 23.8, up], [73, 21.4, sit], [76.6, 24.4, arms], [70.4, 18.4, arms], [75.8, 17.5, sit], [50.6, 27, sit], [54, 29.4, up], [106.4, 23.4, sit],
  // Around the houses
  [49.4, 35.6, arms], [53.4, 33.8, sit], [49.2, 43.2, sit], [56, 37.4, up], [60.2, 36.2, sit], [68.6, 33.6, sit], [71.6, 35.8, arms], [61.4, 42.8, sit], [70.2, 42.4, up], [48, 47.4, sit],
  // Left of the tree, then right of it
  [73.2, 30.4, up], [74, 38.6, arms], [74.4, 43.4, sit], [76.4, 46.8, up], [101.8, 50.2, arms], [104.6, 48.6, sit], [102.4, 45.4, up], [104, 41.2, sit], [103.8, 36, arms],
];
// On a tall window: at both sides of the tree, up the hills, and under its branches behind the crew
const TALL = [
  [74.3, 47, up], [77, 50, sit], [74.6, 43, arms], [72.8, 39, sit], [74.2, 35, up], [71.8, 31.5, arms], [74.4, 28, sit], [70.6, 25, up], [75.4, 24, arms], [72.8, 21.5, sit], [70.4, 18.4, up], [75.8, 17.5, sit],
  [101.8, 49.6, arms], [104, 46.8, sit], [102.2, 44, up], [104, 40.5, arms], [103.6, 36, sit],
  [76.6, 52.6, arms], [80.2, 52.6, up], [82.4, 52.6, sit], [84.6, 52.6, sit], [86.8, 52.6, sit], [89, 52.6, arms], [91.2, 52.6, sit], [93.4, 52.6, up], [95.6, 52.4, sit], [97.8, 52.6, arms], [100.4, 52.6, sit], [102.6, 52.6, up],
  [80.6, 55.9, sit], [86, 56.1, sit], [92.6, 56, sit], [98, 56, sit],
];

/** What the next one to arrive does, and where. Each lands far from the one before. */
export function spot(n) {
  const [x, z, act, roof = false] = WIDE[(n * 13 + 6) % WIDE.length], [tx, tz, tallAct] = TALL[(n * 13 + 6) % TALL.length];
  return { at: [x, z], tall: [tx, tz], roof, act, tallAct };
}

const SKIN = ["#f2c9a5", "#e0ac7e", "#c68a5c", "#96623c", "#6b4329"], HAIR = ["#2b1d14", "#4d321d", "#7a4c24", "#b98a45", "#1c1c22", "#8a3f22"], LEGS = ["#2f3b5c", "#3a3a40", "#4a3a2c", "#2c4637"];

// The colour that stands out in a photo, as [hue, saturation, lightness].
function colourOf(photo) {
  const c = document.createElement("canvas");
  c.width = c.height = 16;
  const ctx = c.getContext("2d", { willReadFrequently: true }), votes = Array.from({ length: 12 }, () => [0, 0, 0, 0]);
  ctx.drawImage(photo, 0, 0, 16, 16);
  const { data } = ctx.getImageData(0, 0, 16, 16);
  let light = 0;
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i] / 255, data[i + 1] / 255, data[i + 2] / 255], hi = Math.max(r, g, b), d = hi - Math.min(r, g, b);
    light += hi / 256;
    if (d < .12) continue;
    const h = (hi === r ? (g - b) / d + 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) % 6 * 60, v = votes[Math.floor(h / 30) % 12];
    v[0] += d; v[1] += (h % 30) * d; v[2] += d / hi * d;
  }
  const best = votes.reduce((a, v, i) => (v[0] > a[0] ? [v[0], i * 30 + v[1] / v[0], v[2] / v[0]] : a), [0]);
  return best[0] > 5 ? [best[1], 35 + best[2] * 35, 40] : [220, 6, 25 + light * 50]; // a grey photo gives a grey sweater
}

/** A 64 by 64 skin: sweater, trousers, boots and the hat everyone in the village wears. */
export function plainSkin(name, photo) {
  let seed = 7;
  for (const ch of name) seed = (seed * 31 + ch.codePointAt(0)) % 2147483647;
  const next = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, pick = (list) => list[Math.floor(next() * list.length)];
  next();
  let colour = [355, 60, 38];
  try { colour = colourOf(photo); } catch { /* no photo to look at: a red one */ }
  const [h, sat, l] = colour, wool = `hsl(${h} ${sat}% ${l}%)`, knit = l > 55 ? "#b3313a" : "#f1ede2", skin = pick(SKIN), hair = pick(HAIR), legs = pick(LEGS), long = next() < .4, beard = !long && next() < .35;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  const box = (color, x, y, w, t) => { ctx.fillStyle = color; ctx.fillRect(x, y, w, t); };
  // Head
  box(skin, 0, 8, 32, 8); box(skin, 16, 0, 8, 8); box(hair, 8, 0, 8, 8);
  box(hair, 0, 8, 32, 3); box(hair, 24, 8, 8, long ? 8 : 6); box(hair, 0, 11, 5, long ? 5 : 1); box(hair, 19, 11, 5, long ? 5 : 1);
  if (long) { box(hair, 8, 11, 1, 4); box(hair, 15, 11, 1, 4); }
  if (beard) { box(hair, 8, 14, 8, 2); box(hair, 6, 13, 2, 3); box(hair, 16, 13, 2, 3); }
  for (const [white, iris] of [[9, 10], [14, 13]]) { box("#fff", white, 12, 1, 1); box("#2b2f4a", iris, 12, 1, 1); }
  box("#8c4a3c", 11, 14, 2, 1);
  // Body and arms, with a knitted band across the chest
  const knitted = (x, y, w) => { box(wool, x, y, w, 12); box(knit, x, y + 3, w, 1); for (let i = 0; i < w; i += 2) box(knit, x + i, y + 5, 1, 1); box(knit, x, y + 7, w, 1); };
  box(wool, 20, 16, 16, 4); knitted(16, 20, 24); box("#2a211b", 16, 31, 24, 1);
  for (const [x, y] of [[40, 16], [32, 48]]) { box(wool, x + 4, y, 4, 4); box(skin, x + 8, y, 4, 4); knitted(x, y + 4, 16); box(skin, x, y + 14, 16, 2); }
  for (const [x, y] of [[0, 16], [16, 48]]) { box(legs, x + 4, y, 4, 4); box("#1d1815", x + 8, y, 4, 4); box(legs, x, y + 4, 16, 12); box("#3b2a20", x, y + 13, 16, 3); }
  // Hat
  box("#c3202c", 40, 0, 8, 8); box("#fff", 43, 3, 2, 2); box("#c3202c", 32, 8, 32, 2); box("#f4f1ea", 32, 10, 32, 1);
  // A little grain, like any skin drawn by hand
  const all = ctx.getImageData(0, 0, 64, 64);
  for (let i = 0; i < all.data.length; i += 4) { const k = .93 + next() * .12; for (let n = 0; n < 3; n += 1) all.data[i + n] *= k; }
  ctx.putImageData(all, 0, 0);
  return c;
}
