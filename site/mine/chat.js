/* The player guide's chat. Every command on the page becomes a button that copies it, and the bar at
   the bottom completes commands the way the game does: type / and pick one.
   data-copy: the part worth copying when the example has a name in it. data-hint: what the command does. */
(() => {
  "use strict";
  if (!navigator.clipboard) return;
  const bar = document.createElement("div");
  bar.className = "chat-bar";
  bar.innerHTML = `
    <div class="chat-news" role="status"></div>
    <ul class="chat-list" id="chat-list" role="listbox" aria-label="Commands" hidden></ul>
    <input type="text" role="combobox" aria-label="Find a command" aria-controls="chat-list" aria-expanded="false" aria-autocomplete="list"
      autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done">`;
  const news = bar.querySelector(".chat-news"), list = bar.querySelector(".chat-list"), input = bar.querySelector("input");
  input.placeholder = matchMedia("(hover: hover)").matches ? "Press T, then type / to find a command" : "Type / to find a command";

  const commands = [...document.querySelectorAll(".chat-help dt code, .chat code[data-hint]")].map((code) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chat-command";
    code.replaceWith(button);
    button.append(code);
    const text = code.dataset.copy ?? code.textContent;
    const item = { button, text, partial: "copy" in code.dataset, shown: code.textContent, hint: code.dataset.hint ?? button.closest("div").querySelector("dd").textContent };
    button.setAttribute("aria-label", `Copy ${item.shown}`);
    button.addEventListener("click", () => copy(item));
    return item;
  }).sort((a, b) => a.shown.localeCompare(b.shown));

  let newsTimer, found = [], at = 0;
  function say(text) {
    clearTimeout(newsTimer);
    news.textContent = text;
    news.classList.add("is-new");
    newsTimer = setTimeout(() => news.classList.remove("is-new"), 4000);
  }
  async function copy({ button, text, partial }) {
    try {
      await navigator.clipboard.writeText(text);
      say(partial ? `Copied! Paste ${text.trim()} in the game chat and add the rest.` : `Copied! Paste ${text} in the game chat.`);
      button.classList.add("is-copied");
      setTimeout(() => button.classList.remove("is-copied"), 2000);
    } catch {
      say("Couldn’t copy. Type it instead.");
    }
  }

  function close() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    commands.forEach((c) => c.button.classList.remove("is-found"));
  }
  function mark(next) {
    at = (next + found.length) % found.length;
    [...list.children].forEach((li, i) => li.setAttribute("aria-selected", String(i === at)));
    input.setAttribute("aria-activedescendant", `chat-${at}`);
    list.children[at].scrollIntoView({ block: "nearest" });
  }
  function search() {
    const words = input.value.trim().toLowerCase(), start = words.replace(/^\/?/, "/");
    const starts = commands.filter((c) => c.shown.toLowerCase().startsWith(start));
    // No command starts like this: look in what they do, so "home" or "friend" work too.
    found = !words ? [] : starts.length ? starts : commands.filter((c) => `${c.shown} ${c.hint}`.toLowerCase().includes(words.replace(/^\//, "")));
    if (!found.length) return close();
    list.replaceChildren(...found.map((c, i) => {
      const li = document.createElement("li"), name = document.createElement("b");
      li.id = `chat-${i}`;
      li.setAttribute("role", "option");
      name.textContent = c.shown;
      li.append(name, c.hint);
      li.addEventListener("pointerdown", (event) => event.preventDefault()); // keep the bar focused
      li.addEventListener("click", () => pick(c));
      return li;
    }));
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    mark(0);
  }
  function pick(command) {
    input.value = "";
    close();
    input.blur();
    copy(command);
    command.button.classList.add("is-found");
    command.button.scrollIntoView({ block: "center" });
    setTimeout(() => command.button.classList.remove("is-found"), 2500);
  }

  input.addEventListener("input", search);
  input.addEventListener("focus", search);
  input.addEventListener("blur", close);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") { input.value = ""; close(); input.blur(); return; }
    if (list.hidden) return;
    if (event.key === "ArrowDown") mark(at + 1);
    else if (event.key === "ArrowUp") mark(at - 1);
    else if (event.key === "Tab" && !event.shiftKey) { input.value = found[at].text; search(); }
    else if (event.key === "Enter") pick(found[at]);
    else return;
    event.preventDefault();
  });
  // The game's own keys: T opens the chat, / opens it with the slash typed.
  addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.target.closest("input, textarea, select")) return;
    if (event.key !== "/" && event.key.toLowerCase() !== "t") return;
    event.preventDefault();
    input.value = event.key === "/" ? "/" : "";
    input.focus();
  });

  document.body.append(bar);
  document.querySelector(".chat-hint").hidden = false;
})();
