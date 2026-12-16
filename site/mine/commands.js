/* The player guide. Each topic with commands gets a small game screen that types them into the chat,
   and every command gets a Copy button. On each command:
   data-result: what happens next. data-who: who types it, if not you. data-copy: the part worth copying. */
(() => {
  "use strict";
  const NAME = "Felix"; // the friend in the examples
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const make = (tag, className, text = "") => Object.assign(document.createElement(tag), { className, textContent: text });

  /* ---------- Copy ---------- */
  const status = make("div", "");
  status.setAttribute("role", "status");
  status.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)";
  document.body.append(status);

  function addCopy(row) {
    const button = make("button", "command-copy", "Copy");
    let timer;
    button.type = "button";
    button.setAttribute("aria-label", `Copy ${row.code}`);
    button.addEventListener("click", async () => {
      const example = row.copy ?? row.code;
      const text = example.split(NAME)[0]; // stop where a name goes, so the example never ends up in the game
      let said = "Copied";
      try { await navigator.clipboard.writeText(text); } catch { said = "Failed"; }
      button.textContent = said;
      button.classList.toggle("is-copied", said === "Copied");
      status.textContent = said === "Copied" ? `Copied ${text}` : "Couldn’t copy. Type it instead.";
      clearTimeout(timer);
      timer = setTimeout(() => { button.textContent = "Copy"; button.classList.remove("is-copied"); status.textContent = ""; }, 1800);
    });
    row.li.append(button);
  }

  /* ---------- The game screens ---------- */
  const everything = [...document.querySelectorAll(".commands code")].map((code) => code.textContent.match(/^\/\S+/)[0]);
  const names = [...new Set(everything)].sort();

  function screen(topic) {
    const list = topic.querySelector(".commands");
    const rows = [...list.children].map((li) => ({ li, code: li.querySelector("code").textContent, copy: li.dataset.copy, result: li.dataset.result, who: li.dataset.who }));
    const box = make("div", "screen"), who = make("div", "screen-who"), says = make("div", "screen-says"), hints = make("ul", "screen-list");
    const bar = make("div", "screen-bar"), typed = make("span", ""), pause = make("button", "screen-pause");
    pause.type = "button";
    for (const el of [who, says, hints, bar]) el.setAttribute("aria-hidden", "true");
    bar.append(typed, document.createElement("i"));
    box.append(who, says, hints, bar, pause);
    list.before(box);

    let at = 0, run = 0, playing = !still.matches, seen = false;
    const label = () => pause.setAttribute("aria-label", `${playing ? "Pause" : "Play"} the examples`);
    const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });

    function stage(row) {
      rows.forEach((r) => r.li.classList.toggle("is-on", r === row));
      who.replaceChildren(row.who ? make("b", "", row.who) : "You", " typing");
      says.hidden = hints.hidden = true;
      bar.hidden = false;
      typed.textContent = "";
    }
    function finish(row) {
      hints.hidden = bar.hidden = true;
      says.hidden = false;
      says.textContent = row.result;
    }
    // Types one command. A newer run, a pause or leaving the window stops it.
    async function play(row) {
      const mine = ++run, text = row.code;
      stage(row);
      if (still.matches) { typed.textContent = text; says.hidden = false; says.textContent = row.result; return false; }
      await wait(350);
      for (let i = 1; i <= text.length; i += 1) {
        if (mine !== run) return false;
        typed.textContent = text.slice(0, i);
        const match = text[i - 1] === " " || text.slice(0, i).includes(" ") ? [] : names.filter((n) => n.startsWith(text.slice(0, i))).slice(0, 4);
        hints.hidden = !match.length;
        hints.replaceChildren(...match.map((n) => make("li", "", n)));
        await wait(i === 1 ? 260 : 62);
      }
      await wait(650);
      if (mine !== run) return false;
      finish(row);
      await wait(2100);
      return mine === run;
    }
    async function cycle() {
      while (playing && seen) {
        if (!await play(rows[at])) return;
        at = (at + 1) % rows.length;
      }
    }
    function stop() { run += 1; }

    pause.addEventListener("click", () => {
      playing = !playing;
      label();
      if (playing) cycle(); else { stop(); finish(rows[at]); }
    });
    rows.forEach((row, i) => {
      const button = make("button", "command-play"), code = row.li.querySelector("code");
      button.type = "button";
      code.replaceWith(button);
      button.append(code);
      button.setAttribute("aria-describedby", (row.li.querySelector("p").id = `${topic.id}-${i}`));
      // Picking a command shows that one and stays on it.
      button.addEventListener("click", () => { playing = false; label(); at = i; play(row); });
      addCopy(row);
    });
    label();
    stage(rows[0]);
    if (still.matches) { pause.hidden = true; play(rows[0]); }
    return {
      box, rows,
      show(on) { if (on === seen) return; seen = on; if (on && playing) cycle(); else if (!on && playing) stop(); },
    };
  }
  const screens = [...document.querySelectorAll(".topic")].filter((topic) => topic.querySelector(".commands")).map(screen);

  // Only the screen closest to the middle of the window plays.
  let queued = false;
  function choose() {
    queued = false;
    const middle = innerHeight / 2;
    let best = null, least = Infinity;
    for (const s of screens) {
      const r = s.box.getBoundingClientRect(), off = Math.abs((r.top + r.bottom) / 2 - middle);
      if (r.bottom > 60 && r.top < innerHeight - 60 && off < least) { best = s; least = off; }
    }
    screens.forEach((s) => s.show(s === best && !document.hidden));
  }
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(choose); } };
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later);
  document.addEventListener("visibilitychange", choose);
  choose();
})();
