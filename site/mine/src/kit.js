/* What the opening scene and the player guide share: materials, sky, lamps and sparkles. */
import * as THREE from "three";
import { KINDS, SX, SZ } from "./terrain.js";

THREE.ColorManagement.enabled = false; // the game mixes light in plain sRGB, so do the same
export const image = (url) => new Promise((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = fail; i.src = url; });

export function pixelTexture(img, { mips = 0, repeat = false } = {}) {
  const t = new THREE.Texture(img);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (mips) { // stop before tiles start bleeding into each other
    const levels = [];
    for (let l = 0; l <= mips; l += 1) {
      const c = document.createElement("canvas");
      c.width = img.width >> l; c.height = img.height >> l;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(l ? levels[l - 1] : img, 0, 0, c.width, c.height);
      levels.push(c);
    }
    t.image = levels[0];
    t.mipmaps = levels;
    t.minFilter = THREE.NearestMipmapLinearFilter;
  }
  t.needsUpdate = true;
  return t;
}

export const uniforms = {
  torch: { value: new THREE.Vector3(0, -99, 0) },
  torchOn: { value: 0 },
  flicker: { value: 1 },
  time: { value: 0 },
  fog: { value: new THREE.Color("#141b3d") },
};
export function blockMaterial(map, extra = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: map }, ...uniforms },
    vertexShader: `
      attribute vec3 lit; centroid varying vec2 vUv; varying vec3 vLit; varying vec3 vPos; varying float vFar;
      void main() {
        vUv = uv; vLit = lit;
        vec4 w = modelMatrix * vec4(position, 1.0); vPos = w.xyz;
        vec4 v = viewMatrix * w; vFar = -v.z;
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: `
      uniform sampler2D map; uniform vec3 torch; uniform float torchOn; uniform float flicker; uniform vec3 fog;
      centroid varying vec2 vUv; varying vec3 vLit; varying vec3 vPos; varying float vFar;
      void main() {
        vec4 t = texture2D(map, vUv);
        if (t.a < .4) discard;
        float near = clamp(1.0 - distance(vPos, torch) / 11.0, 0.0, 1.0);
        vec3 light = vec3(.20, .21, .26)
          + vec3(.36, .45, .74) * pow(vLit.x, 1.35)
          + vec3(1.12, .76, .40) * pow(vLit.y, 1.7) * flicker
          + vec3(1.05, .78, .48) * near * near * torchOn * flicker;
        vec3 c = t.rgb * vLit.z * min(light, vec3(1.32, 1.18, 1.08));
        float haze = smoothstep(52.0, 128.0, vFar) * .72;
        gl_FragColor = vec4(mix(c, fog, haze), 1.0);
      }`,
    ...extra,
  });
}

/** For things that never move: no need to work out their place again every frame. */
export function fixed(thing) { thing.updateMatrix(); thing.matrixAutoUpdate = false; return thing; }

export function bufferOf({ pos, uv, lit, index }) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("lit", new THREE.Float32BufferAttribute(lit, 3));
  g.setIndex(index);
  return g;
}

export function skyOf(moonImg, cloudImg) {
  // Sky: gradient, stars, the game's moon and clouds
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 24, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: "varying vec3 p; void main() { p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `varying vec3 p; void main() {
      float h = p.y;
      vec3 c = mix(vec3(.31, .22, .40), vec3(.10, .13, .31), smoothstep(-.04, .20, h));
      c = mix(c, vec3(.025, .035, .11), smoothstep(.16, .62, h));
      gl_FragColor = vec4(c, 1.0); }`,
  }));
  const starAt = [];
  for (let i = 0; i < 900; i += 1) {
    const a = Math.random() * Math.PI * 2, y = Math.random() ** .8 * .95 + .04, r = Math.sqrt(1 - Math.min(.99, y * y));
    starAt.push(Math.cos(a) * r * 380, y * 380, Math.sin(a) * r * 380);
  }
  const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(starAt, 3)),
    new THREE.PointsMaterial({ color: "#dfe6ff", size: 2, sizeAttenuation: false, transparent: true, opacity: .75, depthWrite: false }));
  const moon = new THREE.Mesh(new THREE.PlaneGeometry(74, 74), new THREE.MeshBasicMaterial({ map: pixelTexture(moonImg), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
  const cloudMap = pixelTexture(cloudImg, { repeat: true });
  cloudMap.repeat.set(.22, .22);
  const clouds = new THREE.Mesh(new THREE.PlaneGeometry(680, 680), new THREE.MeshBasicMaterial({ map: cloudMap, transparent: true, opacity: .2, color: "#b7c4ff", depthWrite: false, side: THREE.DoubleSide }));
  clouds.rotation.x = -Math.PI / 2;
  clouds.position.set(SX / 2, 108, -90);
  return { sky, stars, moon, clouds };
}

// Soft halos around every lamp
export function haloTexture() {
  const halo = document.createElement("canvas");
  halo.width = halo.height = 64;
  const hctx = halo.getContext("2d"), grad = hctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgb(255 255 255 / .75)"); grad.addColorStop(.25, "rgb(255 255 255 / .22)"); grad.addColorStop(1, "rgb(255 255 255 / 0)");
  hctx.fillStyle = grad; hctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(halo);
}
const COLORS = { lantern: ["#ffb45c", 7], glowstone: ["#ffd98a", 13], window: ["#ffae52", 3], bulb_red: ["#ff5548", 2.4], bulb_gold: ["#ffc34d", 2.4], bulb_blue: ["#58a8ff", 2.4] };
export function halosOf(terrain, haloMap) {
  const found = {};
  terrain.blocks.forEach((id, i) => {
    const name = KINDS[id]?.[0];
    if (!COLORS[name]) return;
    const x = i % SX, z = Math.floor(i / SX) % SZ, y = Math.floor(i / (SX * SZ));
    (found[name] ||= []).push(x + .5, y + (name === "lantern" ? .35 : .5), z + (name === "lantern" ? .5 : 1.06));
  });
  return Object.entries(found).map(([name, at]) => {
    return fixed(new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(at, 3)),
      new THREE.PointsMaterial({ map: haloMap, color: COLORS[name][0], size: COLORS[name][1], transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })));
  });
}

/** Small square sparkles, all drawn in one go. */
export class Sparks {
  constructor(max = 900) {
    this.max = max; this.next = 0;
    this.pos = new Float32Array(max * 3).fill(-999); this.vel = new Float32Array(max * 3);
    this.look = new Float32Array(max * 4); this.age = new Float32Array(max).fill(9); this.span = new Float32Array(max).fill(1); this.size = new Float32Array(max);
    this.fall = new Float32Array(max);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute("look", new THREE.BufferAttribute(this.look, 4));
    this.scale = { value: 900 };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { scale: this.scale }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 look; uniform float scale; varying vec3 c;
        void main() { c = look.rgb; vec4 v = viewMatrix * vec4(position, 1.0); gl_PointSize = clamp(scale * look.a / -v.z, 0.0, 40.0); gl_Position = projectionMatrix * v; }`,
      fragmentShader: `varying vec3 c; void main() { // a five pixel cross
        vec2 q = abs(floor(gl_PointCoord * 5.0) - 2.0); if (min(q.x, q.y) > .5) discard;
        gl_FragColor = vec4(c * (q.x + q.y < .5 ? 1.0 : q.x + q.y < 1.5 ? .75 : .35), 1.0); }`,
    }));
    this.points.frustumCulled = false;
  }
  add(x, y, z, vx, vy, vz, color, size, span, fall = 0) {
    const i = this.next; this.next = (i + 1) % this.max;
    this.pos.set([x, y, z], i * 3); this.vel.set([vx, vy, vz], i * 3); this.look.set([...color, 0], i * 4);
    this.busy = true;
    this.age[i] = 0; this.span[i] = span; this.size[i] = size; this.fall[i] = fall;
  }
  burst(at, count, speed, color, size, fall) {
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2, v = speed * (.4 + Math.random() * .6);
      this.add(at.x, at.y, at.z + .4, Math.cos(a) * v, (fall ? Math.random() : Math.sin(a)) * v, Math.abs(Math.sin(a)) * v * .6, color, size, .5 + Math.random() * .5, fall);
    }
  }
  step(dt) {
    if (!this.busy) return; // nothing in the air
    this.busy = false;
    for (let i = 0; i < this.max; i += 1) {
      if (this.age[i] >= this.span[i]) { this.look[i * 4 + 3] = 0; continue; }
      this.busy = true;
      this.age[i] += dt;
      this.vel[i * 3 + 1] -= this.fall[i] * dt;
      for (let a = 0; a < 3; a += 1) this.pos[i * 3 + a] += this.vel[i * 3 + a] * dt;
      this.look[i * 4 + 3] = this.size[i] * Math.sin(Math.min(1, this.age[i] / this.span[i]) * Math.PI);
    }
    this.points.geometry.attributes.position.needsUpdate = this.points.geometry.attributes.look.needsUpdate = true;
  }
}
