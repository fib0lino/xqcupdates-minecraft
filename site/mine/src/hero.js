/* The opening scene: a real block world you can look around in and mine.
   Scrolling lowers the camera down the cut side of the terrain until it lines up,
   block for block, with the cliff the rest of the page is built on. */
import * as THREE from "three";
import { Terrain, KINDS, SX, SY, SZ, TREE, treeRadius } from "./terrain.js";
import atlasURL from "./tex/atlas.png";
import moonURL from "./tex/moon.png";
import cloudsURL from "./tex/clouds.png";
import crackURL from "./tex/crack.png";
import { blockMaterial, bufferOf, fixed, haloTexture, halosOf, image, pixelTexture, skyOf, Sparks, uniforms } from "./kit.js";
import { createCrew, CREW_NAMES } from "./crew.js";

const B = 48, FOV = 45, TAN = Math.tan(FOV / 2 * Math.PI / 180);
const CX = 16, CY = 8;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

/* ---------- The logo, in blocks ---------- */

const WHITE = [37, 37, 38, 37, 37], TEAL = 39, BLACK = 40, RED = 31, WOOL = 32, YELLOW = 30;
const XQC = [
  ["1110000111", "1111001111", "0111111110", "0011111100", "0001111000", "0001111000", "0011111100", "0111111110", "1111001111", "1110000111"],
  ["0011111100", "0111111110", "1111001111", "1110000111", "1110000111", "1110000111", "1110000111", "1111001111", "0111111111", "0011111011"],
  ["0011111100", "0111111110", "1111001111", "1110000110", "1110000000", "1110000000", "1110000110", "1111001111", "0111111110", "0011111100"],
];
const SMALL = {
  U: ["1001", "1001", "1001", "1001", "1111"], P: ["1111", "1001", "1111", "1000", "1000"], D: ["1110", "1001", "1001", "1001", "1110"],
  A: ["1111", "1001", "1111", "1001", "1001"], T: ["111", "010", "010", "010", "010"], E: ["111", "100", "110", "100", "111"], S: ["1111", "1000", "1111", "0001", "1111"],
  M: ["10001", "11011", "10101", "10001", "10001"], I: ["1", "1", "1", "1", "1"], N: ["1001", "1101", "1011", "1001", "1001"], C: ["1111", "1000", "1000", "1000", "1111"],
  R: ["1110", "1001", "1110", "1010", "1001"], F: ["1111", "1000", "1110", "1000", "1000"], V: ["10001", "10001", "10001", "01010", "00100"], " ": ["0", "0", "0", "0", "0"],
};
const HAT = ["...RRRR...", "..RRRRRR..", ".RRRRRRRR.", "RRRRRRRRR.", "RR.WWWWWWWW", "WW.WWWWWWWW", "WW........."];

/** A small model made of blocks, kept apart from the terrain so it can have its own size. */
class Voxels {
  constructor(snowy = false) { this.cells = new Map(); this.snowy = snowy; }
  get(x, y, z) { return this.cells.get(`${x},${y},${z}`) || 0; }
  put(x, y, z, tile) { this.cells.set(`${x},${y},${z}`, tile); }
  /** Glyphs standing on a black plate one block wider than they are, like the server logo. */
  word(glyphs, gap, tile, depth) {
    const on = new Set(), tall = glyphs[0].length;
    let x = 0;
    for (const rows of glyphs) {
      rows.forEach((row, r) => [...row].forEach((c, i) => { if (c === "1") on.add(`${x + i},${tall - 1 - r}`); }));
      x += rows[0].length + gap;
    }
    for (const key of on) {
      const [a, b] = key.split(",").map(Number);
      for (let z = 1; z <= depth; z += 1) this.put(a, b, z, tile(a, b));
      for (let dx = -1; dx <= 1; dx += 1) for (let dy = -1; dy <= 1; dy += 1) for (let z = 0; z < depth; z += 1) if (!this.get(a + dx, b + dy, z)) this.put(a + dx, b + dy, z, BLACK);
    }
    // Close the holes in the Q and the C with the plate
    const wide = x - gap, outside = new Set(), queue = [[-2, -2]];
    while (queue.length) {
      const [a, b] = queue.pop(), key = `${a},${b}`;
      if (a < -2 || b < -2 || a > wide + 1 || b > tall + 1 || outside.has(key) || this.get(a, b, 0)) continue;
      outside.add(key);
      queue.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]);
    }
    for (let a = 0; a < wide; a += 1) for (let b = 0; b < tall; b += 1) if (!outside.has(`${a},${b}`) && !this.get(a, b, 0)) for (let z = 0; z < depth; z += 1) if (!this.get(a, b, z)) this.put(a, b, z, BLACK);
    this.width = wide; this.tall = tall;
    return this;
  }
  geometry() {
    const pos = [], uv = [], lit = [], index = [];
    const quad = (pts, tile, shade, sky, glow) => {
      const n = pos.length / 3, u = (tile % 16) * 16, v = (tile >> 4) * 16;
      pts.forEach((p, i) => {
        pos.push(...p);
        uv.push((u + (i === 1 || i === 2 ? 15.97 : .03)) / 256, 1 - (v + (i > 1 ? .03 : 15.97)) / 256);
        lit.push(sky, glow, shade);
      });
      index.push(n, n + 1, n + 2, n, n + 2, n + 3);
    };
    for (const [key, tile] of this.cells) {
      const [x, y, z] = key.split(",").map(Number), X = x + 1, Y = y + 1, Z = z + 1;
      const open = !this.get(x, y + 1, z), cap = this.snowy && open && tile !== BLACK;
      if (!this.get(x, y, z + 1)) quad([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], tile, 1, 1, .72);
      if (cap && !this.get(x, y, z + 1)) quad([[x, Y - .26, Z + .05], [X, Y - .26, Z + .05], [X, Y + .14, Z + .05], [x, Y + .14, Z + .05]], 0, 1, 1, .9);
      if (!this.get(x, y, z - 1)) quad([[X, y, z], [x, y, z], [x, Y, z], [X, Y, z]], tile, .7, .6, .3);
      if (open) { const h = cap ? Y + .14 : Y, f = cap ? Z + .05 : Z; quad([[x, h, f], [X, h, f], [X, h, z], [x, h, z]], cap ? 0 : tile, 1, 1, .55); }
      if (!this.get(x, y - 1, z)) quad([[x, y, z], [X, y, z], [X, y, Z], [x, y, Z]], tile, .42, .5, .6);
      if (!this.get(x + 1, y, z)) quad([[X, y, Z], [X, y, z], [X, Y, z], [X, Y, Z]], tile, .6, .6, .4);
      if (!this.get(x - 1, y, z)) quad([[x, y, z], [x, y, Z], [x, Y, Z], [x, Y, z]], tile, .6, .6, .4);
    }
    return bufferOf({ pos, uv, lit, index });
  }
}

/* ---------- The people: every avatar is a glass ornament ---------- */

const ball = new THREE.SphereGeometry(.5, 36, 24);
function ornamentMaterial(phase) {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: null }, focus: { value: 0 }, crack: { value: 0 }, time: uniforms.time, phase: { value: phase }, torch: uniforms.torch, torchOn: uniforms.torchOn },
    vertexShader: `varying vec3 vO; varying vec3 vN; varying vec3 vPos;
      void main() { vO = normal; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vPos = w.xyz;
        // Drawn flat-on from its own centre, so it stays a true circle near the edges of the screen.
        vec4 mid = viewMatrix * modelMatrix[3], v = viewMatrix * w;
        gl_Position = projectionMatrix * vec4(mid.xy + (v.xy - mid.xy), mid.z, 1.0);
        vec4 deep = projectionMatrix * v; gl_Position.z = deep.z / deep.w * gl_Position.w; }`,
    fragmentShader: `uniform sampler2D map; uniform float focus; uniform float crack; uniform float time; uniform float phase; uniform vec3 torch; uniform float torchOn;
      varying vec3 vO; varying vec3 vN; varying vec3 vPos;
      void main() {
        vec3 O = normalize(vO), N = normalize(vN), V = vec3(0.0, 0.0, 1.0);
        // The picture faces forwards, undistorted, inside a metal ring.
        vec3 c = texture2D(map, .5 + O.xy / .94 * .5).rgb;
        float ring = smoothstep(.345, .325, abs(O.z));
        vec3 metal = mix(vec3(.96, .72, .26), vec3(.29, .86, .93), focus);
        c = mix(c, metal, ring);
        float day = .74 + .30 * max(0.0, dot(N, normalize(vec3(-.25, .75, .6))));
        float near = clamp(1.0 - distance(vPos, torch) / 12.0, 0.0, 1.0);
        c *= day * (vec3(1.0) + vec3(.34, .25, .12) * near * near * torchOn + .22 * focus);
        // Glass: a window reflection, a soft lower glow, and a glint that crosses now and then.
        vec3 R = reflect(-V, N);
        c += vec3(1.0, .97, .9) * pow(max(0.0, dot(R, normalize(vec3(-.45, .62, .64)))), 70.0) * .95;
        c += vec3(.55, .70, 1.0) * pow(1.0 - max(0.0, dot(N, V)), 3.0) * .42;
        float run = fract(time * .13 + phase) * 9.0 - 1.5, line = O.x * .8 + O.y * .6;
        c += vec3(1.0) * smoothstep(.16, 0.0, abs(line - run)) * .34;
        c *= 1.0 - crack * .45;
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
}

const GOLD = [1, .82, .4], SNOW = [.75, .85, 1], AQUA = [.35, .9, 1];

/* ---------- The scene ---------- */

async function mount(section) {
  const canvas = section.querySelector("canvas");
  const [atlas, moonImg, cloudImg, crackImg] = await Promise.all([atlasURL, moonURL, cloudsURL, crackURL].map(image));
  await Promise.race([document.fonts.load('32px "Mine"'), new Promise((done) => setTimeout(done, 1500))]).catch(() => {}); // for the name tags
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  // If the graphics card drops out, the picture behind the canvas takes over until it is back.
  canvas.addEventListener("webglcontextlost", () => section.classList.remove("is-ready"));
  canvas.addEventListener("webglcontextrestored", () => section.classList.add("is-ready"));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const clock = { last: 0, time: 0 };
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, .5, 600);

  const terrain = new Terrain();
  const map = pixelTexture(atlas, { mips: 4 });
  const material = blockMaterial(map);
  const chunks = new Map();
  function buildChunk(cx, cy) {
    const key = `${cx},${cy}`, data = terrain.mesh(cx * CX, Math.min(SX, (cx + 1) * CX), cy * CY, Math.min(SY, (cy + 1) * CY));
    const old = chunks.get(key);
    if (old) { old.geometry.dispose(); scene.remove(old); chunks.delete(key); }
    if (!data.index.length) return;
    const mesh = fixed(new THREE.Mesh(bufferOf(data), material));
    chunks.set(key, mesh);
    scene.add(mesh);
  }
  for (let cx = 0; cx * CX < SX; cx += 1) {
    await new Promise((done) => { setTimeout(done); }); // a slice at a time, so the page keeps responding
    for (let cy = 0; cy * CY < SY; cy += 1) buildChunk(cx, cy);
  }

  const { sky, stars, moon, clouds } = skyOf(moonImg, cloudImg), cloudMap = clouds.material.map, haloMap = haloTexture();
  scene.add(sky, stars, moon, clouds);
  let halos = [];
  function buildHalos() {
    halos.forEach((h) => { scene.remove(h); h.geometry.dispose(); h.material.dispose(); });
    halos = halosOf(terrain, haloMap);
    scene.add(...halos);
  }
  buildHalos();

  // Snowfall that wraps around the camera, so a few thousand flakes are enough everywhere
  const flakes = new Float32Array(2600 * 3).map(() => Math.random() * 60);
  const snow = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(flakes, 3)), new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, eye: { value: camera.position }, scale: { value: 900 } }, transparent: true, depthWrite: false,
    vertexShader: `uniform float time; uniform vec3 eye; uniform float scale; varying float a;
      void main() {
        vec3 p = position; float s = fract(position.x * 7.13);
        p.y -= time * (2.2 + s * 1.6); p.x += sin(time * .7 + s * 30.0) * .8 + time * .5;
        p = mod(p - eye, 60.0) - 30.0 + eye + vec3(0.0, 0.0, -24.0);
        a = smoothstep(${"46.0"}, ${"50.0"}, p.y) * .85;
        vec4 v = viewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(scale * (.05 + s * .05) / -v.z, 1.5, 9.0);
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: "varying float a; void main() { if (a < .02) discard; gl_FragColor = vec4(.93, .96, 1.0, a); }",
  }));
  snow.frustumCulled = false;
  if (!reduce.matches) scene.add(snow);

  // Chimney smoke
  const puffs = [];
  const puffGeo = new THREE.PlaneGeometry(1, 1);
  for (const at of terrain.smoke) for (let i = 0; i < 9; i += 1) {
    const m = new THREE.Mesh(puffGeo, new THREE.MeshBasicMaterial({ color: "#8f93a8", transparent: true, depthWrite: false }));
    puffs.push({ m, at, t: i / 9 });
    scene.add(m);
  }

  const spin = (a, b) => WHITE[(a * 7 + b * 13 + ((a * b) >> 1)) % WHITE.length];
  const big = new Voxels(true).word(XQC, 1, spin, 3);
  const small = new Voxels().word([..."UPDATES"].map((c) => SMALL[c]), 1, () => TEAL, 2);
  const server = new Voxels().word([..."MINECRAFT SERVER"].map((c) => SMALL[c]), 1, () => YELLOW, 2);
  const hat = new Voxels();
  HAT.forEach((row, r) => [...row].forEach((c, x) => { if (c !== ".") for (let z = 0; z < (c === "W" ? 5 : 4); z += 1) hat.put(x, HAT.length - 1 - r, z, c === "W" ? WOOL : RED); }));
  const logo = new THREE.Group(), models = [big, small, server, hat];
  for (const m of models) { m.mesh = new THREE.Mesh(m.geometry(), material); logo.add(m.mesh); }
  small.mesh.scale.setScalar(.52); small.mesh.position.set(big.width - small.width * .52 + .6, -2.3, 3.4);
  const fit = big.width / server.width; // as wide as XQC
  server.mesh.scale.setScalar(fit); server.mesh.position.set(.55, -4 - server.tall * fit, 3.4);
  hat.mesh.scale.setScalar(.62); hat.mesh.position.set(-2.5, 7.9, 1.6); hat.mesh.rotation.z = .24;
  scene.add(logo);

  /* Everyone hangs on the tree as an ornament. Scrolling plays four phases that run into each other:
     they sway, drop to the snow, drift around you on the way down, and settle into the cliff. */
  const ROWS = [1, 2, 4, 5, 6, 7, 7, 8, 8], floor = terrain.treeBase + 1;
  const roster = window.MINE_PEOPLE || { from: "", list: [] };
  const order = roster.list.map((p) => [Math.random(), p]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
  const capGeo = new THREE.BoxGeometry(.24, .15, .24), capMat = new THREE.ShaderMaterial({ // the gold top an ornament hangs from
    vertexShader: "varying vec3 n; void main() { n = normal; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",
    fragmentShader: "varying vec3 n; void main() { gl_FragColor = vec4(vec3(1.0, .80, .30) * (n.y > .5 ? 1.0 : n.z > .5 ? .92 : .6), 1.0); }",
  });
  const wall = order.map(([file, name, player], i) => {
    const mat = ornamentMaterial(i / order.length), mesh = new THREE.Mesh(ball, mat);
    mesh.visible = false;
    scene.add(mesh);
    const who = { name, player, mesh, mat, home: null, r: [0, 1, 2, 3].map(() => Math.random()), born: Infinity, focus: 0, stage: 0, last: new THREE.Vector3(), i, away: 0, slot: null };
    mesh.userData.who = who;
    const img = new Image();
    img.crossOrigin = "anonymous";
    const show = (source) => {
      who.photo = source;
      const t = new THREE.Texture(source);
      t.anisotropy = 8; t.needsUpdate = true;
      mat.uniforms.map.value = t;
      who.born = clock.time + (reduce.matches ? -9 : .15 + Math.random() * 1.1);
    };
    img.onload = () => show(img);
    img.onerror = () => { // offline: a wrapped present holds the place
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const ctx = c.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(atlas, 176, 16, 16, 16, 0, 0, 64, 64);
      show(c);
    };
    img.src = roster.from + file;
    return who;
  });
  // All the gold tops together, each following its ornament
  const caps = new THREE.InstancedMesh(capGeo, capMat, Math.max(1, wall.length)), onTop = new THREE.Matrix4().makeTranslation(0, .54, 0), gone = new THREE.Matrix4().makeScale(0, 0, 0), capAt = new THREE.Matrix4();
  caps.frustumCulled = false;
  scene.add(caps);
  function placeCaps() {
    for (const w of wall) {
      if (w.mesh.visible) w.mesh.updateMatrixWorld();
      caps.setMatrixAt(w.i, w.mesh.visible && w.capped ? capAt.multiplyMatrices(w.mesh.matrixWorld, onTop) : gone);
    }
    caps.instanceMatrix.needsUpdate = true;
  }
  const sway = { x: 0, y: 0 };
  // A place on the side of the tree that faces you, row by row from the top.
  let n = 0;
  ROWS.forEach((count, row) => {
    const k = TREE.tall - 2.6 - row * 2.62;
    for (let i = 0; i < count && n < wall.length; i += 1, n += 1) {
      const w = wall[n], size = 2 + w.r[1] * .45, y = k + (w.r[0] - .5) * .7;
      const wide = Math.max(1, ...[-1, 0, 1].map((d) => treeRadius(Math.round(y + d))));
      const x = count > 1 ? ((i / (count - 1)) * 2 - 1) * Math.min(wide * .86, (count - 1) * 1.62) + (w.r[2] - .5) * .5 : 0;
      const z = Math.sqrt(Math.max(1, (wide + .6) ** 2 - x * x));
      w.home = { x: TREE.x + 1 + x, y: terrain.treeBase + y, z: TREE.z + 1 + z + size * .35, size, turn: Math.atan2(x, z) * .55 };
      w.start = .06 + (k / TREE.tall) * .07 + w.r[2] * .12; // the low ones let go first
    }
  });
  const tag = section.querySelector(".hero-tag"), chat = section.querySelector(".hero-chat");
  let lookedAt = null, star = null, starAge = 0;
  const at3 = new THREE.Vector3(), land = new THREE.Vector3(), drift = new THREE.Vector3(), sparks = new Sparks();
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloMap, color: "#4fdcec", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(sparks.points, aura);
  function moveWall(dt, p, t, hit) {
    const still = reduce.matches;
    // With nobody pointing, the light wanders from person to person.
    starAge += dt;
    if (!still && starAge > 2.6 && p < .03) {
      const seen = wall.filter((w) => w !== star && w.mesh.visible && !w.away && Math.abs(w.ndc?.x ?? 9) < .9 && w.ndc.y < .8 && w.ndc.y > -.8);
      star = seen[Math.floor(Math.random() * seen.length)] || null;
      starAge = 0;
    }
    lookedAt = hit?.who || (p < .03 ? star : null);
    const mix = THREE.MathUtils.lerp, gust = clamp(p / .1), room = camera.position.z - SZ;
    for (const w of wall) {
      if (w.away > 0) { w.away -= dt; if (w.away <= 0) { w.away = 0; w.born = t; } }
      const alive = w.away ? 0 : clamp((t - w.born) / .7);
      w.mesh.visible = alive > 0;
      if (!alive) continue;
      const { home, slot, r } = w, pop = alive === 1 ? 1 : 1 + 2.7 * (alive - 1) ** 3 + 1.7 * (alive - 1) ** 2;
      const down = clamp((p - w.start) / .13), away = clamp((p - w.start - .13) / .22), rest = smooth(clamp((p - .62 - r[0] * .12) / .2));
      w.focus += ((w === lookedAt ? 1 : 0) - w.focus) * (1 - Math.exp(-dt * 10));
      const size = mix(mix(home.size, 2.3, away), slot.size, rest) * pop * (1 + w.focus * mix(.5, .18, rest));

      // 1. Hanging: the wind picks up as you start to scroll.
      const angle = (still ? 0 : Math.sin(t * (1.2 + r[0] * .5) + r[0] * 9)) * (.04 + gust * .13) * (1 - down);
      at3.set(home.x + Math.sin(angle) * home.size * .6, home.y, home.z + w.focus * 1.8);
      // 2. Dropping to the snow.
      if (down) {
        land.set(home.x + (r[3] - .5) * 7, floor + home.size / 2, 55 + r[1] * 3);
        at3.set(mix(at3.x, land.x, down), mix(at3.y, land.y, down * down), mix(at3.z, land.z, Math.sqrt(down)));
      }
      // 3. One bounce, then weightless: a slow ring of ornaments turning around the way down.
      if (away) {
        const turn = w.i * 2.4 + p * 5 + (still ? 0 : t * .14), depth = room * (.12 + .3 * (.5 + .5 * Math.sin(turn)));
        const half = (room - depth) * TAN, layer = (w.i + .5) / wall.length * 2 - 1;
        drift.set(camera.position.x + (.5 - shift) * 2 * half * camera.aspect + Math.cos(turn) * half * camera.aspect * .8,
          camera.position.y + layer * half * .82 + (still ? 0 : Math.sin(t * .8 + r[2] * 9) * .25), SZ + depth + 1.4);
        const out = 1 - (1 - away) ** 3;
        at3.set(mix(land.x, drift.x, smooth(away)), mix(land.y, drift.y, smooth(away)) + Math.sin(Math.PI * Math.sqrt(away)) * (2.5 + r[0] * 3), mix(land.z, drift.z, out));
      }
      // 4. Settling into the rock.
      if (rest) at3.set(mix(at3.x, slot.x, rest), mix(at3.y, slot.y, rest), mix(at3.z, SZ + slot.size * .12 + slot.out * .3, rest));
      w.mesh.position.copy(at3);
      w.mesh.scale.setScalar(Math.max(.001, size));
      const way = r[0] < .5 ? -1 : 1, roll = smooth(clamp(down * .4 + away * .6)) * Math.PI * 2 * way, calm = still ? 0 : Math.sin(t * .7 + r[1] * 9) * .22 * away * (1 - rest);
      w.mesh.rotation.set(roll, home.turn * (1 - down) * (1 - w.focus) + sway.x * .12 * (1 - rest) + rest * Math.PI * 2 * way + calm, angle * 1.6 + calm * .5);
      w.capped = rest < .5;
      w.mat.uniforms.focus.value = w.focus;
      w.ndc = w.mesh.position.clone().project(camera);

      if (!still) {
        const speed = w.last.distanceTo(at3) / Math.max(dt, .004), stage = rest === 1 ? 3 : away ? 2 : down ? 1 : 0;
        if (speed > 5 && speed < 400 && Math.random() < dt * 26) sparks.add(at3.x + (Math.random() - .5) * size * .7, at3.y + (Math.random() - .5) * size * .7, at3.z, 0, .4, 0, Math.random() < .7 ? GOLD : AQUA, .22 + Math.random() * .2, .7 + Math.random() * .6);
        if (w.stage === 1 && stage === 2) sparks.burst(land, 9, 6, SNOW, .26, 12);
        if (w.stage === 2 && stage === 3) sparks.burst(at3, 7, 4, GOLD, .26, 0);
        if (Math.random() < dt * .16) sparks.add(at3.x + (Math.random() - .5) * size * .8, at3.y + size * (.1 + Math.random() * .35), at3.z + size * .5, 0, 0, 0, [1, 1, 1], .5, .6);
        w.stage = stage;
      }
      w.last.copy(at3);
    }
    if (!still) sparks.step(dt);
    const lit = lookedAt?.mesh.visible ? lookedAt : null;
    aura.visible = Boolean(lit);
    if (lit) { aura.position.copy(lit.mesh.position); aura.position.z -= .4; aura.scale.setScalar(lit.mesh.scale.x * 2.6); aura.material.opacity = lit.focus * (.75 + Math.sin(t * 4) * .1); }
    // The name floats over whoever is lit, like it does in the game.
    const named = lookedAt && lookedAt.mesh.visible && lookedAt.focus > .4 ? lookedAt : null;
    tag.hidden = !named;
    if (named) {
      if (tag.textContent !== named.name) tag.textContent = named.name;
      const at = named.mesh.position.clone();
      const low = (1 - named.ndc.y) / 2 * H < 190; // the top row would hide its name behind the menu
      at.y += named.mesh.scale.x * (low ? -.35 : .7); at.z += named.mesh.scale.x * .5;
      at.project(camera);
      tag.style.translate = `calc(${Math.round((at.x + 1) / 2 * W)}px - 50%) calc(${Math.round((1 - at.y) / 2 * H)}px - 100%)`;
    }
  }
  function greet(name) {
    const line = document.createElement("p");
    line.textContent = `${name} joined the game`;
    chat.append(line);
    while (chat.children.length > 5) chat.firstChild.remove();
    setTimeout(() => line.classList.add("is-out"), 4200);
    setTimeout(() => line.remove(), 5000);
  }
  // Breaking someone's ornament lets them in: the village is empty until then. The ornament grows back.
  function letIn(who) {
    greet(who.player);
    crew.join(who.player, who.photo).catch((error) => console.warn(`${who.player} could not join:`, error));
    who.away = 3.5;
    who.mat.uniforms.crack.value = 0;
  }
  // Places on the cliff for everyone who fits, each on whole blocks.
  function findSlots(left) {
    const cols = Math.floor(W / B), rows = Math.floor(H / B), used = new Set();
    let seed = 7;
    const next = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (const w of wall) {
      const size = w.r[3] > .72 && cols > 20 ? 3 : 2;
      w.slot = { x: left + next() * cols, y: -9, size, out: .5 };
      for (let tries = 0; tries < 60; tries += 1) {
        const x = Math.floor(next() * (cols - size + 1)), y = Math.floor(next() * (rows - size));
        const cells = [];
        for (let a = 0; a < size; a += 1) for (let b = 0; b < size; b += 1) cells.push(`${x + a},${y + b}`);
        if (cells.some((c) => used.has(c))) continue;
        cells.forEach((c) => used.add(c));
        w.slot = { x: left + x + size / 2, y: 5 + y + size / 2, size, out: .18 + w.r[0] * .5 };
        break;
      }
    }
  }

  const crew = createCrew({ scene, terrain, camera, sparks, tools: { image, bufferOf, blockMaterial, pixelTexture } });
  let poked = null, cheered = null;

  // Selection outline and cracks
  const outline = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004, 1.004, 1.004)), new THREE.LineBasicMaterial({ color: "#000", transparent: true, opacity: .55 }));
  const crackMap = pixelTexture(crackImg);
  crackMap.repeat.set(.1, 1);
  const cracks = new THREE.Mesh(new THREE.BoxGeometry(1.003, 1.003, 1.003), new THREE.MeshBasicMaterial({ map: crackMap, transparent: true, opacity: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }));
  outline.visible = cracks.visible = false;
  scene.add(outline, cracks);

  /* ---------- Camera ---------- */

  let W = 1, H = 1, total = 1, start, finish, shift = .5, quality = 1;
  function resize() {
    W = section.clientWidth; H = innerHeight;
    // A whole number of blocks, so the 3D cliff meets the page's cliff without a seam.
    section.style.height = `${Math.round(H * 4.2 / B) * B}px`;
    total = section.offsetHeight - H;
    const dpr = Math.min(devicePixelRatio || 1, 1.75) * quality;
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    snow.material.uniforms.scale.value = sparks.scale.value = H * dpr;
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    // Side by side on a wide window, stacked on a tall one; the tree always fits.
    // The camera always faces the tree head on; the picture is shifted so it stands to the right.
    const tall = camera.aspect < 1, at = tall ? .5 : .715;
    const left = Math.round(TREE.x + 1 - at * W / B), x = left + at * W / B, away = H / B / 2 / TAN;
    shift = at;
    camera.setViewOffset(W, H, (.5 - at) * W, 0, W, H);
    start = { at: new THREE.Vector3(x, tall ? 64 : 62.5, Math.max(tall ? 127 : 91, 52 + 14.5 / (2 * (1 - at) * TAN * camera.aspect))) };
    finish = { at: new THREE.Vector3(x, 5 + H / B / 2, SZ + away) };
    findSlots(left);
    crew.arrange(tall);
    const share = tall ? Math.min(.72, .42 * H / W) : Math.min(.32, 700 / W), size = share * 2 * 30 * TAN * camera.aspect / (big.width + 2);
    const fx = tall ? .5 : .25, fy = tall ? .19 : .37;
    logo.scale.setScalar(size);
    logo.position.set(x + (fx - at) * 2 * 30 * TAN * camera.aspect - big.width * size / 2, start.at.y + (1 - fy * 2) * 30 * TAN - big.tall * size / 2, start.at.z - 30 - 3 * size);
    const unit = H / (2 * 30 * TAN) * size;
    section.style.setProperty("--menu-x", `${fx * W}px`);
    section.style.setProperty("--menu-y", `${fy * H + (big.tall / 2 + 8.4) * unit}px`);
    place(0);
  }
  const look = new THREE.Vector3();
  function place(p) {
    // One straight ride down, from the tree to the rock.
    const drop = smooth(clamp(p / .94) ** 1.4);
    camera.position.lerpVectors(start.at, finish.at, drop);
    look.set(camera.position.x, camera.position.y, 0);
    const free = 1 - drop;
    camera.position.x += sway.x * 2.2 * free;
    camera.position.y -= sway.y * 1.2 * free;
    camera.lookAt(look);
  }

  /* ---------- Pointing and mining ---------- */

  const mouse = { x: 0, y: 0, in: false };
  const ray = new THREE.Raycaster();
  function walk(origin, dir, far, get) { // grid traversal: the first block along a ray
    const p = [Math.floor(origin.x), Math.floor(origin.y), Math.floor(origin.z)], d = [dir.x, dir.y, dir.z], o = [origin.x, origin.y, origin.z];
    const step = d.map(Math.sign), delta = d.map((v) => Math.abs(1 / v)), next = d.map((v, i) => (v > 0 ? p[i] + 1 - o[i] : o[i] - p[i]) * delta[i]);
    for (let t = 0; t < far;) {
      const a = next[0] < next[1] ? (next[0] < next[2] ? 0 : 2) : next[1] < next[2] ? 1 : 2;
      t = next[a]; next[a] += delta[a]; p[a] += step[a];
      const id = get(...p);
      if (id) return { x: p[0], y: p[1], z: p[2], id, t };
    }
    return null;
  }
  function aim() {
    if (!mouse.in) return null;
    ray.setFromCamera(new THREE.Vector2(mouse.x / W * 2 - 1, 1 - mouse.y / H * 2), camera);
    const { origin, direction } = ray.ray;
    let best = null;
    const keep = (hit) => { if (hit && (!best || hit.t < best.t)) best = { ...hit, point: origin.clone().addScaledVector(direction, hit.t) }; };
    const block = walk(origin, direction, 150, (x, y, z) => terrain.get(x, y, z));
    if (block) keep({ ...block, name: KINDS[block.id][5] });
    for (const model of models) {
      const back = model.mesh.matrixWorld.clone().invert(), o = origin.clone().applyMatrix4(back);
      const d = direction.clone().transformDirection(back), s = logo.scale.x * model.mesh.scale.x;
      const cell = walk(o, d, 80 / s, (x, y, z) => model.get(x, y, z));
      if (cell) keep({ ...cell, t: cell.t * s, model, name: "snow" });
    }
    const face = ray.intersectObjects(wall.filter((w) => w.mesh.visible).map((w) => w.mesh), false)[0];
    if (face) keep({ x: 0, y: 0, z: 0, t: face.distance, who: face.object.userData.who, name: "snow" });
    return best;
  }
  let held = false, target = null, progress = 0, pause = 0, beat = 0, broken = 0;
  const same = (a, b) => a && b && a.x === b.x && a.y === b.y && a.z === b.z && a.model === b.model && a.who === b.who;
  const onScreen = (hit) => {
    const v = hit.who ? hit.point.clone() : new THREE.Vector3(hit.x + .5, hit.y + .5, hit.z + .5);
    const unit = hit.who ? 1 : hit.model ? logo.scale.x * hit.model.mesh.scale.x : 1;
    if (hit.model) v.applyMatrix4(hit.model.mesh.matrixWorld);
    const depth = v.distanceTo(camera.position), size = H / (2 * depth * TAN) * unit;
    v.project(camera);
    return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, size];
  };
  function mine(dt, hit) {
    const game = window.MineGame;
    if (!game || !hit) { progress = 0; return; }
    if (pause > 0) { pause -= dt; return; }
    beat -= dt;
    if (beat <= 0) { beat = .2; game.hit(hit.name, ...onScreen(hit)); }
    const seconds = hit.who ? .55 : game.seconds(hit.name);
    if (!seconds) return;
    progress += dt / seconds;
    if (progress < 1) return;
    game.broke(hit.name, ...onScreen(hit));
    progress = 0; pause = .3; broken += 1;
    if (hit.who) { letIn(hit.who); return; }
    if (hit.model) {
      hit.model.cells.delete(`${hit.x},${hit.y},${hit.z}`);
      hit.model.mesh.geometry.dispose();
      hit.model.mesh.geometry = hit.model.geometry();
      game.earn("minecwaft");
      return;
    }
    const lamp = KINDS[hit.id][4] > 0;
    terrain.set(hit.x, hit.y, hit.z, "air");
    if (KINDS[terrain.get(hit.x, hit.y + 1, hit.z)]?.[0] === "layer") terrain.set(hit.x, hit.y + 1, hit.z, "air");
    terrain.light();
    crew.settle();
    const r = lamp ? 15 : 1;
    for (let cx = Math.floor((hit.x - r) / CX); cx <= Math.floor((hit.x + r) / CX); cx += 1) {
      for (let cy = Math.floor((hit.y - r) / CY); cy <= Math.floor((hit.y + r) / CY); cy += 1) {
        if (cx >= 0 && cy >= 0 && cx * CX < SX && cy * CY < SY) buildChunk(cx, cy);
      }
    }
    if (lamp) buildHalos();
  }

  const overUI = (event) => event.target.closest?.("a, button, .mine-hud");
  addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const r = canvas.getBoundingClientRect();
    mouse.x = event.clientX - r.left; mouse.y = event.clientY - r.top;
    mouse.in = mouse.y >= 0 && mouse.y < r.height && !overUI(event);
    sway.tx = event.clientX / innerWidth * 2 - 1; sway.ty = event.clientY / innerHeight * 2 - 1;
  });
  section.addEventListener("pointerdown", (event) => {
    if (poked && event.button === 0 && !overUI(event)) { cheered = poked; return; }
    if (event.pointerType !== "mouse" || event.button !== 0 || overUI(event) || !window.MineGame?.on()) return;
    held = true; progress = 0; pause = 0; beat = 0;
  });
  section.addEventListener("click", (event) => { // without a mouse there is no mining: a tap breaks an ornament
    if (!event.pointerType || event.pointerType === "mouse" || overUI(event)) return;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((event.clientX - r.left) / W * 2 - 1, 1 - (event.clientY - r.top) / H * 2), camera);
    const who = ray.intersectObjects(wall.filter((w) => w.mesh.visible).map((w) => w.mesh), false)[0]?.object.userData.who;
    if (!who) return;
    if (!reduce.matches) sparks.burst(who.mesh.position, 16, 5, GOLD, .3, 10);
    letIn(who);
  });
  section.addEventListener("mousedown", (event) => { if (!overUI(event)) event.preventDefault(); });
  for (const type of ["pointerup", "pointercancel", "blur"]) addEventListener(type, () => { held = false; progress = 0; });
  document.documentElement.addEventListener("pointerleave", () => { mouse.in = false; });

  /* ---------- Loop ---------- */

  const slow = [];
  let visible = true, running = false, eased = null;
  function frame(now) {
    if (!visible) { running = false; return; }
    requestAnimationFrame(frame);
    const p = clamp((scrollY - section.offsetTop) / total), moving = eased === null || Math.abs(p - eased) > .0003;
    // Fast monitors get every frame while scrolling; the rest of the time about 80 a second is plenty.
    if (!moving && now - clock.last < (reduce.matches && !mouse.in ? 100 : 12)) return;
    const took = now - clock.last, dt = clamp(took / 1000 || .016, 0, .05); // the first frame can be stamped before the clock started
    // Too slow for this graphics card: draw fewer pixels rather than fewer frames.
    if (took < 200) { slow.push(took); if (slow.length > 24) slow.shift(); }
    if (slow.length === 24 && quality > .8 && slow.reduce((a, b) => a + b) / 24 > 21) {
      quality = Math.max(.8, quality * .9); slow.length = 0;
      const dpr = Math.min(devicePixelRatio || 1, 1.75) * quality;
      renderer.setPixelRatio(dpr);
      snow.material.uniforms.scale.value = sparks.scale.value = H * dpr;
    }
    clock.last = now;
    const still = reduce.matches;
    if (!still) clock.time += dt;
    const t = clock.time;
    eased = eased === null || still || Math.abs(p - eased) > .6 ? p : eased + (p - eased) * (1 - Math.exp(-dt * (p === 1 ? 18 : 6)));
    if (Math.abs(p - eased) < .0003) eased = p;
    if (!still) {
      sway.x += ((sway.tx || 0) - sway.x) * (1 - Math.exp(-dt * 3));
      sway.y += ((sway.ty || 0) - sway.y) * (1 - Math.exp(-dt * 3));
    }
    place(eased);
    sky.position.copy(camera.position); stars.position.copy(camera.position);
    moon.position.copy(camera.position).add(new THREE.Vector3(124, 97, -330));
    moon.lookAt(camera.position);
    cloudMap.offset.x = t * .0011;
    snow.material.uniforms.time.value = t;
    uniforms.flicker.value = still ? 1 : 1 + Math.sin(t * 9) * .018 + Math.sin(t * 23.7) * .014;
    for (const puff of puffs) {
      const k = (puff.t + t * .09) % 1;
      puff.m.position.set(puff.at[0] + k * 2.6 + Math.sin(k * 9 + puff.t * 7) * .25, puff.at[1] + k * 7, puff.at[2]);
      puff.m.scale.setScalar(.5 + k * 1.5);
      puff.m.material.opacity = .34 * (1 - k) * Math.min(1, k * 6);
    }

    let hit = aim();
    poked = mouse.in && eased < .2 ? crew.find(ray.ray, hit ? hit.t : 150) : null;
    const seen = hit?.point || null;
    if (poked) hit = null; // people are for waving at, not for mining
    section.style.cursor = poked ? "pointer" : "";
    uniforms.time.value = t;
    moveWall(dt, eased, t, hit);
    placeCaps();
    uniforms.torchOn.value += ((hit ? 1 : 0) - uniforms.torchOn.value) * (1 - Math.exp(-dt * 8));
    if (hit) uniforms.torch.value.lerp(hit.point.clone().addScaledVector(ray.ray.direction, -1.6), 1 - Math.exp(-dt * 14));
    if (held) {
      if (!same(hit, target)) { progress = 0; target = hit; }
      mine(dt, hit);
    }
    const cellular = hit && !hit.who && window.MineGame?.on();
    outline.visible = Boolean(cellular);
    cracks.visible = Boolean(cellular && held && progress > .02);
    for (const w of wall) w.mat.uniforms.crack.value = held && hit?.who === w ? Math.floor(progress * 6) / 6 : 0;
    if (cellular) {
      const home = hit.model ? hit.model.mesh : scene;
      for (const m of [outline, cracks]) {
        if (m.parent !== home) home.add(m);
        m.position.set(hit.x + .5, hit.y + .5, hit.z + .5);
      }
      crackMap.offset.x = Math.min(9, Math.floor(progress * 10)) / 10;
    }
    // Far below the village nobody sees the people, the snowfall or the smoke
    const near = eased < .5;
    if (near !== Boolean(crew.group.parent)) { if (near) scene.add(crew.group, ...puffs.map((puff) => puff.m)); else scene.remove(crew.group, ...puffs.map((puff) => puff.m)); }
    snow.visible = camera.position.y > 14;
    if (near) crew.update(dt, t, { scroll: eased, still, lookAt: seen, poked, cheered, px: 2 * TAN / H, view: { w: W, h: H } });
    cheered = null;
    section.style.setProperty("--p", eased.toFixed(4));
    section.classList.toggle("is-under", eased > .24);
    window.MineGame?.depth(60 + (camera.position.y - finish.at.y) * .4);
    renderer.render(scene, camera);
  }
  const wake = () => { if (visible && !running) { running = true; clock.last = performance.now(); requestAnimationFrame(frame); } };
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }, { rootMargin: "-1px" }).observe(section);
  resize();
  addEventListener("resize", resize);
  wake();
  section.classList.add("is-ready");
  // Used once, to take the still pictures the demos and the fallback are made from.
  const still = (at, to, w, h, hide = []) => {
    const keep = [camera.position.clone(), camera.aspect];
    for (const k of hide) for (const o of { logo: [logo], people: [crew.group], names: crew.people.map((one) => one.tag), wall: [...wall.map((hung) => hung.mesh), caps, sparks.points, aura] }[k]) o.visible = false;
    renderer.setPixelRatio(1); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    if (at) { camera.position.set(...at); camera.lookAt(...to); } else { place(0); camera.updateMatrixWorld(); }
    sky.position.copy(camera.position); stars.position.copy(camera.position);
    moon.position.copy(camera.position).add(new THREE.Vector3(124, 97, -330)); moon.lookAt(camera.position);
    outline.visible = cracks.visible = false; uniforms.torchOn.value = 0;
    renderer.render(scene, camera);
    const url = canvas.toDataURL("image/png");
    camera.position.copy(keep[0]); camera.aspect = keep[1];
    return url;
  };
  const where = (w) => [(w.ndc.x + 1) / 2 * W, (1 - w.ndc.y) / 2 * H];
  const everyone = () => Promise.all(CREW_NAMES.map((name) => crew.join(name))); // for those pictures too
  return { everyone, get broken() { return broken; }, get quality() { return quality; }, still, wall: () => wall.map((w) => ({ name: w.name, up: w.mesh.visible, at: w.ndc && where(w) })) };
}

const section = document.querySelector("[data-hero-world]");
if (section) {
  window.MineHero = mount(section).catch((error) => {
    console.warn("3D opening unavailable, showing the picture instead:", error);
    section.classList.add("no-3d");
  });
}
