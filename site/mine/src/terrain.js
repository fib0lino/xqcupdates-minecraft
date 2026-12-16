/* The hero's block world: a snowy village above, a cut-open underground below.
   Pure data: blocks, Minecraft-style light, and mesh building. No three.js here. */

export const SX = 132, SY = 90, SZ = 60;
export const GROUND = 46; // grass level in front
export const FRONT = SZ - 1;
// The big Christmas tree: where it stands, and how wide it is k blocks above the snow.
export const TREE = { x: 88, z: 38, tall: 27 };
export const treeRadius = (k) => k < 3 || k > TREE.tall ? 0 : (TREE.tall - k) * .46 + ((TREE.tall - k) % 5) * .45 + 1;

// name: [side tile, top tile, bottom tile, light, name used by the mining game, box]
export const KINDS = [
  null,
  ["snow", 0, 0, 0, 0, "snow"],
  ["snowgrass", 1, 0, 2, 0, "snowgrass"],
  ["dirt", 2, 2, 2, 0, "dirt"],
  ["stone", 3, 3, 3, 0, "stone"],
  ["deepslate", 4, 4, 4, 0, "deepslate"],
  ["bedrock", 5, 5, 5, 0, "bedrock"],
  ["coal", 6, 6, 6, 0, "coal"],
  ["iron", 7, 7, 7, 0, "iron"],
  ["gold", 8, 8, 8, 0, "gold"],
  ["redstone", 9, 9, 9, 3, "redstone"],
  ["lapis", 10, 10, 10, 0, "lapis"],
  ["emerald", 11, 11, 11, 0, "emerald"],
  ["diamond", 12, 12, 12, 0, "diamond"],
  ["deep_diamond", 13, 13, 13, 0, "deep_diamond"],
  ["deep_redstone", 14, 14, 14, 3, "deep_redstone"],
  ["deep_gold", 15, 15, 15, 0, "deep_gold"],
  ["log", 16, 17, 17, 0, "wood"],
  ["planks", 18, 18, 18, 0, "wood"],
  ["leaves", 19, 19, 19, 0, "leaves"],
  ["bulb_red", 20, 20, 20, 9, "lights"],
  ["bulb_gold", 21, 21, 21, 10, "lights"],
  ["bulb_blue", 22, 22, 22, 8, "lights"],
  ["ice", 23, 23, 23, 0, "ice"],
  ["cobble", 24, 24, 24, 0, "stone"],
  ["bricks", 25, 25, 25, 0, "stone"],
  ["window", 26, 18, 18, 13, "wood"],
  ["present", 27, 27, 27, 0, "present"],
  ["glowstone", 28, 28, 28, 15, "lights"],
  ["lantern", 29, 29, 29, 14, "lights", [5, 0, 5, 11, 9, 11]],
  ["gold_block", 30, 30, 30, 12, "gold"],
  ["red", 31, 31, 31, 0, "snow"],
  ["white", 32, 32, 32, 0, "snow"],
  ["deep_lapis", 34, 34, 34, 0, "deep_lapis"],
  ["amethyst", 35, 35, 35, 5, "stone"],
  ["post", 16, 16, 16, 0, "wood", [6, 0, 6, 10, 16, 10]],
  ["layer", 0, 0, 0, 0, "snow", [0, 0, 0, 16, 2, 16]],
  ["path", 36, 36, 36, 0, "stone"],
];
const ID = Object.fromEntries(KINDS.map((k, i) => [k ? k[0] : "air", i]));
const OPAQUE = KINDS.map((k) => Boolean(k) && !k[6] && !/leaves|bulb/.test(k[0]));
const FULL = KINDS.map((k) => Boolean(k) && !k[6]);

const hash = (a, b, c = 0) => {
  let h = 91733 ^ Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(c, 2147483629);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = Math.imul(h ^ (h >>> 16), 2246822519);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
};
const smooth = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;
function noise2(x, y, s) {
  const X = Math.floor(x), Y = Math.floor(y), u = smooth(x - X), v = smooth(y - Y);
  return mix(mix(hash(X, Y, s), hash(X + 1, Y, s), u), mix(hash(X, Y + 1, s), hash(X + 1, Y + 1, s), u), v);
}
function noise3(x, y, z, s) {
  const Z = Math.floor(z), w = smooth(z - Z);
  return mix(noise2(x, y, s + Z * 17), noise2(x, y, s + (Z + 1) * 17), w);
}

export class Terrain {
  /** change: last edits to the blocks, before the light is worked out. */
  constructor(change) {
    this.blocks = new Uint8Array(SX * SY * SZ);
    this.sky = new Uint8Array(SX * SY * SZ);
    this.glow = new Uint8Array(SX * SY * SZ);
    this.generate();
    change?.(this);
    this.light();
  }
  i(x, y, z) { return x + SX * (z + SZ * y); }
  inside(x, y, z) { return x >= 0 && y >= 0 && z >= 0 && x < SX && y < SY && z < SZ; }
  get(x, y, z) { return this.inside(x, y, z) ? this.blocks[this.i(x, y, z)] : 0; }
  set(x, y, z, name) { if (this.inside(x, y, z)) this.blocks[this.i(x, y, z)] = ID[name]; }
  ground(x, z) { for (let y = SY - 1; y >= 0; y -= 1) if (/snow$|snowgrass|dirt|stone|path|ice/.test(KINDS[this.get(x, y, z)]?.[0] || "")) return y; return 0; }
  top(x, z) { for (let y = SY - 1; y >= 0; y -= 1) if (FULL[this.get(x, y, z)]) return y; return 0; }

  generate() {
    const height = [];
    for (let z = 0; z < SZ; z += 1) for (let x = 0; x < SX; x += 1) {
      const back = Math.max(0, (30 - z) / 30);               // hills rise behind the village
      const side = Math.abs(x - SX / 2) / (SX / 2);
      let h = GROUND + noise2(x / 13, z / 13, 1) * 2.2 - .8;
      h += back ** 1.4 * (9 + noise2(x / 10, z / 10, 2) * 15);
      h += Math.max(0, side - .5) ** 1.3 * (10 + noise2(x / 8, z / 8, 3) * 12) * Math.min(1, (SZ + 8 - z) / 26);
      height[x + z * SX] = Math.round(h);
    }
    for (let z = 0; z < SZ; z += 1) for (let x = 0; x < SX; x += 1) {
      const h = height[x + z * SX];
      for (let y = 0; y <= h; y += 1) {
        let name = "stone";
        const under = h - y;
        if (y === 0) name = "bedrock";
        else if (under === 0) name = h > GROUND + 13 ? "snow" : "snowgrass";
        else if (under <= 2 + hash(x, z, 4) * 2) name = "dirt";
        else {
          const deep = false; // deepslate starts further down, on the page itself
          name = deep ? "deepslate" : "stone";
          const r = hash(x >> 1, y >> 1, (z >> 1) + 500), fill = hash(x, y, z + 900) < .62;
          if (fill) {
            if (r < .028) name = deep ? "deep_redstone" : "coal";
            else if (r < .055) name = deep ? "deep_gold" : "iron";
            else if (r < .066) name = deep ? "deep_lapis" : "lapis";
            else if (deep && r < .085) name = "deep_diamond";
            else if (r < .071) name = "emerald";
            else if (r < .08 && y < 24) name = "diamond";
          }
          // Caves, opened towards the viewer.
          const c = noise3(x / 11, y / 6.5, z / 10, 40);
          if (under > 5 && y > 3 && c > .655) name = "air";
        }
        this.set(x, y, z, name);
      }
    }
    // Two big rooms on the cut face, so the way down has something to see.
    this.cave(90, 30, 57, 11, 5, 13);
    this.cave(66, 17, 57, 13, 6, 15);
    for (const [x, y, z] of [[84, 26, 55], [95, 26, 52], [89, 26, 48], [59, 12, 55], [72, 12, 54], [66, 12, 47], [64, 12, 57]]) {
      let f = y + 4;
      while (f > 1 && !FULL[this.get(x, f, z)]) f -= 1;
      this.set(x, f + 1, z, "lantern");
    }
    for (let i = 0; i < 90; i += 1) { // ores and crystals on the room walls
      const x = 52 + Math.floor(hash(i, 1) * 28), y = 9 + Math.floor(hash(i, 2) * 16), z = 38 + Math.floor(hash(i, 3) * 20);
      if (/stone|deepslate/.test(KINDS[this.get(x, y, z)]?.[0] || "")) this.set(x, y, z, i % 4 ? (i % 3 ? "amethyst" : "diamond") : "redstone");
    }

    this.house(36, 35, 11, 8);
    this.house(57, 23, 9, 8);
    this.house(110, 24, 10, 8);
    this.bigTree(TREE.x, TREE.z);
    for (const [x, z] of [[10, 44], [16, 30], [5, 33], [20, 20], [34, 14], [52, 11], [72, 15], [82, 12], [121, 44], [66, 20], [126, 28], [24, 40], [104, 30], [113, 50], [108, 44], [12, 52], [3, 50], [92, 14], [60, 6], [44, 8], [27, 9], [14, 12], [108, 18], [31, 47], [116, 10], [104, 8]]) this.tree(x, z);
    // Path with lamp posts from the houses to the tree
    for (let x = 30; x < 77; x += 1) {
      const z = Math.round(46 - Math.sin((x - 30) / 10) * 2 - Math.max(0, x - 46) * .45);
      for (let w = 0; w < 2; w += 1) this.set(x, this.ground(x, z + w), z + w, "path");
      if (x % 8 === 1) this.lamp(x, z - 2);
    }
    for (const [x, z] of [[8, 48], [74, 55], [106, 53]]) this.lamp(x, z);
    for (const [x, z] of [[75, 53], [76, 54], [78, 52], [81, 55], [85, 54], [86, 55], [91, 54], [94, 55], [95, 53], [99, 52]]) this.set(x, this.ground(x, z) + 1, z, "present");
    // Thin snow on top of everything open to the sky
    for (let z = 0; z < SZ; z += 1) for (let x = 0; x < SX; x += 1) {
      const y = this.top(x, z), name = KINDS[this.get(x, y, z)]?.[0];
      if (/^(planks|log|cobble|bricks)$/.test(name) || (/leaves|bulb/.test(name) && hash(x, z, 77) < .72)) this.set(x, y + 1, z, "layer");
    }
  }
  cave(cx, cy, cz, rx, ry, rz) {
    for (let y = cy - ry; y <= cy + ry; y += 1) for (let z = cz - rz; z < SZ; z += 1) for (let x = cx - rx; x <= cx + rx; x += 1) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2;
      if (d + noise3(x / 4, y / 4, z / 4, 60) * .55 < 1.05 && y > cy - ry + 1) this.set(x, y, z, "air");
    }
  }
  tree(x, z) {
    const base = this.top(x, z), tall = 7 + Math.floor(hash(x, z, 8) * 5);
    if (!/snow/.test(KINDS[this.get(x, base, z)]?.[0])) return;
    for (let y = 1; y < tall; y += 1) this.set(x, base + y, z, "log");
    for (let y = 2; y <= tall + 1; y += 1) {
      const left = tall + 1 - y, r = left === 0 ? 0 : Math.min(3, (left % 2 ? 1 : 2) + (left > 5 ? 1 : 0));
      for (let dz = -r; dz <= r; dz += 1) for (let dx = -r; dx <= r; dx += 1) {
        if (r && Math.abs(dx) === r && Math.abs(dz) === r) continue;
        if (!this.get(x + dx, base + y, z + dz)) this.set(x + dx, base + y, z + dz, "leaves");
      }
    }
  }
  bigTree(x, z) {
    const base = this.ground(x, z), tall = TREE.tall;
    this.treeBase = base;
    for (let y = 1; y < tall; y += 1) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) this.set(x + a, base + y, z + b, "log");
    for (let y = 3; y <= tall; y += 1) {
      const r = treeRadius(y);
      for (let dz = -16; dz <= 17; dz += 1) for (let dx = -16; dx <= 17; dx += 1) {
        const d = Math.hypot(dx - .5, dz - .5);
        if (d > r || d < r - 4.5 || this.get(x + dx, base + y, z + dz) === ID.log) continue;
        // A string of lights winds around it from top to bottom.
        const turn = Math.atan2(dz - .5, dx - .5) / Math.PI / 2 + y / 6.5, on = d > r - 1.05 && turn - Math.floor(turn) < .17;
        const k = hash(dx + 20, y, dz + 20);
        this.set(x + dx, base + y, z + dz, on && k < .85 ? ["bulb_gold", "bulb_red", "bulb_gold", "bulb_blue"][Math.floor(k * 40) % 4] : "leaves");
      }
    }
    const y = base + tall + 1;
    for (const [a, b, c] of [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [-1, 1, 0], [2, 1, 0], [0, 2, 0], [1, 2, 0], [0, 3, 0], [1, 3, 0]]) this.set(x + a, y + b, z + c, "gold_block");
    this.set(x, y + 1, z + 1, "glowstone"); this.set(x + 1, y + 1, z + 1, "glowstone");
  }
  house(x, z, w, d) {
    const base = this.ground(x + (w >> 1), z + d); // level with the doorstep, dug into the hill behind
    for (let dz = -1; dz <= d; dz += 1) for (let dx = -1; dx <= w; dx += 1) {
      for (let y = base + 1; y < base + 14; y += 1) this.set(x + dx, y, z + dz, "air");
      if (dz >= 0 && dz < d && dx >= 0 && dx < w) continue;
      if (this.ground(x + dx, z + dz) >= base) this.set(x + dx, base, z + dz, "snowgrass");
    }
    for (let dz = 0; dz < d; dz += 1) for (let dx = 0; dx < w; dx += 1) {
      for (let y = this.top(x + dx, z + dz); y <= base; y += 1) this.set(x + dx, y, z + dz, "cobble");
      const edge = dx === 0 || dz === 0 || dx === w - 1 || dz === d - 1;
      const corner = (dx === 0 || dx === w - 1) && (dz === 0 || dz === d - 1);
      for (let y = 1; y <= 5; y += 1) {
        const glass = edge && !corner && y >= 2 && y <= 3 && (dz === d - 1 || dz === 0 ? dx % 4 === 2 : dz % 3 === 2);
        this.set(x + dx, base + y, z + dz, !edge ? "air" : corner ? "log" : y === 1 ? "cobble" : glass ? "window" : "planks");
      }
    }
    const door = x + (w >> 1);
    for (let y = 1; y <= 2; y += 1) this.set(door, base + y, z + d - 1, "air");
    this.set(door, base + 1, z + d - 3, "lantern");
    for (let dx = -1; dx <= w; dx += 1) {
      const rise = Math.min(dx + 1, w - dx);
      for (let dz = -1; dz <= d; dz += 1) {
        this.set(x + dx, base + 5 + rise, z + dz, "log");
        if (dz > -1 && dz < d && (dz === 0 || dz === d - 1)) for (let y = 6; y < 5 + rise; y += 1) this.set(x + dx, base + y, z + dz, "planks");
      }
    }
    // String lights under the front eave, and a chimney
    for (let dx = 0; dx < w; dx += 2) this.set(x + dx, base + 5, z + d, ["bulb_red", "bulb_gold", "bulb_blue"][(dx >> 1) % 3]);
    for (let y = 6; y < 13; y += 1) this.set(x + 2, base + y, z + 2, "bricks");
    (this.smoke ||= []).push([x + 2.5, base + 13.2, z + 2.5]);
  }
  lamp(x, z) {
    const y = this.ground(x, z);
    this.set(x, y + 1, z, "post"); this.set(x, y + 2, z, "post"); this.set(x, y + 3, z, "lantern");
  }

  /** Flood-fills sky light and block light, the way the game does. */
  light() {
    const { blocks, sky, glow } = this;
    sky.fill(0); glow.fill(0);
    const spread = (field, queue) => {
      for (let q = 0; q < queue.length; q += 1) {
        const i = queue[q], level = field[i] - 1;
        if (level <= 0) continue;
        const x = i % SX, z = Math.floor(i / SX) % SZ, y = Math.floor(i / (SX * SZ));
        const go = (j) => { if (!OPAQUE[blocks[j]] && field[j] < level) { field[j] = level; queue.push(j); } };
        if (x > 0) go(i - 1);
        if (x < SX - 1) go(i + 1);
        if (z > 0) go(i - SX);
        if (z < SZ - 1) go(i + SX);
        if (y > 0) go(i - SX * SZ);
        if (y < SY - 1) go(i + SX * SZ);
      }
    };
    const bright = [], lamps = [];
    for (let z = 0; z < SZ; z += 1) for (let x = 0; x < SX; x += 1) {
      for (let y = SY - 1; y >= 0; y -= 1) {
        const i = this.i(x, y, z);
        if (OPAQUE[blocks[i]]) break;
        sky[i] = 15;
        bright.push(i);
      }
    }
    for (let i = 0; i < blocks.length; i += 1) {
      const level = blocks[i] && KINDS[blocks[i]][4];
      if (level) { glow[i] = level; lamps.push(i); }
    }
    spread(sky, bright);
    spread(glow, lamps);
  }

  lightAt(x, y, z) {
    if (z >= SZ) return [y > GROUND - 1 ? 15 : 10, 0]; // the open air in front of the cut
    if (!this.inside(x, y, z)) return [15, 0];
    const i = this.i(x, y, z);
    return [this.sky[i], this.glow[i]];
  }

  /** Faces of one column of chunks, with smooth light and ambient occlusion per corner. */
  mesh(x0, x1, y0, y1) {
    const pos = [], uv = [], lit = [], index = [];
    for (let y = y0; y < y1; y += 1) for (let z = 0; z < SZ; z += 1) for (let x = x0; x < x1; x += 1) {
      const id = this.blocks[this.i(x, y, z)];
      if (!id) continue;
      const kind = KINDS[id], box = kind[6];
      for (const f of FACES) {
        const nx = x + f.n[0], ny = y + f.n[1], nz = z + f.n[2];
        if (ny < 0 || nz < 0 || nx < 0 || nx >= SX) continue;
        const near = this.get(nx, ny, nz);
        if (OPAQUE[near] && !(box && f.n[1] >= 0)) continue;
        if (near === id && !OPAQUE[id] && !box && (f.n[0] + f.n[1] + f.n[2] < 0)) continue;
        const tile = f.n[1] > 0 ? kind[2] : f.n[1] < 0 ? kind[3] : kind[1];
        const first = pos.length / 3, ao = [];
        for (const c of f.c) {
          const b = box || [0, 0, 0, 16, 16, 16];
          pos.push(x + b[c[0] * 3] / 16, y + b[c[1] * 3 + 1] / 16, z + b[c[2] * 3 + 2] / 16);
          const u = (box ? (f.u === 0 ? b[c[0] * 3] : b[c[2] * 3 + 2]) : c[3] * 16), v = box && !f.n[1] ? b[c[1] * 3 + 1] : c[4] * 16;
          uv.push(((tile % 16) * 16 + .02 + u * .9975) / 256, 1 - ((tile >> 4) * 16 + 15.98 - v * .9975) / 256);
          // The two neighbours and the corner around this vertex, one step out from the face.
          const s = [0, 0, 0], t = [0, 0, 0];
          s[f.a] = c[f.a] ? 1 : -1; t[f.b] = c[f.b] ? 1 : -1;
          const A = [nx + s[0], ny + s[1], nz + s[2]], Bn = [nx + t[0], ny + t[1], nz + t[2]], C = [nx + s[0] + t[0], ny + s[1] + t[1], nz + s[2] + t[2]];
          const oa = OPAQUE[this.get(...A)], ob = OPAQUE[this.get(...Bn)], oc = (oa && ob) || OPAQUE[this.get(...C)];
          const here = this.lightAt(nx, ny, nz);
          const around = [here, oa ? here : this.lightAt(...A), ob ? here : this.lightAt(...Bn), oc ? here : this.lightAt(...C)];
          const shade = 1 - (oa + ob + oc) * .2;
          ao.push(shade);
          const self = kind[4] >= 8 ? 15 : 0;
          lit.push(
            around.reduce((n, l) => n + l[0], 0) / 60,
            Math.max(self, around.reduce((n, l) => n + l[1], 0) / 4) / 15,
            shade * f.shade,
          );
        }
        if (ao[0] + ao[2] > ao[1] + ao[3]) index.push(first, first + 1, first + 2, first, first + 2, first + 3);
        else index.push(first + 1, first + 2, first + 3, first + 1, first + 3, first);
      }
    }
    return { pos, uv, lit, index };
  }
}

// corner: x, y, z, u, v. a/b: the two axes lying in the face. The side facing away from the camera is never seen, so it is left out.
const FACES = [
  { n: [0, 1, 0], a: 0, b: 2, u: 0, shade: 1, c: [[0, 1, 1, 0, 0], [1, 1, 1, 1, 0], [1, 1, 0, 1, 1], [0, 1, 0, 0, 1]] },
  { n: [0, -1, 0], a: 0, b: 2, u: 0, shade: .5, c: [[0, 0, 0, 0, 0], [1, 0, 0, 1, 0], [1, 0, 1, 1, 1], [0, 0, 1, 0, 1]] },
  { n: [0, 0, 1], a: 0, b: 1, u: 0, shade: .8, c: [[0, 0, 1, 0, 0], [1, 0, 1, 1, 0], [1, 1, 1, 1, 1], [0, 1, 1, 0, 1]] },
  { n: [1, 0, 0], a: 2, b: 1, u: 2, shade: .6, c: [[1, 0, 1, 0, 0], [1, 0, 0, 1, 0], [1, 1, 0, 1, 1], [1, 1, 1, 0, 1]] },
  { n: [-1, 0, 0], a: 2, b: 1, u: 2, shade: .6, c: [[0, 0, 0, 0, 0], [0, 0, 1, 1, 0], [0, 1, 1, 1, 1], [0, 1, 0, 0, 1]] },
];
