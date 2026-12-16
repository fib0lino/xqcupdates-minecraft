// Splits ../site in two:
//   public/  the two HTML pages, for https://fibo.lol/xqcupdates/
//   cdn/     everything else, for https://cdn.fibo.lol/xqcupdates/
// Each version of the files gets its own folder, named after its content, so browsers can keep them for a year.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const here = import.meta.dirname, from = path.join(here, "../site"), photos = path.join(here, "../avatars");
const CDN = "https://cdn.fibo.lol/xqcupdates/";
const PAGES = ["index.html", "players.html"], SKIP = ["mine/src"];
const LICENSES = `3D: three.js, MIT. Font Monocraft: Idrees Hassan, SIL OFL 1.1. Animation: GSAP standard license.
Chat font: Reddit Sans, SIL OFL 1.1 (mine/discord/reddit-sans-LICENSE.txt). Emoji: Twemoji, CC-BY 4.0.
`;

const files = fs.readdirSync(from, { recursive: true, withFileTypes: true }).filter((f) => f.isFile())
  .map((f) => path.relative(from, path.join(f.parentPath, f.name)))
  .filter((f) => !PAGES.includes(f) && !SKIP.some((s) => f === s || f.startsWith(`${s}/`))).sort();
const hash = createHash("sha256").update(LICENSES);
for (const f of files) hash.update(f).update(fs.readFileSync(path.join(from, f)));
const version = hash.digest("hex").slice(0, 10), base = `${CDN}${version}/`;

// The files, with the paths written inside scripts pointing at the CDN. Paths in CSS are relative to the CSS file and just work.
const root = path.join(here, "cdn/xqcupdates"), out = path.join(root, version);
fs.rmSync(out, { recursive: true, force: true });
for (const f of files) {
  const to = path.join(out, f);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  if (f.endsWith(".js") && !/bundle|\.min\./.test(f)) fs.writeFileSync(to, fs.readFileSync(path.join(from, f), "utf8").replace(/(["'`(])(?=(?:mine|assets)\/)/g, `$1${base}`));
  else fs.copyFileSync(path.join(from, f), to);
}
fs.writeFileSync(path.join(out, "mine/licenses.txt"), LICENSES);

// The version before this one stays up, for pages that are still open in someone's browser.
const old = fs.readdirSync(root).filter((d) => /^[0-9a-f]{10}$/.test(d) && d !== version)
  .sort((a, b) => fs.statSync(path.join(root, b)).mtimeMs - fs.statSync(path.join(root, a)).mtimeMs);
for (const d of old.slice(1)) fs.rmSync(path.join(root, d), { recursive: true });

// Members' photos: their names already change with their content.
fs.rmSync(path.join(root, "avatars"), { recursive: true, force: true });
fs.mkdirSync(path.join(root, "avatars"), { recursive: true });
for (const [, f] of fs.readFileSync(path.join(from, "mine/people.js"), "utf8").matchAll(/"(\d+\.[0-9a-f]+\.webp)"/g)) fs.copyFileSync(path.join(photos, f), path.join(root, "avatars", f));
fs.writeFileSync(path.join(here, "cdn/_headers"), `/*
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=31536000, immutable
  X-Content-Type-Options: nosniff
  X-Robots-Tag: noindex, nofollow
`);

// The pages
const site = path.join(here, "public/xqcupdates");
fs.rmSync(path.join(here, "public"), { recursive: true, force: true });
fs.mkdirSync(site, { recursive: true });
for (const page of PAGES) {
  const html = fs.readFileSync(path.join(from, page), "utf8")
    .replace(/(\s(?:src|href|poster|content)=")([\w./-]+)(\?[^"]*)?(?=")/g, (all, start, file) => files.includes(file) ? `${start}${base}${file}` : all)
    .replace(/<meta charset="utf-8">/i, '$&\n  <link rel="preconnect" href="https://cdn.fibo.lol">\n  <link rel="preconnect" href="https://cdn.fibo.lol" crossorigin>');
  const missed = html.match(/["'(](?:mine|assets)\/[^"')]*/g);
  if (missed) throw new Error(`${page} still has local paths: ${missed.join(" ")}`);
  fs.writeFileSync(path.join(site, page), html);
}
fs.writeFileSync(path.join(here, "public/_headers"), "/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n");
console.log(version);
