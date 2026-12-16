/* The player guide's little theatre: server members act out every command in the same village as the
   opening page. There is one renderer; its canvas moves into the game screen that is playing, and the
   others keep a still picture. commands.js says which command is being typed and when it goes off. */
import * as THREE from "three";
import { Terrain, KINDS, SX, SY } from "./terrain.js";
import atlasURL from "./tex/atlas.png";
import moonURL from "./tex/moon.png";
import cloudsURL from "./tex/clouds.png";
import { blockMaterial, bufferOf, fixed, haloTexture, halosOf, image, pixelTexture, skyOf, Sparks, uniforms } from "./kit.js";
import { ACTS, body, closedEyes, drawing, HEART, nameTag, pixels, REST, SCALE, skinOf, TALL, ZED } from "./crew.js";

const { sin, cos, abs, min, max, PI } = Math, FOV = 40;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const smooth = (v) => v * v * (3 - 2 * v);
/** 0 before `from`, 1 after `from + span`, smooth in between. */
const ramp = (u, from, span = .35) => smooth(clamp((u - from) / span));
const during = (u, from, to) => u >= from && u < to;

/* ---------- Moves the scenes are put together from ---------- */

const SEAT = -10 * SCALE;
const move = {
  type(p, t) { p.rx = -1.05 + sin(t * 17) * .12; p.lx = -1.05 - sin(t * 17) * .12; p.rz = .22; p.lz = -.22; p.hx = .3; p.look = 0; },
  face(p, x, turn = 1.05) { p.yaw = Math.sign(x - p.x) * turn; p.look = .15; },
  click(p, u, at) { const k = (u - at + .22) / .44; if (k > 0 && k < 1) { p.rx = -1.5 - sin(k * PI) * .55; p.twist = sin(k * PI) * .25; } },
  reach(p) { p.rx = -1.35; p.hx = .25; },
  wave: ACTS.waveHard, cheer: ACTS.cheer, dance: ACTS.dance,
  nod(p, t) { p.hx = sin(t * 8) * .22; },
  refuse(p, t) { p.hy = sin(t * 9) * .5; p.look = 0; },
  shrug(p, t) { p.rx = p.lx = -.75; p.rz = -.75; p.lz = .75; p.hz = sin(t * 2) * .12 + .12; },
  sad(p) { p.hx = .5; p.lean = .16; p.look = 0; p.rx = p.lx = -.12; },
  proud(p) { p.rx = p.lx = -.95; p.rz = .85; p.lz = -.85; p.hx = -.12; }, // arms crossed
  ear(p, t) { // a hand to the ear: on the phone
    p.rx = -2.3; p.rz = .42; p.hz = -.1; p.hx = sin(t * 3) * .06;
  },
  talk(p, t) { move.ear(p, t); p.lx = -.7 + sin(t * 5) * .35; p.lz = .3; p.hx = sin(t * 6) * .12; },
  read(p, t) { p.rx = p.lx = -1.2; p.rz = .3; p.lz = -.3; p.hx = .3; p.hy = sin(t * 3) * .16; p.look = 0; },
  sit(p, t) { p.y = SEAT; p.rl = -1.45; p.ll = -1.5; p.rx = p.lx = -.35; p.hz = sin(t * 1.6) * .07; },
  nap(p, t) { move.sit(p, t); p.hx = .42; p.hz = .28; p.lean = .08 + sin(t * 1.5) * .025; p.closed = true; p.look = 0; },
  beckon(p, t) { p.rx = -1.5 - abs(sin(t * 6)) * .9; },
};

/* ---------- The scenes. u: seconds since the command went off, below 0 while it is being typed ----------
   p holds everyone's pose by name, with x and z counted from the middle of the set. s: props and effects. */

const HOP = (s, p, name, u, at, x, z) => { // teleport: gone in a purple cloud here, back in one over there
  const me = p[name];
  if (u > at) { me.x = x; me.z = z; me.warp = true; }
  me.show = u < at ? 1 - ramp(u, at - .3, .3) : ramp(u, at + .12, .3);
  s.once(`out${name}`, u, at - .25, () => s.puff(me.x, me.z));
  s.once(`in${name}`, u, at + .12, () => s.puff(x, z));
};
const ring = (s, t) => { if (t % 1.1 < .75) s.over("SleepyyTeddy", "bang"); };

const CHEST = (p, s, locked) => {
  Object.assign(p.XdodaXpng, { x: -2.5, z: .2 }); Object.assign(p.Cluft, { x: 2.5, z: .2 }); Object.assign(p.HogSqueezer1ST, { x: 4.9, z: -1.3 });
  s.prop("chest", 0, -.1);
  move.face(p.XdodaXpng, 0, .75); move.face(p.Cluft, 0, .75); p.HogSqueezer1ST.yaw = -.5;
  if (locked) s.icon("lock", 0, 3.1, 0, 1);
};
const TRAVEL = (p, home = false, s = null) => {
  Object.assign(p.Drastic_MC, { x: -3.1, z: .3, yaw: .5 }); Object.assign(p.KcinXavi, { x: 3.1, z: .3, yaw: -.5 });
  if (home) s.prop("bed", -3.3, -1.5);
};
const CALL = (p) => { Object.assign(p.frangona, { x: -2.9, yaw: .35 }); Object.assign(p.SleepyyTeddy, { x: 2.9, yaw: -.35 }); };
const MAIL = (p) => { Object.assign(p.Skibze, { x: -2.9, yaw: .6 }); Object.assign(p["70z2"], { x: 2.9, yaw: -.6 }); };
const letter = (s, u, from, to) => { // a letter thrown across, and caught
  const k = clamp((u - .45) / .95);
  if (u > .2 && k < 1) s.item("letter", from + (to - from) * k, 2.3 + sin(k * PI) * 1.9, .7, k * PI * 4);
  return k === 1;
};
const CALLING = (p, u, t, s) => {
  CALL(p);
  const { frangona: f, SleepyyTeddy: y } = p;
  if (u < 0) { move.type(f, t); move.nap(y, t); s.every("z", 1.1, () => s.float("zed", y.x + .5, 3.2)); return; }
  move.ear(f, t);
  if (u < 1.7) move.nap(y, t);
  ring(s, t);
  if (u >= 1.7) { y.hy = sin(t * 5) * .5; y.y = u < 2.1 ? sin((u - 1.7) / .4 * PI) * .5 : 0; y.lx = -.2; y.rx = -1.2; y.hx = .25; y.look = 0; }
};
const BAND = (p, s) => {
  Object.assign(p.Ceeb_The_Rock, { x: -2.2, z: .4, yaw: .6 }); Object.assign(p["8xR"], { x: 1.5, z: .7, yaw: -.2 });
  Object.assign(p.Zaynom, { x: 3.5, z: -.5, yaw: -.3 }); Object.assign(p.Badrinio, { x: -4.5, z: -.8, yaw: .3 });
  s.prop("jukebox", -.4, -.1);
};
const LOUNGE = (p) => {
  Object.assign(p.Veamoth, { x: -1, z: .7 }); Object.assign(p.RetakeEden, { x: 1.2, z: .5 });
  Object.assign(p.stupdity503, { x: -3.3, z: -.3, yaw: .2 }); Object.assign(p.Ainz0666, { x: 3.5, z: -.4, yaw: -.2 });
};

const SETS = {
  chests: {
    at: [42, 47], cast: ["XdodaXpng", "Cluft", "HogSqueezer1ST"],
    scenes: {
      "/cprivate"(p, u, t, s) { // locked, and the neighbour finds out
        CHEST(p, s, u > .5);
        const me = p.XdodaXpng, hog = p.HogSqueezer1ST;
        if (u < 0) return move.type(me, t);
        move.click(me, u, .4);
        s.once("lock", u, .5, () => s.sparkle(0, 3, "gold"));
        if (u > .9) { move.proud(me); me.yaw = .4; }
        if (u > .7) { hog.x = 1.5; hog.z = 1; hog.yaw = -.9; p.Cluft.x = 3.6; p.Cluft.z = -.6; }
        if (during(u, 1.8, 2.6)) { move.reach(hog); s.shake("chest", t); }
        if (u > 2.6) move.refuse(hog, t);
        if (u > 2.6) move.shrug(hog, t);
      },
      "/cmodify +"(p, u, t, s) { // a friend gets in
        CHEST(p, s, u < .55);
        const me = p.XdodaXpng, pal = p.Cluft;
        if (u < 0) return move.type(me, t);
        move.click(me, u, .4);
        s.once("key", u, .55, () => s.sparkle(0, 3, "gold"));
        if (during(u, .55, 1.5)) s.icon("key", 0, 3.1, 0, .6);
        if (u > .9) { pal.x = 1.55; move.face(pal, 0, .8); }
        if (u > 1.3) move.reach(pal);
        s.lid(ramp(u, 1.5));
        if (u > 1.6) s.item("diamond", 0, 2.1 + ramp(u, 1.6, .6) * .9, 0, t * 2);
        if (u > 2.2) { move.cheer(pal, t); move.nod(me, t); }
      },
      "/cmodify -"(p, u, t, s) { // and out again
        CHEST(p, s, u > .6);
        const me = p.XdodaXpng, pal = p.Cluft;
        pal.x = 1.6;
        if (u < 0) { move.type(me, t); move.reach(pal); s.lid(1); return; }
        move.click(me, u, .4);
        s.lid(1 - ramp(u, .45, .15));
        s.once("shut", u, .6, () => s.sparkle(0, 2, "snow"));
        if (u < .6) move.reach(pal);
        if (u > .6) { pal.x = 2.9; pal.y = u < .95 ? sin((u - .6) / .35 * PI) * .5 : 0; }
        if (u > 1.3) { move.sad(pal); me.yaw = .5; move.proud(me); }
      },
      "/cremove"(p, u, t, s) { // open house
        CHEST(p, s, u < .5);
        const me = p.XdodaXpng, pal = p.Cluft, hog = p.HogSqueezer1ST;
        if (u < 0) return move.type(me, t);
        move.click(me, u, .4);
        if (during(u, .5, 1.1)) s.icon("lock", (u - .5) * 1.4, 3.1 - (u - .5) ** 2 * 7, .6, 1, (u - .5) * 4);
        s.lid(ramp(u, .9));
        if (u > .9) { pal.x = 1.7; hog.x = 3.5; hog.z = .2; }
        if (u > 1.5) { move.cheer(pal, t); move.cheer(hog, t); move.wave(me, t); me.yaw = .2; }
      },
      "/cinfo"(p, u, t, s) { // whose is it?
        CHEST(p, s, true);
        const me = p.Cluft, owner = p.XdodaXpng;
        me.x = 1.9;
        if (u < 0) return move.type(me, t);
        move.click(me, u, .4);
        if (u > .6) { me.hx = -.25; me.look = 0; s.label("XdodaXpng", 0, 4.95); }
        if (u > 1.3) { owner.yaw = .2; move.wave(owner, t); }
      },
    },
  },
  travel: {
    at: [67, 51], cast: ["Drastic_MC", "KcinXavi"],
    scenes: {
      "/tpa"(p, u, t, s) {
        TRAVEL(p);
        const me = p.Drastic_MC, pal = p.KcinXavi;
        if (u < 0) return move.type(me, t);
        move.wave(me, t);
        if (u > .5) s.over("KcinXavi", "question");
        if (u > 1) pal.hz = .25;
        if (u > 1.9) move.nod(pal, t);
      },
      "/tpahere"(p, u, t, s) {
        TRAVEL(p);
        const me = p.Drastic_MC, pal = p.KcinXavi;
        if (u < 0) return move.type(me, t);
        move.beckon(me, t);
        if (u > .5) s.over("KcinXavi", "question");
        if (u > .8) { pal.rx = -1.5; pal.rz = .85; pal.hz = .2; } // who, me?
      },
      "/tpaccept"(p, u, t, s) {
        TRAVEL(p);
        const me = p.KcinXavi, pal = p.Drastic_MC;
        if (u < 0) { move.type(me, t); move.wave(pal, t); return; }
        me.x = 1.7; pal.yaw = .5;
        HOP(s, p, "Drastic_MC", u, .7, -1.1, .3);
        if (u > 1.4) { move.cheer(me, t); move.cheer(pal, t); }
      },
      "/tpacancel"(p, u, t) {
        TRAVEL(p);
        const me = p.Drastic_MC, pal = p.KcinXavi;
        if (u < 0) { move.type(me, t); pal.hz = .2; return; }
        move.refuse(me, t); me.rz = -.9 - sin(t * 9) * .3; me.lz = .9 - sin(t * 9) * .3; me.rx = me.lx = -.9;
        if (u > 1) move.shrug(pal, t);
      },
      "/sethome"(p, u, t, s) {
        TRAVEL(p, u > .4, s);
        const me = p.Drastic_MC;
        if (u < 0) return move.type(me, t);
        me.x = -1.6; move.face(me, -3.3, .8);
        s.grow("bed", ramp(u, .4, .3));
        s.once("bed", u, .5, () => s.sparkle(-3.3, 1.6, "gold"));
        if (u > .5) s.icon("house", -3.3, 3.5 + sin(t * 3) * .08, -1, 1.05);
        if (u > 1) { me.yaw = .1; move.cheer(me, t); }
      },
      "/home"(p, u, t, s) {
        TRAVEL(p, true, s);
        const me = p.Drastic_MC;
        me.x = .9;
        if (u < 0) { move.type(me, t); return; }
        me.yaw = .2;
        HOP(s, p, "Drastic_MC", u, .7, -3.2, .1);
        if (u > 1.2) { move.sit(me, t); me.y = SEAT + .78; me.z = -.35; me.yaw = .15; me.rx = me.lx = .3; s.every("h", .8, () => s.float("heart", me.x, 3.6)); }
        if (u > 1.4) move.wave(p.KcinXavi, t);
      },
      "/back"(p, u, t, s) {
        TRAVEL(p, true, s);
        const me = p.Drastic_MC, pal = p.KcinXavi;
        me.x = -1.5;
        if (u < 0) return move.type(me, t);
        HOP(s, p, "Drastic_MC", u, .7, .9, .3);
        if (during(u, .9, 1.4)) { pal.y = sin((u - .9) / .5 * PI) * .7; pal.rz = -1.6; pal.lz = 1.6; } // didn't expect that
        if (u > 1.4) { me.yaw = .3; move.wave(me, t); }
      },
    },
  },
  calls: {
    at: [82, 54], cast: ["frangona", "SleepyyTeddy"],
    scenes: {
      "/call": CALLING,
      "/simplephonecall:call": CALLING,
      "/answer"(p, u, t, s) {
        CALL(p);
        const { frangona: f, SleepyyTeddy: y } = p;
        if (u < 0) { move.ear(f, t); move.type(y, t); ring(s, t); return; }
        const turn = u % 2.4 < 1.2;
        (turn ? move.talk : move.ear)(y, t); (turn ? move.ear : move.talk)(f, t);
        f.yaw = .3; y.yaw = -.3;
      },
      "/decline"(p, u, t, s) {
        CALL(p);
        const { frangona: f, SleepyyTeddy: y } = p;
        if (u < 0) { move.ear(f, t); move.type(y, t); ring(s, t); return; }
        if (u < .9) { move.refuse(y, t); } else { move.nap(y, t); s.every("z", .9, () => s.float("zed", y.x + .5, 3.2)); }
        if (u < .7) move.ear(f, t); else move.sad(f);
      },
      "/hangup"(p, u, t, s) {
        CALL(p);
        const { frangona: f, SleepyyTeddy: y } = p;
        if (u < 0) { move.type(f, t); move.talk(y, t); return; }
        if (u < .5) f.rx = -1; else move.wave(f, t);
        if (u < .9) move.ear(y, t); else move.wave(y, t + .3);
      },
    },
  },
  messages: {
    at: [101, 54.6], cast: ["Skibze", "70z2"],
    scenes: {
      "/msg"(p, u, t, s) {
        MAIL(p);
        const me = p.Skibze, pal = p["70z2"];
        if (u < 0) return move.type(me, t);
        if (u < .45) me.rx = -2.6; else if (u < .8) me.rx = -1.1;
        if (during(u, .9, 1.4)) pal.rx = pal.lx = -2.2;
        if (letter(s, u, -2.3, 2.5)) { s.hold("70z2", "letter"); move.read(pal, t); }
        if (u > 2.5) { move.cheer(pal, t); move.wave(me, t); }
      },
      "/r"(p, u, t, s) {
        MAIL(p);
        const me = p["70z2"], pal = p.Skibze;
        if (u < 0) return move.type(me, t);
        if (u < .45) me.rx = -2.6; else if (u < .8) me.rx = -1.1;
        if (during(u, .9, 1.4)) pal.rx = pal.lx = -2.2;
        if (letter(s, u, 2.3, -2.5)) { s.hold("Skibze", "letter"); move.read(pal, t); }
        if (u > 1.9) { me.x = .2; me.yaw = u < 2.6 ? -1.2 : -.6; if (u > 2.6) move.wave(me, t); }
      },
      "/mail send"(p, u, t, s) { // the friend is offline, so it goes in the box
        MAIL(p);
        const me = p.Skibze;
        p["70z2"].show = 0;
        me.x = -1.9; move.face(me, 0, .8);
        s.prop("mailbox", .4, 0);
        if (u < 0) return move.type(me, t);
        if (u < .9) { s.hold("Skibze", "letter"); me.rx = -1.45; }
        if (during(u, .6, 1.1)) s.item("letter", -.5 + ramp(u, .6, .5) * .9, 2.35, .2, 0);
        s.flag(ramp(u, 1.1, .25));
        s.once("post", u, 1.15, () => s.sparkle(.4, 3, "gold"));
        if (u > 1.4) { me.yaw = .2; move.wave(me, t); }
      },
      "/mail read"(p, u, t, s) {
        MAIL(p);
        const me = p["70z2"];
        p.Skibze.show = 0;
        me.x = 2.4; move.face(me, 0, .8);
        s.prop("mailbox", .4, 0);
        s.flag(1 - ramp(u, .5, .25));
        if (u < 0) { move.type(me, t); s.icon("bang", .4, 4 + abs(sin(t * 4)) * .15, 0, .9); return; }
        if (u < .7) move.reach(me);
        if (u > .7) { s.hold("70z2", "letter"); me.yaw = -.2; move.read(me, t); }
        if (u > 2.2) { me.hx = -.1; s.every("h", .5, () => s.float("heart", me.x, 3.8)); me.y = abs(sin(t * 5)) * .35; }
      },
    },
  },
  records: {
    at: [37, 54], cast: ["Ceeb_The_Rock", "8xR", "Zaynom", "Badrinio"],
    scenes: {
      "/cd createsc"(p, u, t, s) { // the disc goes in, and everybody dances
        BAND(p, s);
        const dj = p.Ceeb_The_Rock;
        if (u < .8) s.hold("Ceeb_The_Rock", "disc");
        if (u < 0) { move.type(dj, t); return; }
        if (u < .8) { dj.rx = -1.5; dj.yaw = .9; }
        if (during(u, .5, 1)) s.item("disc", -1.2 + ramp(u, .5, .5) * .8, 2.6 - ramp(u, .7, .3) * .9, .3, t * 8);
        if (u > 1) {
          s.every("n", .32, () => s.float("note", -.4 + (Math.random() - .5) * 1.4, 2.2));
          for (const [i, name] of ["Ceeb_The_Rock", "8xR", "Zaynom", "Badrinio"].entries()) move.dance(p[name], t + i * .6);
        }
      },
      "/cd help"(p, u, t, s) {
        BAND(p, s);
        const dj = p.Ceeb_The_Rock;
        s.hold("Ceeb_The_Rock", "disc");
        if (u < 0) return move.type(dj, t);
        if (u < 1.5) { dj.rx = -1.2; dj.hz = .25; dj.hx = .2; dj.lx = -2.7; dj.lz = -.3 + sin(t * 10) * .08; s.over("Ceeb_The_Rock", "question"); } else { move.nod(dj, t); dj.rx = -1.4; s.over("Ceeb_The_Rock", "bulb"); }
      },
    },
  },
  emotes: {
    at: [53.5, 52.5], cast: ["Veamoth", "RetakeEden", "stupdity503", "Ainz0666"],
    scenes: {
      "/sit"(p, u, t, s) { // one sits, and it catches on
        LOUNGE(p);
        if (u < 0) return move.type(p.Veamoth, t);
        ["Veamoth", "RetakeEden", "stupdity503", "Ainz0666"].forEach((name, i) => {
          const from = .15 + i * .5;
          if (u > from) { move.sit(p[name], t + i); s.once(name, u, from + .15, () => s.sparkle(p[name].x, .3, "snow")); }
        });
        if (u > 2.2) { p.Veamoth.rx = -.3; p.Veamoth.rz = -2.5 + sin(t * 8) * .25; }
      },
      B(p, u, t) { // the emote wheel: one each
        LOUNGE(p);
        if (u < 0) return;
        ACTS.spin(p.stupdity503, u % 4.6);
        if (u > .4) move.dance(p.Veamoth, t);
        if (u > .7) ACTS.flex(p.Ainz0666, t);
        if (u > 1) move.cheer(p.RetakeEden, t);
      },
    },
  },
};

/* ---------- Props, in the same pixels as the players ---------- */

const paint = (w, h, draw) => { const t = drawing(w, h, draw); t.magFilter = t.minFilter = THREE.NearestFilter; return t; };
const plain = (color, edge = color) => paint(8, 8, (c) => { c.fillStyle = edge; c.fillRect(0, 0, 8, 8); c.fillStyle = color; c.fillRect(1, 1, 6, 6); });
const wood = (base, line, edge) => paint(14, 14, (c) => {
  c.fillStyle = base; c.fillRect(0, 0, 14, 14);
  c.fillStyle = line; for (const y of [4, 9]) c.fillRect(0, y, 14, 1);
  for (const [x, y] of [[3, 2], [9, 6], [5, 11], [11, 12], [7, 1]]) c.fillRect(x, y, 2, 1);
  c.fillStyle = edge; c.fillRect(0, 0, 14, 1); c.fillRect(0, 13, 14, 1); c.fillRect(0, 0, 1, 14); c.fillRect(13, 0, 1, 14);
});
/** A box in skin pixels, resting on y. maps: one texture, or right, left, top, bottom, front, back. */
function cuboid(w, h, d, maps, x = 0, y = 0, z = 0) {
  const g = new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z), normal = g.attributes.normal, lit = [];
  for (let i = 0; i < normal.count; i += 1) lit.push(1, .66, normal.getY(i) > .5 ? 1 : normal.getY(i) < -.5 ? .5 : normal.getZ(i) > .5 ? .95 : .7);
  g.setAttribute("lit", new THREE.Float32BufferAttribute(lit, 3));
  return new THREE.Mesh(g, [maps].flat().length > 1 ? maps.map((m) => blockMaterial(m)) : blockMaterial(maps));
}
const group = (...parts) => { const g = new THREE.Group(); g.add(...parts); g.scale.setScalar(SCALE); return g; };
const BUILD = {
  chest() {
    const side = wood("#a5722c", "#7d521c", "#2f2010"), gold = plain("#d8d8d8", "#8d8d8d"), lid = new THREE.Group(), dark = plain("#1c130a");
    lid.position.set(0, 10, -7);
    lid.add(cuboid(14, 5, 14, side, 0, 0, 7), cuboid(2, 4, 1, gold, 0, -2, 14.5));
    const g = group(cuboid(14, 10, 14, [side, side, dark, side, side, side]), lid);
    g.userData.lid = lid;
    return g;
  },
  bed() {
    const red = plain("#b3262b", "#8f1a20"), white = plain("#e9edf2", "#c3cad6"), legs = wood("#6b4a2b", "#553920", "#3e2916");
    return group(cuboid(15, 3, 25, legs, 0, 2), cuboid(16, 4, 17, red, 0, 5, 4.5), cuboid(16, 4, 9, white, 0, 5, -8.5), cuboid(12, 2, 6, white, 0, 9, -9), ...[[-6, -11], [6, -11], [-6, 11], [6, 11]].map(([x, z]) => cuboid(3, 2, 3, legs, x, 0, z)));
  },
  mailbox() {
    const red = plain("#c2282e", "#8f1a20"), flag = new THREE.Group();
    flag.position.set(5.6, 18, 0);
    flag.add(cuboid(1, 6, 1, plain("#f2c94c")), cuboid(1, 3, 4, plain("#f2c94c"), 0, 4, 1.5));
    const front = paint(10, 10, (c) => { c.fillStyle = "#c2282e"; c.fillRect(0, 0, 10, 10); c.fillStyle = "#4b0d11"; c.fillRect(2, 3, 6, 2); c.fillStyle = "#fff"; c.fillRect(3, 6, 4, 2); });
    const g = group(cuboid(3, 13, 3, wood("#6b4a2b", "#553920", "#3e2916")), cuboid(10, 10, 14, [red, red, red, red, front, red], 0, 13), flag);
    g.userData.flag = flag;
    return g;
  },
  jukebox() {
    const side = wood("#7a4b30", "#5d3722", "#3f2416"), top = paint(16, 16, (c) => { c.fillStyle = "#3f2416"; c.fillRect(0, 0, 16, 16); c.fillStyle = "#8a583a"; c.fillRect(1, 1, 14, 14); c.fillStyle = "#1a0f09"; c.fillRect(3, 7, 10, 2); });
    const front = paint(16, 16, (c) => { c.fillStyle = "#3f2416"; c.fillRect(0, 0, 16, 16); c.fillStyle = "#7a4b30"; c.fillRect(1, 1, 14, 14); c.fillStyle = "#2a1710"; c.fillRect(3, 4, 10, 8); c.fillStyle = "#c98b56"; for (const x of [4, 7, 10]) c.fillRect(x, 5, 1, 6); });
    return group(cuboid(16, 16, 16, [side, side, top, side, front, side]));
  },
};
const DISC = paint(16, 16, (c) => { for (let y = 0; y < 16; y += 1) for (let x = 0; x < 16; x += 1) { const r = Math.hypot(x - 7.5, y - 7.5); if (r < 7.6) { c.fillStyle = r < 1 ? "#111" : r < 3.2 ? "#ff5a4e" : (x + y) % 5 ? "#24242c" : "#3d3d49"; c.fillRect(x, y, 1, 1); } } });
const ITEMS = {
  letter: () => { const face = paint(12, 8, (c) => { c.fillStyle = "#fff8e2"; c.fillRect(0, 0, 12, 8); c.fillStyle = "#cdbf98"; for (let i = 0; i < 6; i += 1) { c.fillRect(i, i * .7, 1, 1); c.fillRect(11 - i, i * .7, 1, 1); } c.fillStyle = "#d3242d"; c.fillRect(5, 4, 2, 2); }); return cuboid(8, 5.4, .6, face); },
  disc: () => cuboid(8, 8, .6, [plain("#24242c"), plain("#24242c"), plain("#24242c"), plain("#24242c"), DISC, DISC]),
  diamond: () => cuboid(5, 5, 5, plain("#5ff0e4", "#2aa9b0")),
};
const K = "#101010";
const ICONS = {
  heart: [HEART, { k: "#3a0610", r: "#ff2b3d", w: "#ffd9dc" }],
  zed: [ZED, { w: "#eef3ff", k: "#27346f" }],
  lock: [["..kkkkk..", ".kssssSk.", ".kskkksk.", ".ksk.ksk.", "kkkkkkkkk", "kyyyyyyyk", "kyyykyyok", "kyyykyyok", "kyyyyyook", "kkkkkkkkk"], { k: K, s: "#d5dbe4", S: "#f5f7fa", y: "#ffce3d", o: "#d99516" }],
  key: [[".kkkk.......", "kyyyykkkkkkk", "kykkyyyyyyyk", "kykkyykkykyk", "kyyyyk.kykyk", ".kkkk...k.k."], { k: K, y: "#ffd75e" }],
  question: [[".kkkkk.", "kyyyyyk", "kykkkyk", "kkk.kyk", "..kkyyk", "..kyykk", "..kkkk.", "..kyyk.", "..kkkk."], { k: K, y: "#ffe27a" }],
  bang: [["kkkk", "kyyk", "kyyk", "kyyk", "kyyk", "kkkk", "kyyk", "kkkk"], { k: K, y: "#ffe27a" }],
  note: [["..kkkkk", "..kccck", "..kckkk", "..kck..", "kkkck..", "kccck..", "kccck..", "kkkkk.."], { k: K, c: "#6df0ff" }],
  house: [["....kkk....", "...krrrk...", "..krrrrrk..", ".krrrrrrrk.", "krrrrrrrrrk", "kkwwwwwwwkk", ".kwwkkkwwk.", ".kwwkbkwwk.", ".kwwkbkwwk.", ".kkkkkkkkk."], { k: K, r: "#e0383f", w: "#f4e6c4", b: "#8a5a30" }],
  bulb: [["..kkkk..", ".kyyyyk.", "kywyyyyk", "kyyyyyyk", "kyyyyyyk", ".kyyyyk.", "..kssk..", "..kssk..", "...kk..."], { k: K, y: "#ffe14d", w: "#fffbe0", s: "#b9c1cc" }],
};
const TINTS = { gold: [1, .82, .4], snow: [.75, .85, 1], purple: [.78, .35, 1] };

/* ---------- The theatre ---------- */

const hosts = new Map(), want = { id: "", cmd: "", u: -1, live: false }; // what commands.js last asked for
let theatre = null;

const pause = () => new Promise((done) => { setTimeout(done, 12); });

async function open() {
  const names = Object.values(SETS).flatMap((set) => set.cast);
  const [atlas, moonImg, cloudImg, ...skins] = await Promise.all([atlasURL, moonURL, cloudsURL, ...names.map(skinOf)].map(image));
  await Promise.race([document.fonts.load('32px "Mine"'), new Promise((done) => { setTimeout(done, 1500); })]).catch(() => {}); // for the name tags
  const canvas = document.createElement("canvas");
  canvas.className = "screen-stage";
  canvas.setAttribute("aria-hidden", "true");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1.6, .5, 600), clock = { time: 4, last: 0 };

  await pause();
  const terrain = new Terrain((blocks) => { // without the presents where the phone call takes place
    for (let x = 76; x < 87; x += 1) for (let z = 50; z < 58; z += 1) if (KINDS[blocks.get(x, blocks.top(x, z), z)][0] === "present") blocks.set(x, blocks.top(x, z), z, "air");
  });
  const material = blockMaterial(pixelTexture(atlas, { mips: 4 }));
  camera.position.set(66, 60, 130); camera.lookAt(66, 50, 0);
  for (let x = 0; x < SX; x += 12) { // a slice at a time, so the page never stops responding
    await pause();
    scene.add(fixed(new THREE.Mesh(bufferOf(terrain.mesh(x, min(SX, x + 12), 42, SY)), material)));
    renderer.render(scene, camera);
  }
  await pause();
  const { sky, stars, moon, clouds } = skyOf(moonImg, cloudImg), sparks = new Sparks(240), haloMap = haloTexture();
  scene.add(sky, stars, moon, clouds, sparks.points, ...halosOf(terrain, haloMap));

  const icons = Object.fromEntries(Object.entries(ICONS).map(([name, [rows, ink]]) => [name, { map: pixels(rows, ink), shape: rows[0].length / rows.length }]));
  for (const { map } of Object.values(icons)) map.magFilter = THREE.NearestFilter;
  const shade = drawing(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 4, 32, 32, 31); g.addColorStop(0, "rgb(8 12 40 / .62)"); g.addColorStop(.55, "rgb(8 12 40 / .34)"); g.addColorStop(1, "rgb(8 12 40 / 0)"); c.fillStyle = g; c.fillRect(0, 0, 64, 64); });
  const shadeGeo = new THREE.PlaneGeometry(2.5, 2.1).rotateX(-PI / 2), kit = { bufferOf, blockMaterial, pixelTexture };
  const sprite = () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false })); s.visible = false; s.renderOrder = 5; return s; };

  const people = {};
  names.forEach((name, i) => {
    const model = body(skins[i], kit), shadow = new THREE.Mesh(shadeGeo, new THREE.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    const eyes = [model.mat.uniforms.map.value, name === "SleepyyTeddy" ? pixelTexture(closedEyes(skins[i])) : null];
    people[name] = { ...model, shadow, eyes, tag: nameTag(name), held: {}, pose: null, phase: i * 1.37, hx: 0, hy: 0 };
  });
  const sets = Object.fromEntries(Object.entries(SETS).map(([id, set]) => {
    const root = new THREE.Group(), [X, Z] = set.at, ground = (x, z) => terrain.ground(Math.floor(X + x), Math.floor(Z + z)) + 1;
    for (const name of set.cast) root.add(people[name].root, people[name].shadow, people[name].tag);
    const pool = Array.from({ length: 22 }, sprite);
    root.add(...pool);
    return [id, { ...set, X, Z, root, ground, base: ground(0, 0), pool, floats: [], props: {}, items: {}, labels: {}, done: new Set(), timers: {}, cmd: "" }];
  }));

  let set = null, host = null, still = false, frozen = false, running = false, unit = .025, wide = 480, tall = 300; // the screen in CSS pixels, and blocks per pixel
  const goals = {};
  /** What a scene may ask for. Everything is put away again before each frame. */
  const tools = {
    prop(name, x, z) { const g = (set.props[name] ||= add(BUILD[name]())); g.visible = true; g.scale.setScalar(SCALE); g.position.set(set.X + x, set.ground(x, z), set.Z + z); },
    grow(name, k) { set.props[name]?.scale.setScalar(SCALE * max(.001, k * (1 + sin(k * PI) * .25))); },
    shake(name, t) { set.props[name].position.x += sin(t * 60) * .05; },
    lid(k) { set.props.chest.userData.lid.rotation.x = -k * 1.25; },
    flag(k) { set.props.mailbox.userData.flag.rotation.x = (1 - k) * PI / 2; },
    item(name, x, y, z, turn) { const g = (set.items[name] ||= add(group(ITEMS[name]()))); g.visible = true; g.position.set(set.X + x, set.base + y, set.Z + z); g.rotation.set(0, turn, 0); },
    hold(who, name) {
      const w = people[who];
      const m = (w.held[name] ||= (() => { const it = ITEMS[name](); it.position.set(0, -12, 3.4); it.rotation.x = PI / 2; w.r.add(it); return it; })());
      m.visible = true;
    },
    icon(name, x, y, z = 0, size = 1, roll = 0) {
      const s = set.pool.find((one) => !one.visible);
      if (!s) return;
      s.visible = true; s.material.map = icons[name].map; s.material.opacity = 1; s.material.rotation = roll;
      s.position.set(set.X + x, set.base + y, set.Z + z + .6); s.scale.set(size * icons[name].shape, size, 1);
    },
    over(who, name) { tools.icon(name, goals[who].x, TALL + 1.1 + unit * 10 + sin(clock.time * 4) * .07, goals[who].z, .95); }, // above someone's name
    label(text, x, y) { const s = (set.labels[text] ||= add(nameTag(text))); s.visible = true; s.position.set(set.X + x, set.base + y, set.Z + .6); },
    float(name, x, y) { if (!still) set.floats.push({ name, x, y, age: 0, r: Math.random() }); },
    every(key, gap, run) { if (clock.time - (set.timers[key] ?? -9) >= gap) { set.timers[key] = clock.time; run(); } },
    once(key, u, at, run) { if (u >= at && !set.done.has(key)) { set.done.add(key); if (!still && u < at + .3) run(); } },
    sparkle(x, y, tint) { sparks.burst(new THREE.Vector3(set.X + x, set.base + y, set.Z + .5), 16, 4, TINTS[tint], .3, 6); },
    puff(x, z) { for (let i = 0; i < 4; i += 1) sparks.burst(new THREE.Vector3(set.X + x, set.base + .5 + i * .9, set.Z + z), 11, 2.6, TINTS.purple, .34, 0); },
  };
  const add = (thing) => { set.root.add(thing); return thing; };

  function act(dt, u) {
    const t = clock.time;
    unit = (camera.position.z - set.Z) * 2 * Math.tan(FOV / 2 * PI / 180) / tall;
    for (const group3 of [set.props, set.items, set.labels]) for (const one of Object.values(group3)) one.visible = false;
    for (const one of set.pool) one.visible = false;
    if (set.props.chest) set.props.chest.userData.lid.rotation.x = 0;
    for (const name of set.cast) {
      for (const held of Object.values(people[name].held)) held.visible = false;
      goals[name] = { ...REST, show: 1, warp: false, closed: false };
    }
    set.scenes[set.cmd](goals, u, t, tools);

    const follow = (rate) => (still ? 1 : 1 - Math.exp(-dt * rate));
    const roomy = wide > 400; // on a small screen only the two main players have their names up
    for (const name of set.cast) {
      const w = people[name], goal = goals[name], fresh = !w.pose, q = (w.pose ||= { ...goal });
      // Walking there, unless they teleport
      const dx = goal.x - q.x, dz = goal.z - q.z, far = Math.hypot(dx, dz), step = still || fresh || goal.warp ? far : min(far, dt * 5.2);
      const walking = step > .001 && step < far;
      if (far) { q.x += dx / far * step; q.z += dz / far * step; }
      if (walking) { const swing = sin(t * 13) * .75; goal.yaw = Math.atan2(dx, dz); goal.rx = swing; goal.lx = -swing; goal.rl = -swing; goal.ll = swing; goal.lean = 0; goal.y = abs(swing) * .08; }
      if (!still) { const breath = sin(t * 1.7 + w.phase) * .035; goal.rz -= breath; goal.lz += breath; }
      for (const key in REST) {
        if (key === "x" || key === "z") continue;
        if (key === "spin" || key === "yaw") { const d = goal[key] - q[key]; q[key] += Math.atan2(sin(d), cos(d)) * follow(key === "spin" ? 24 : 12); } else q[key] += (goal[key] - q[key]) * follow(key === "y" || key === "rl" || key === "ll" ? 20 : 13);
      }
      q.show = goal.show;
      w.root.visible = w.shadow.visible = q.show > .02;
      w.tag.visible = w.root.visible && (roomy || set.cast.indexOf(name) < 2);
      if (w.eyes[1]) w.mat.uniforms.map.value = w.eyes[goal.closed ? 1 : 0];
      const floor = set.ground(q.x, q.z);
      w.floor = w.floor === undefined || still || goal.warp || fresh ? floor : w.floor + (floor - w.floor) * follow(12);
      w.root.position.set(set.X + q.x, w.floor + q.y, set.Z + q.z);
      w.root.rotation.set(0, q.yaw + q.spin, q.roll + q.sway, "YXZ");
      w.root.scale.set(SCALE * max(.01, q.show), SCALE * (1.5 - q.show * .5), SCALE * max(.01, q.show)); // stretched thin while teleporting
      w.torso.rotation.set(q.lean, q.twist, 0);
      w.r.rotation.set(q.rx, 0, q.rz); w.l.rotation.set(q.lx, 0, q.lz); w.rl.rotation.x = q.rl; w.ll.rotation.x = q.ll;
      const turn = clamp(Math.atan2(camera.position.x - set.X - q.x, camera.position.z - set.Z - q.z) - q.yaw, -1, 1);
      w.hy += (turn * q.look - w.hy) * follow(8);
      w.head.rotation.set(clamp(q.hx, -1, .8), clamp(w.hy + q.hy, -1.2, 1.2), q.hz, "YXZ");
      w.shadow.position.set(set.X + q.x, w.floor + .03, set.Z + q.z);
      w.shadow.material.opacity = clamp(1 - max(0, q.y) * .5, .2, 1) * q.show;
      const high = unit * 19;
      w.tag.scale.set(high * w.tag.userData.shape, high, 1);
      w.tag.position.set(set.X + q.x, w.floor + q.y + TALL + .5, set.Z + q.z + .2);
    }
    // Names step over each other instead of piling up
    const placed = [];
    for (const name of set.cast) {
      const w = people[name], { tag } = w;
      if (!tag.visible) continue;
      const spot = tag.position.clone().setY(w.floor + min(0, w.pose.y) + TALL + .5).project(camera), half = tag.scale.x / unit / 2 + 2, high = tag.scale.y / unit + 2, X = spot.x * wide / 2, Y = spot.y * tall / 2;
      let up = 0;
      for (let again = true, n = 0; again && n < 6; n += 1) {
        again = false;
        for (const b of placed) if (abs(X - b.X) < half + b.half && abs(Y + up - b.Y) < high) { up = b.Y + high + .5 - Y; again = true; }
      }
      placed.push({ X, Y: Y + up, half });
      w.lift = w.lift === undefined || still ? up : w.lift + (up - w.lift) * follow(9);
      tag.position.y += w.lift * unit;
    }
    for (const label of Object.values(set.labels)) label.scale.set(unit * 22 * label.userData.shape, unit * 22, 1);
    set.floats = set.floats.filter((f) => (f.age += dt) < 2);
    for (const f of set.floats) {
      const k = f.age / 2;
      tools.icon(f.name, f.x + sin(f.age * 3 + f.r * 6) * .2 + (f.name === "zed" ? k : 0), f.y + k * 1.9, .4, (f.name === "zed" ? .4 + k * .35 : .6) * min(1, f.age * 6));
      const s = set.pool.findLast((one) => one.visible);
      if (s) s.material.opacity = min(1, (1 - k) * 2.2);
    }
  }

  function draw(dt, u) {
    const t = clock.time;
    if (!set.root.parent) { for (const other of Object.values(sets)) scene.remove(other.root); scene.add(set.root); }
    camera.position.set(set.X + (still ? 0 : sin(t * .35) * .22), set.base + 3.5, set.Z + 11.4);
    camera.lookAt(set.X, set.base + 2.15, set.Z);
    camera.updateMatrixWorld();
    act(dt, u);
    sparks.step(dt);
    sky.position.copy(camera.position); stars.position.copy(camera.position);
    moon.position.copy(camera.position).add(new THREE.Vector3(60, 80, -330)); moon.lookAt(camera.position);
    uniforms.flicker.value = still ? 1 : 1 + sin(t * 9) * .018 + sin(t * 23.7) * .014;
    renderer.render(scene, camera);
  }

  function size(box) {
    const w = box.clientWidth, h = box.clientHeight, ratio = min(devicePixelRatio || 1, 1.75);
    if (!w || !h) return;
    wide = w; tall = h;
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
      sparks.scale.value = h * ratio;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  }
  function choose(id, cmd) {
    set = sets[id];
    set.cmd = cmd;
    set.done.clear();
  }
  const keep = (box) => { // leave a picture behind
    const picture = box.querySelector(".screen-still");
    picture.width = canvas.width; picture.height = canvas.height;
    picture.getContext("2d").drawImage(canvas, 0, 0);
  };
  function leave() {
    if (!host) return;
    draw(0, now());
    keep(host);
    host = null;
    canvas.remove();
  }
  const now = () => (want.live ? (clock.time - want.from) : -1);

  function frame(time) {
    running = false;
    if (!host || frozen || document.hidden) return;
    if (time - clock.last < 12) return run(); // no need for more than about 80 pictures a second
    const dt = min(.05, (time - clock.last) / 1000 || 0);
    clock.last = time;
    clock.time += dt;
    size(host);
    draw(dt, now());
    run();
  }
  const run = () => { if (!running && host && !frozen) { running = true; requestAnimationFrame(frame); } };
  document.addEventListener("visibilitychange", () => { clock.last = performance.now(); run(); });

  canvas.addEventListener("webglcontextlost", () => { host = null; canvas.remove(); document.documentElement.classList.remove("has-stage"); });

  const picture = (box, id, cmd, u) => { // one finished moment, without moving
    leave();
    still = true;
    size(box); choose(id, cmd); draw(0, u); keep(box);
    still = false;
  };
  return {
    picture,
    show(box, id, cmd, live) {
      if (host !== box) { leave(); host = box; box.querySelector(".screen-still").after(canvas); }
      choose(id, cmd);
      want.from = clock.time; want.live = live;
      if (!running) clock.last = performance.now();
      frozen = false;
      run();
    },
    freeze() { frozen = true; },
    leave(box) { if (host === box) leave(); },
    resize() { if (host && frozen) { size(host); draw(0, now()); } },
    /** For tests: one exact moment. */
    moment(box, id, cmd, u) { frozen = true; if (host !== box) { leave(); host = box; box.querySelector(".screen-still").after(canvas); } size(box); choose(id, cmd); still = true; draw(0, u); still = false; },
  };
}

/** Which scene belongs to a command: the longest name it starts with. */
function sceneOf(id, code) {
  const scenes = Object.keys(SETS[id]?.scenes ?? {});
  if (code.startsWith("/cmodify")) return code.includes(" -") ? "/cmodify -" : "/cmodify +";
  return scenes.filter((name) => code === name || code.startsWith(`${name} `)).sort((a, b) => b.length - a.length)[0];
}

window.MineStage = {
  /** Prepares a game screen. first: the command it opens with. */
  add(box, id, first) {
    const picture = document.createElement("canvas");
    picture.className = "screen-still";
    picture.setAttribute("aria-hidden", "true");
    box.prepend(picture);
    hosts.set(box, { id, first });
  },
  type(box, code) { ask(box, code, false); },
  go(box, code) { ask(box, code, true); },
  picture(box, code) { last = () => theatre.picture(box, hosts.get(box).id, sceneOf(hosts.get(box).id, code), 2.4); if (theatre) last(); },
  freeze() { last = null; theatre?.freeze(); },
  leave(box) { if (asked === box) last = asked = null; theatre?.leave(box); },
  get theatre() { return theatre; }, sceneOf,
};
let last = null, asked = null; // what to show, and where, in case the village is not ready yet
function ask(box, code, live) {
  const { id } = hosts.get(box);
  asked = box;
  last = () => theatre.show(box, id, sceneOf(id, code), live);
  if (theatre) last();
}
const begin = () => open().then(async (ready) => {
  for (const [box, { id, first }] of hosts) { await pause(); ready.picture(box, id, sceneOf(id, first), 2.4); }
  theatre = ready;
  document.documentElement.classList.add("has-stage");
  last?.();
  addEventListener("resize", () => ready.resize());
}).catch((error) => console.error("The village could not be built, so the screens only show text:", error));
// Only worth building once someone gets close to a screen
const near = new IntersectionObserver((seen) => { if (seen.some((one) => one.isIntersecting)) { near.disconnect(); begin(); } }, { rootMargin: "120px" });
addEventListener("DOMContentLoaded", () => { for (const box of hosts.keys()) near.observe(box); });
