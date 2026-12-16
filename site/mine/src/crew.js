/* The crew: real players of the server in their own skins, each with something to do in the village.
   Pose angles follow the game: a negative x rotation swings an arm or a leg forwards. */
import * as THREE from "three";
import { plainSkin, spot } from "./guests.js";
import s8xR from "./tex/crew/8xR.png";
import sBadrinio from "./tex/crew/Badrinio.png";
import sCluft from "./tex/crew/Cluft.png";
import sDrastic from "./tex/crew/Drastic_MC.png";
import sFibo from "./tex/crew/Fibolino.png";
import sFrangona from "./tex/crew/Frangona.png";
import sHog from "./tex/crew/HogSqueezer1ST.png";
import sKcin from "./tex/crew/KcinXavi.png";
import sEden from "./tex/crew/RetakeEden.png";
import sSkibze from "./tex/crew/Skibze.png";
import sTeddy from "./tex/crew/SleepyyTeddy.png";
import sStup from "./tex/crew/stupdity503.png";
import sVeamoth from "./tex/crew/Veamoth.png";
import sXdoda from "./tex/crew/XdodaX.png";
import sZaynom from "./tex/crew/Zaynom.png";

const TAU = Math.PI * 2, { sin, cos, abs, max, min } = Math;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
export const SCALE = 1.8 * .9375 / 16; // blocks per skin pixel; the game uses .9375 / 16
export const TALL = 32 * SCALE;
const FALL = .6, HIGH = 9; // a player who joins drops in: seconds, and from how many blocks up
const LEAP = 1.05, DIP = .22, CHEER = 1.5; // seconds: in the air, bending the knees before, celebrating after
const CYCLE = 24, APART = 1.0; // the best friends' loop, and how far each stands from their middle

/* ---------- What everyone does: each writes the pose it wants right now ---------- */

const wave = (p, t) => { p.rz = -2.65 + sin(t * 9) * .32; p.rx = -.1; p.hz = .1; };
const cheer = (p, t) => { p.y = abs(sin(t * 5)) * .75; p.rz = -2.6 + sin(t * 10) * .2; p.lz = 2.6 - sin(t * 10) * .2; };
export const ACTS = {
  cheer, waveHard: wave,
  wave(p, t) { if (t % 7 < 4.6) wave(p, t); else { p.hz = sin(t * 1.6) * .08; p.roll = sin(t * 1.6) * .03; } },
  dance(p, t) { // arms pump, hips go
    const b = t * 5.2;
    p.y = abs(sin(b)) * .16; p.roll = sin(b) * .1; p.twist = sin(b) * .3; p.hz = -sin(b) * .16;
    p.rx = -1.5 + sin(b) * .9; p.lx = -1.5 - sin(b) * .9; p.rz = .25; p.lz = -.25;
    p.rl = max(0, sin(b)) * -.45; p.ll = max(0, -sin(b)) * -.45;
  },
  idle(p, t) { p.hz = sin(t * .7) * .05; p.roll = sin(t * .5) * .015; p.hy = sin(t * .31) * .2; },
  crossed(p, t) { p.rx = p.lx = -.95; p.rz = .85; p.lz = -.85; p.hx = -.06; p.roll = sin(t * .5) * .015; p.hy = sin(t * .31) * .25; },
  sit(p, t) { p.y = -10 * SCALE; p.rl = -1.45; p.ll = -1.5; p.rx = p.lx = -.35; p.hz = sin(t * .9) * .05; p.hy = sin(t * .31) * .2; },
  flex(p, t) { // shows off one arm, then the other, then both
    const k = t % 8, up = 2.15 + sin(t * 12) * .05;
    p.rz = k < 2.4 || k > 4.8 ? -up : -.25; p.lz = k > 2.4 ? up : .25;
    p.hy = k < 2.4 ? -.7 : k < 4.8 ? .7 : 0; p.look = k < 4.8 ? 0 : 1; p.roll = k < 2.4 ? .06 : k < 4.8 ? -.06 : 0;
  },
  spin(p, t) { // whirls with open arms, then stands there dizzy
    const k = t % 9;
    if (k < 3.4) { p.spin = (k / 3.4) ** 2 * (3 - 2 * k / 3.4) * TAU * 3; p.rz = -1.5; p.lz = 1.5; p.look = 0; } else if (k < 5.6) {
      p.roll = sin(t * 6) * .12 * (5.6 - k) / 2.2; p.hz = sin(t * 6 + 1) * .3 * (5.6 - k) / 2.2; p.rz = -.5; p.lz = .5; p.look = 0;
    } else if (k < 7) cheer(p, t);
  },
  stargaze(p, t, who) { // sitting on the roof, feet dangling
    p.y = -10 * SCALE; p.look = 0;
    p.rl = -1.35 + sin(t * 2.2 + who.phase) * .22; p.ll = -1.35 - sin(t * 2.2 + who.phase) * .22;
    p.hx = -.38 + sin(t * .5 + who.phase) * .12; p.hy = sin(t * .37 + who.phase) * .4; p.lean = -.12; p.rx = .35; p.lx = .35; p.rz = -.2; p.lz = .2;
    if ((t + who.phase * 3) % 11 < 2.6) { p.rx = -2.3; p.rz = -.2; p.hy = 0; } // look, that one
  },
  walk(p, t, who) {
    const { from, to, pace } = who, trip = abs(to - from) / pace, rest = 2.4, k = (t + who.phase) % ((trip + rest) * 2), back = k > trip + rest, u = back ? k - trip - rest : k;
    const going = u < trip, way = (to > from ? 1 : -1) * (back ? -1 : 1), done = clamp(u / trip);
    p.at = from + (to - from) * (back ? 1 - done : done);
    p.yaw = going ? way * 1.35 : 0;
    if (going) { const s = sin(t * pace * 3.1 + who.phase) * .75; p.rx = s; p.lx = -s; p.rl = -s; p.ll = s; p.y = abs(s) * .07; p.look = .35; } else if (u < trip + 1.7) wave(p, t);
  },
  throws(p, t, who, stage) { // a snowball fight that never ends
    const k = (t + (who.side < 0 ? 0 : 2.4)) % 4.8, hit = (t + (who.side < 0 ? 2.4 : 0)) % 4.8; // each throws, then waits for the answer
    const arm = who.side < 0 ? "r" : "l"; // the arm nearest to you throws
    p.yaw = -who.side * 1.3 - who.face; p.look = 0;
    const reach = k < .7 ? -2.7 * smooth(k / .7) : k < .95 ? -2.7 + 2 * smooth((k - .7) / .25) : -.7 * (1 - smooth(clamp((k - .95) / .5)));
    p[`${arm}x`] = reach; p.twist = -who.side * .3 * (k < .7 ? -smooth(k / .7) : k < .95 ? -1 + 2 * smooth((k - .7) / .25) : 1 - smooth(clamp((k - .95) / .5)));
    if (hit > 1.6 && hit < 1.95) { p.lean = -.35; p.hx = -.3; p.rz = -.9; p.lz = .9; } // got me
    stage.ball(who, who[arm], (k - .84) / .76);
  },

  /* Frangona and SleepyyTeddy: hand in hand, a double high five, a long hug, and a nap on a shoulder. */
  friends(p, t, who, stage) {
    const k = t % CYCLE, s = who.side, teddy = s > 0, inner = s < 0 ? "l" : "r", outer = s < 0 ? "r" : "l";
    const inZ = -s, beat = sin(t * 2.4); // inZ: which way an arm leans to reach the friend
    p.x = s * APART; p.look = .35; p.closed = teddy && t % 3.7 < .13; // a blink
    if (k < 5) { // hand in hand, swaying to the same song
      p[`${inner}x`] = beat * .45; p[`${inner}z`] = inZ * .2; p.roll = -beat * .05; p.hz = s * .2; p.look = .15; p.hy = -s * .35;
      p.y = abs(sin(t * 2.4)) * .06;
    } else if (k < 8.4) { // face each other, and up!
      const h = (k - 5.6) * 4.6, up = k > 5.6 ? abs(sin(h)) : 0;
      p.yaw = -s * 1.5; p.look = 0; p.y = up * .85; p.x = s * (APART - .02);
      p.rx = p.lx = k > 5.6 ? -1.75 - up * .5 : -.3; p.hx = -.12; p.rl = -up * .35; p.ll = up * .35;
      if (k > 5.6 && stage.once(who, `five${Math.floor(h / Math.PI + .5)}`) && teddy) stage.clap();
    } else if (k < 14) { // the hug
      // Turned a little outwards and cheek to cheek, so both faces can be seen
      p.yaw = -s * .95; p.x = s * .68; p.look = 0; p.sway = sin(t * 1.7) * .06; p.y = sin(t * 2.6) * .03; p.closed = teddy;
      p[`${inner}x`] = -.5; p[`${inner}z`] = inZ * .35; p[`${outer}x`] = -1.5; p[`${outer}z`] = inZ * .5;
      p.hy = s * .6; p.hz = s * .24; p.hx = .06;
    } else if (k < 21.6) { // sit down in the snow; Teddy is out within seconds
      const asleep = teddy && k > 15.6;
      p.closed = asleep || (teddy && k > 14.9 && k < 15.2);
      p.y = -10 * SCALE; p.x = s * .9; p.rl = -1.45; p.ll = -1.5; p.look = teddy ? 0 : .1; p.yaw = 0;
      p[`${outer}x`] = -.55;
      if (teddy) {
        p.lean = asleep ? .04 + sin(t * 1.5) * .02 : 0; p.roll = asleep ? .13 : 0; p.hz = asleep ? .5 : sin(t * 2) * .1; p.hx = asleep ? .3 : 0; p.rx = -.5; p.lx = -.6;
        if (asleep) stage.every("z", 1.1, () => stage.float(who, 3.5));
      } else { // an arm around a sleepy friend, and a soft pat now and then
        p.lz = 1.25 + (k > 16 ? sin(t * 3) * .07 : 0); p.lx = .3; p.hz = k > 16 ? -.2 : 0; p.hy = k > 17 && k < 19.5 ? .75 : .1; p.hx = .1;
      }
    } else { // up again, and a wave to whoever is watching
      p[`${outer}z`] = s * (2.6 + sin(t * 9) * .3); p[`${inner}z`] = inZ * .2; p.hz = s * .12; p.look = .8; p.y = k < 22.2 ? abs(sin((k - 21.6) * 5.2)) * .35 : 0;
    }
  },
};

/* Players with a skin of their own. Their names match the third column of people.js.
   Where they stand, as [x, z]: on a wide window beside the tree, on a tall one in front of it. */
const CREW = [
  { name: "frangona", skin: sFrangona, act: "friends", side: -1, at: [64.6, 50.4], tall: [89, 57.6], turn: .42 },
  { name: "SleepyyTeddy", skin: sTeddy, act: "friends", side: 1, at: [64.6, 50.4], tall: [89, 57.6], turn: .42 },
  { name: "Drastic_MC", skin: sDrastic, act: "throws", side: -1, at: [53.4, 50.2], tall: [78.4, 57.4] },
  { name: "KcinXavi", skin: sKcin, act: "throws", side: 1, at: [58.9, 50.2], tall: [83.4, 57.4] },
  { name: "Skibze", skin: sSkibze, act: "wave", at: [70, 50], tall: [94.4, 57.4] },
  { name: "stupdity503", skin: sStup, act: "spin", at: [51, 45], tall: [80.9, 54.4] },
  { name: "Veamoth", skin: sVeamoth, act: "wave", at: [57.6, 44.8], tall: [85.8, 54.4] },
  { name: "Fibolino", skin: sFibo, act: "dance", at: [64.4, 44.4], tall: [92, 54.4] },
  { name: "XdodaX", skin: sXdoda, act: "flex", at: [75.2, 46.6], tall: [96, 54.2] },
  { name: "Cluft", skin: sCluft, act: "walk", at: [51.6, 40.6], to: 60.5, pace: 1.7, tall: [99.6, 55] },
  { name: "HogSqueezer1ST", skin: sHog, act: "walk", at: [67.4, 39.8], to: 73.6, pace: 1.5, tall: [89, 54] },
  { name: "RetakeEden", skin: sEden, act: "stargaze", at: [64.5, 31.4], roof: true, tall: [100.4, 57.6] },
  { name: "8xR", skin: s8xR, act: "stargaze", at: [45.5, 43.4], roof: true, tall: [77.6, 55] },
  { name: "Badrinio", skin: sBadrinio, act: "wave", at: [63.4, 34.4], tall: [75.6, 57.2] },
  { name: "Zaynom", skin: sZaynom, act: "wave", at: [99.2, 52.6], tall: [75, 54.2] },
];
const smooth = (v) => v * v * (3 - 2 * v); // 0 to 1, slow at both ends
export const CREW_NAMES = CREW.map((c) => c.name);
export const skinOf = (name) => CREW.find((c) => c.name === name).skin;

/* ---------- The model ---------- */

// One part of a skin with its outer layer, hanging from the point it turns around.
function part(w, h, d, base, over, grow, lift) {
  const pos = [], uv = [], lit = [], index = [];
  const box = ([u, v], g) => {
    const x = w / 2 + g, z = d / 2 + g, y1 = lift + g, y0 = lift - h - g;
    const side = (pts, su, sv, sw, sh, shade) => {
      const n = pos.length / 3;
      pts.forEach((p, i) => { pos.push(...p); lit.push(1, .66, shade); uv.push((su + (i === 1 || i === 2 ? sw - .02 : .02)) / 64, 1 - (sv + (i > 1 ? .02 : sh - .02)) / 64); });
      index.push(n, n + 1, n + 2, n, n + 2, n + 3);
    };
    side([[-x, y0, z], [x, y0, z], [x, y1, z], [-x, y1, z]], u + d, v + d, w, h, .95);
    side([[x, y0, -z], [-x, y0, -z], [-x, y1, -z], [x, y1, -z]], u + d * 2 + w, v + d, w, h, .72);
    side([[-x, y0, -z], [-x, y0, z], [-x, y1, z], [-x, y1, -z]], u, v + d, d, h, .7);
    side([[x, y0, z], [x, y0, -z], [x, y1, -z], [x, y1, z]], u + d + w, v + d, d, h, .7);
    side([[-x, y1, z], [x, y1, z], [x, y1, -z], [-x, y1, -z]], u + d, v, w, d, 1);
    side([[-x, y0, -z], [x, y0, -z], [x, y0, z], [-x, y0, z]], u + d + w, v, w, d, .5);
  };
  box(base, 0); box(over, grow);
  return { pos, uv, lit, index };
}

// Players with three pixel arms leave the fourth column of the arm empty.
function isSlim(img) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  return ctx.getImageData(54, 20, 1, 1).data[3] === 0;
}

// SleepyyTeddy's skin with the eyes shut, for the nap.
export function closedEyes(img) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0);
  for (const x of [9, 13]) { ctx.fillStyle = "#ffcc99"; ctx.fillRect(x, 12, 2, 1); ctx.fillStyle = "#17120e"; ctx.fillRect(x, 13, 2, 1); }
  return c;
}

// One person is one mesh: every corner knows which limb it belongs to, and the limbs' places go to the graphics
// card together. That is one drawing call per person instead of one for each limb.
const LIMBS = `attribute vec3 lit; attribute float limb; uniform mat4 limbs[6];
  centroid varying vec2 vUv; varying vec3 vLit; varying vec3 vPos; varying float vFar;
  void main() {
    vUv = uv; vLit = lit;
    vec4 w = limbs[int(limb + .5)] * vec4(position, 1.0); vPos = w.xyz;
    vec4 v = viewMatrix * w; vFar = -v.z;
    gl_Position = projectionMatrix * v;
  }`;
export function body(img, { bufferOf, blockMaterial, pixelTexture }) {
  const mat = blockMaterial(pixelTexture(img), { side: THREE.DoubleSide, vertexShader: LIMBS }), w = isSlim(img) ? 3 : 4;
  const root = new THREE.Group(), torso = new THREE.Group(), all = { pos: [], uv: [], lit: [], index: [] }, owner = [], limbs = [];
  const add = (to, x, y, ...box) => {
    const limb = new THREE.Group(), piece = part(...box), first = all.pos.length / 3;
    for (const n of piece.index) all.index.push(n + first);
    for (const key of ["pos", "uv", "lit"]) for (const v of piece[key]) all[key].push(v);
    for (let i = 0; i < piece.pos.length / 3; i += 1) owner.push(limbs.length);
    limb.position.set(x, y, 0); to.add(limb); limbs.push(limb);
    return limb;
  };
  torso.position.y = 12; // it leans from the hips
  add(torso, 0, 0, 8, 12, 4, [16, 16], [16, 32], .25, 12);
  const head = add(torso, 0, 12, 8, 8, 8, [0, 0], [32, 0], .5, 8);
  const r = add(torso, -4 - w / 2, 10, w, 12, 4, [40, 16], [40, 32], .25, 2), l = add(torso, 4 + w / 2, 10, w, 12, 4, [32, 48], [48, 48], .25, 2);
  const rl = add(root, -2, 12, 4, 12, 4, [0, 16], [0, 32], .24, 0), ll = add(root, 2, 12, 4, 12, 4, [16, 48], [0, 48], .24, 0);
  const skin = new THREE.Mesh(bufferOf(all), mat);
  skin.geometry.setAttribute("limb", new THREE.Float32BufferAttribute(owner, 1));
  skin.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 16, 0), 30); // arms up and all
  mat.uniforms.limbs = { value: limbs.map((limb) => limb.matrixWorld) };
  skin.onBeforeRender = () => { mat.uniformsNeedUpdate = true; };
  root.add(torso, skin);
  root.scale.setScalar(SCALE);
  return { root, torso, head, r, l, rl, ll, mat };
}

/* ---------- Names, hearts and letters, all pixel drawings ---------- */

export function drawing(w, h, paint) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  paint(c.getContext("2d"));
  const t = new THREE.CanvasTexture(c);
  t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
  return t;
}
export function nameTag(name) {
  const font = '32px "Mine", "Monocraft", monospace', probe = document.createElement("canvas").getContext("2d");
  probe.font = font;
  const w = Math.ceil(probe.measureText(name).width) + 16, h = 44;
  const map = drawing(w, h, (ctx) => {
    ctx.fillStyle = "rgb(0 0 0 / .5)"; ctx.fillRect(0, 0, w, h);
    ctx.font = font; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.fillText(name, 8, h / 2 + 1);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false }));
  s.userData.ratio = w / h;
  s.renderOrder = 6; // above whatever floats up
  return s;
}
export const pixels = (rows, ink) => drawing(rows[0].length * 8, rows.length * 8, (ctx) => rows.forEach((row, y) => [...row].forEach((c, x) => { if (ink[c]) { ctx.fillStyle = ink[c]; ctx.fillRect(x * 8, y * 8, 8, 8); } })));
export const HEART = [".kk...kk.", "krrk.krrk", "krwrkrrrk", "krrrrrrrk", ".krrrrrk.", "..krrrk..", "...krk...", "....k...."];
export const ZED = ["kkkkkkk", "kwwwwwk", "kkkkwwk", ".kkwwkk", "kkwwkk.", "kwwkkkk", "kwwwwwk", "kkkkkkk"];

/* ---------- Everyone together ---------- */

export const REST = { x: 0, y: 0, z: 0, yaw: 0, spin: 0, roll: 0, sway: 0, lean: 0, twist: 0, hx: 0, hy: 0, hz: 0, rx: 0, rz: -.06, lx: 0, lz: .06, rl: 0, ll: 0, look: 1 };
const SNOWY = [.75, .85, 1], GOLDEN = [1, .82, .4];

/** The village starts empty: people only come in through join(). */
export function createCrew({ scene, terrain, camera, sparks, tools }) {
  const group = new THREE.Group();
  scene.add(group);
  const shade = drawing(64, 64, (ctx) => {
    const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 31);
    g.addColorStop(0, "rgb(8 12 40 / .62)"); g.addColorStop(.55, "rgb(8 12 40 / .34)"); g.addColorStop(1, "rgb(8 12 40 / 0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  });
  const shadeGeo = new THREE.PlaneGeometry(2.5, 2.1).rotateX(-Math.PI / 2);
  const people = [], pair = { pos: new THREE.Vector3() }, asked = new Set();
  function create(c, img) {
    const i = people.length, model = body(img, tools), tag = nameTag(c.name), shadow = new THREE.Mesh(shadeGeo, new THREE.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    group.add(model.root, tag, shadow);
    return { ...c, ...model, tag, shadow, phase: c.side ? 0 : i * 1.37, pose: { ...REST }, hy: 0, hx: 0, floor: null, cell: "", glad: 2.2, box: new THREE.Box3(), pos: new THREE.Vector3(), lift: 0, tagAt: null, paused: 0, age: 0, pair, eyes: c.name === "SleepyyTeddy" ? [model.mat.uniforms.map.value, tools.pixelTexture(closedEyes(img))] : null };
  }

  // The letters of a nap, floating up and fading
  const zed = pixels(ZED, { w: "#eef3ff", k: "#27346f" });
  const floats = Array.from({ length: 18 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: zed, transparent: true, depthWrite: false }));
    s.visible = false; s.renderOrder = 5; group.add(s);
    return { s, age: 9, at: new THREE.Vector3(), r: 0 };
  });
  const snowball = new THREE.Mesh(new THREE.BoxGeometry(.42, .42, .42), new THREE.MeshBasicMaterial({ color: "#f4f8ff" }));
  snowball.visible = false;
  group.add(snowball);
  const partner = (w) => people.find((x) => x !== w && x.act === w.act); // of a pair: two friends, two throwers
  const from = new THREE.Vector3(), to = new THREE.Vector3();
  const timers = {};
  const thrown = { by: null, hit: false, start: new THREE.Vector3() };
  let now = 0, flew = false;
  const stage = {
    once(who, key) { if (timers[who.name] === key) return false; timers[who.name] = key; return true; },
    every(key, gap, run) { if (now - (timers[key] ?? -9) < gap) return; timers[key] = now; run(); },
    float(who, up) {
      const f = floats.find((x) => x.age > 2.2);
      if (!f) return;
      f.age = 0; f.r = Math.random();
      f.at.set(who.pos.x + .5, who.pos.y + up, who.pos.z + .7);
    },
    clap() { sparks.burst(from.copy(pair.pos).setY(pair.pos.y + 3.1), 10, 4, GOLDEN, .3, 0); },
    /** u below 0: in the hand. 0 to 1: in the air, from that hand to the other player. */
    ball(who, hand, u) {
      if (u < -.95 || u > 1.1) return;
      if (u < 0) {
        if (who.busy) { thrown.by = null; return; } // not while everyone is jumping
        thrown.by = who.name; thrown.hit = false;
        hand.localToWorld(from.set(0, -10.5, 1.5)); thrown.start.copy(from);
        snowball.position.copy(from); snowball.scale.setScalar(min(1, (u + .95) * 4)); snowball.visible = flew = true;
        return;
      }
      if (thrown.by !== who.name || thrown.hit) return;
      const other = partner(people.find((x) => x.name === who.name));
      to.copy(other.pos).y += TALL * .66; to.x += other.side * -.5;
      if (u >= 1) { thrown.hit = true; sparks.burst(to, 12, 4, SNOWY, .3, 10); return; }
      snowball.position.lerpVectors(thrown.start, to, u); snowball.position.y += sin(u * Math.PI) * .9;
      snowball.rotation.set(u * 5, u * 4, 0); snowball.visible = flew = true;
    },
  };

  let tall = false, guests = 0, party = null;
  const height = (who, x, z) => {
    const X = Math.floor(x), Z = Math.floor(z), cell = `${X},${Z}`;
    if (who.cell !== cell) { who.cell = cell; who.ground = (who.roof && !tall ? terrain.top(X, Z) : terrain.ground(X, Z)) + 1; }
    return who.ground;
  };
  const goal = {}, eye = new THREE.Vector3();
  function stand(w) {
    const [x, z] = tall ? w.tall : w.at;
    w.x = x; w.z = z; w.cell = ""; w.floor = null;
    w.from = tall ? x - .6 : x; w.goal = tall ? x + .6 : w.to;
    w.delay = .8 * clamp((x - (tall ? 75 : 45)) / (tall ? 28 : 58)); // left to right, like a wave
    w.face = w.turn !== undefined && !tall ? w.turn : clamp(Math.atan2((tall ? 89 : 80) - x, 41), -.5, .5);
  }

  return {
    group, people,
    /** Wide or tall window: they stand somewhere else. */
    arrange(isTall) {
      tall = isTall;
      people.forEach(stand);
    },
    /** Loads a player and drops them into the village. Who is already there cheers. */
    async join(name, photo) {
      const c = CREW.find((x) => x.name === name) || { name, guest: true, ...spot(guests) }, here = people.find((x) => x.name === name);
      if (here) { here.glad = 1.5; return; }
      if (asked.has(name)) return;
      asked.add(name);
      if (c.guest) guests += 1;
      const w = create(c, c.guest ? plainSkin(name, photo) : await tools.image(c.skin));
      stand(w);
      people.push(w);
      people.sort((a, b) => Boolean(a.guest) - Boolean(b.guest) || CREW_NAMES.indexOf(a.name) - CREW_NAMES.indexOf(b.name)); // names step over each other in this order
    },
    /** Blocks were mined: whoever stood on them comes down. */
    settle() { for (const w of people) w.cell = ""; },
    /** The person under the pointer, if nothing nearer is in the way. */
    find(ray, far) {
      let best = null;
      for (const w of people) {
        const hit = ray.intersectBox(w.box, eye);
        if (!hit) continue;
        const d = hit.distanceTo(ray.origin);
        if (d < far) { far = d; best = w; }
      }
      return best;
    },
    update(dt, t, { scroll = 0, still: calm, lookAt, poked, cheered, px, view }) {
      now = t; flew = false;
      if (party !== null) party += dt;
      if (party === null ? scroll > .006 : scroll < .003 && party > 4) party = party === null ? 0 : null; // once per trip down
      for (const w of people) {
        const still = calm || w.age === 0, ease = still ? 1 : 1 - Math.exp(-dt * 11); // start in the pose, not on the way to it
        const fall = calm ? 1 : clamp(w.age / FALL), landed = fall === 1 && !w.landed;
        w.age += dt;
        Object.assign(goal, REST);
        goal.at = undefined; goal.closed = false;
        const alone = /^(throws|friends)$/.test(w.act) && !(w.landed && partner(w)?.landed), pals = w.act === "friends" && !alone; // it takes two
        if (pals) pair.since ??= t - 5; // the first thing the friends do together is the high five
        const doing = tall && w.tallAct || w.act, seated = (w.roof && !tall) || doing === "sit";
        const act = ACTS[alone || (tall && doing === "stargaze") ? "wave" : doing];
        if (w.act === "walk" && w.busy) w.paused += dt; // a walk waits until the jumping is over
        act(goal, pals ? t - pair.since : w.side ? t : t + w.phase - w.paused, { ...w, to: w.goal, phase: w.side ? 0 : w.phase, pair, pos: w.pos }, stage);
        if (alone && w.act === "friends") goal.x = w.side * APART; // leaves room for the other one
        if (w.eyes) w.mat.uniforms.map.value = w.eyes[goal.closed ? 1 : 0];
        w.glad = cheered === w ? 1.5 : max(0, w.glad - dt);
        if (!pals) { // the two friends are not to be interrupted
          if (w.glad > 0) { goal.lean = goal.hx = 0; if (!seated) { cheer(goal, t); goal.yaw = 0; } else wave(goal, t); goal.look = 1; } else if (poked === w && w.act !== "walk") { if (!seated) goal.yaw = goal.y = goal.lean = goal.spin = 0; wave(goal, t); goal.look = 1; }
        }
        // Scrolling down sets off one jump that runs through the crowd. It plays in its own time:
        // tied to the scroll position it would freeze in mid-air between two turns of the wheel.
        const since = still || party === null ? -1 : party - w.delay, leap = clamp((since - DIP) / LEAP), air = sin(leap * Math.PI);
        const busy = since > 0 && since < DIP + LEAP + (pals ? .25 : CHEER);
        if (busy) {
          const { at } = goal;
          Object.assign(goal, REST, { at, closed: false, look: leap > 0 && leap < 1 ? 0 : .6 });
          const sat = seated ? 1 - min(1, air * 1.1) : 0; // from sitting to standing and back, within the jump
          goal.y = -10 * SCALE * sat;
          if (pals) { goal.x = w.side * APART; goal.hz = w.side * .16; }
          if (leap === 0) { // bend the knees
            if (!seated) { goal.y = -.14; goal.lean = .22; goal.hx = -.15; }
            goal.rx = goal.lx = .45;
          } else if (leap < 1) {
            if (pals) { goal[w.side < 0 ? "lz" : "rz"] = -w.side * 2.3; goal[w.side < 0 ? "rz" : "lz"] = w.side * 2.4; } // hand in hand, so no spinning
            else { goal.rz = -2.4; goal.lz = 2.4; goal.spin = (leap - sin(leap * TAU) / TAU) * TAU; }
            goal.rl = -.4 * air; goal.ll = .4 * air;
          } else if (!pals) { goal.rz = -2.5 + sin(t * 7 + w.phase) * .22; goal.lz = 2.5 - sin(t * 7 + w.phase) * .22; goal.roll = sin(t * 3.5 + w.phase) * .05; }
          if (sat) { goal.rl = goal.rl * (1 - sat) - 1.35 * sat; goal.ll = goal.ll * (1 - sat) - 1.35 * sat; }
          if (w.leap < 1 && leap === 1) sparks.burst(from.copy(w.pos).setY(w.floor + .2), 10, 4, SNOWY, .3, 12);
        }
        w.busy = busy; w.leap = leap;
        if (!still) { const breath = sin(t * 1.7 + w.phase) * .035; goal.rz -= breath; goal.lz += breath; }
        const q = w.pose;
        for (const k in REST) {
          if (k === "spin") { const d = goal.spin - q.spin; q.spin += Math.atan2(sin(d), cos(d)) * (still ? 1 : 1 - Math.exp(-dt * (w.busy ? 11 : 24))); } // the short way round
          else if (k === "y" || /^(rl|ll)$/.test(k)) q[k] += (goal[k] - q[k]) * (still ? 1 : 1 - Math.exp(-dt * 20));
          else q[k] += (goal[k] - q[k]) * ease;
        }
        const hop = air * (pals ? 1.9 : 1.6 + (w.phase % 1) * .5) + HIGH * (1 - fall * fall);
        // Stand them in the world
        const c = cos(w.face), s = sin(w.face), x = (goal.at ?? w.x) + q.x * c + q.z * s, z = w.z - q.x * s + q.z * c;
        const h = height(w, x, z);
        w.floor = w.floor === null || still ? h : w.floor + (h - w.floor) * (1 - Math.exp(-dt * 10));
        w.pos.set(x, w.floor + q.y + hop, z);
        if (landed) { w.landed = true; if (!calm) sparks.burst(from.copy(w.pos).setY(w.floor + .2), 16, 5, SNOWY, .3, 12); }
        w.root.position.copy(w.pos);
        w.root.rotation.set(0, w.face + q.yaw + q.spin, q.roll + q.sway, "YXZ");
        w.torso.rotation.set(q.lean, q.twist, 0);
        w.r.rotation.set(q.rx, 0, q.rz); w.l.rotation.set(q.lx, 0, q.lz);
        w.rl.rotation.x = q.rl; w.ll.rotation.x = q.ll;
        // Heads follow the pointer, as far as what they are doing lets them
        eye.copy(w.pos).y += TALL * .85;
        const a = lookAt || camera.position, facing = w.face + q.yaw + q.spin;
        let turn = Math.atan2(a.x - eye.x, a.z - eye.z) - facing;
        turn = Math.atan2(sin(turn), cos(turn));
        const nod = clamp(-Math.atan2(a.y - eye.y, Math.hypot(a.x - eye.x, a.z - eye.z)), -.6, .5);
        w.hy += (clamp(turn, -1, 1) * q.look - w.hy) * (still ? 1 : 1 - Math.exp(-dt * 7)); w.hx += (nod * q.look - w.hx) * (still ? 1 : 1 - Math.exp(-dt * 7));
        w.head.rotation.set(clamp(w.hx + q.hx, -1, .8), clamp(w.hy + q.hy, -1.2, 1.2), q.hz, "YXZ");
        w.shadow.position.set(x, w.floor + .03, z);
        w.shadow.material.opacity = clamp(1 - max(0, q.y + hop) * .5, .2, 1);
        // A name keeps its size on screen, like a caption
        const far = camera.position.z - z, unit = far * px, high = unit * (w === poked ? 21 : 17);
        w.tag.scale.set(high * w.tag.userData.ratio, high, 1);
        const base = w.floor + min(0, q.y) + TALL + .55; // without the hops, so names do not trade places in mid-jump
        eye.set(x, base, z + .2).project(camera);
        const pxH = high / unit, X = eye.x * view.w / 2, Y = eye.y * view.h / 2, half = pxH * w.tag.userData.ratio / 2;
        w.tagAt = { X, Y, half, pxH, unit, x, y: base + max(0, q.y) + hop + high / 2, z: z + .2 };
        w.box.min.set(x - 1, w.floor, z - .7); w.box.max.set(x + 1, w.pos.y + TALL, z + .7);
      }
      // Names step over each other instead of piling up
      const placed = [];
      for (const w of people) {
        const a = w.tagAt;
        w.tag.visible = !tall || w.act === "friends" || w === poked || w.age < 5; // no room for every name on a phone
        if (!w.tag.visible) continue;
        let up = 0;
        for (let again = true, n = 0; again && n < 8; n += 1) {
          again = false;
          for (const b of placed) if (abs(a.X - b.X) < a.half + b.half + 3 && abs(a.Y + up - b.Y) < (a.pxH + b.pxH) / 2 + 1) { up = b.Y + (a.pxH + b.pxH) / 2 + 1.5 - a.Y; again = true; }
        }
        if (w.guest && w !== poked && w.age > 5 && up > a.pxH * 1.3) { w.tag.visible = false; continue; } // in a crowd: their name shows when pointed at
        placed.push({ ...a, Y: a.Y + up });
        w.lift += (up - w.lift) * (calm ? 1 : 1 - Math.exp(-dt * 11));
        w.tag.position.set(a.x, a.y + w.lift * a.unit, a.z);
      }
      const friends = people.filter((w) => w.act === "friends");
      if (friends.length === 2) pair.pos.copy(friends[0].pos).add(friends[1].pos).multiplyScalar(.5);
      snowball.visible = flew && !calm;
      for (const f of floats) {
        f.age += dt;
        f.s.visible = !calm && f.age < 2.2;
        if (!f.s.visible) continue;
        const k = f.age / 2.2, size = (.55 + k * .4) * min(1, f.age * 6);
        f.s.position.set(f.at.x + sin(f.age * 3 + f.r * 6) * .18 + k * .9, f.at.y + k * 2, f.at.z);
        f.s.scale.set(size * 7 / 8, size, 1);
        f.s.material.opacity = min(1, (1 - k) * 2.2);
      }
    },
  };
}
