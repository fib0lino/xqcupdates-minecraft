# xQcUpdates Minecraft

The website of the xQcUpdates Christmas Minecraft server: how to join, how to link a Discord account, and a guide to the player commands.

Live at <https://fibo.lol/xqcupdates/>.

## Layout

| Folder | Contents |
| --- | --- |
| `site/` | The pages. Plain HTML, CSS and JavaScript |
| `site/mine/src/` | The 3D opening scene (three.js), bundled into `site/mine/hero.bundle.js` |
| `avatars/` | Profile pictures shown on the tree |
| `deploy/` | Build and publishing to Cloudflare |

## Working on it

```sh
npm install
npm start        # http://127.0.0.1:8124
npm run build    # after changing anything in site/mine/src
```

The players in the village, with their skins and animations, are in `site/mine/src/crew.js`. The people on the tree are in `site/mine/people.js`. The player commands are written in `site/players.html`; `site/mine/chat.js` turns them into the chat bar.

## Publishing

```sh
npm run deploy         # files and pages
npm run deploy:files   # files only; the live pages do not change
```

Pages go to `fibo.lol/xqcupdates`, everything else to `cdn.fibo.lol/xqcupdates`. Each version of the files gets its own folder there, so browsers can cache them for a year.

See [CREDITS.md](CREDITS.md) for third-party work.
