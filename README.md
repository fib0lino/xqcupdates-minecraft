# xQcUpdates Minecraft

The website of the xQcUpdates Christmas Minecraft server: how to join, how to link a Discord account, and a guide to the player commands.

Plain HTML, CSS and JavaScript. Everything that gets published is in `site/`; pictures, fonts and videos are already hosted and linked.

## Run it

```sh
npm start    # http://127.0.0.1:8124, needs Python 3
```

## Publish it

On Cloudflare, with your own account:

```sh
npx wrangler login
npm run deploy
```

It goes live on a `workers.dev` address. For your own domain, add the `routes` line shown in `wrangler.jsonc`.

Any other static host works too: upload the contents of `site/`, without `site/mine/src`.

Both pages ask search engines not to list them. To change that, remove the `robots` line in `site/index.html` and `site/players.html`.

## Change it

| What | Where |
| --- | --- |
| Join and setup page | `site/index.html` |
| Player commands | `site/players.html` |
| People on the tree | `site/mine/people.js` |
| Players with their own skin | `site/mine/src/crew.js`, skins in `site/mine/src/tex/crew/` |
| Everyone else in the village | `site/mine/src/guests.js` |
| The /link walkthrough | `site/mine/scenes.js` |

The 3D scenes (the opening, and the players acting out commands) are bundled. After changing anything in `site/mine/src`:

```sh
npm install
npm run build
```

Pictures, fonts and videos load from `cdn.fibo.lol`, so there is nothing to upload. To use your own picture, put it in `site/` and change its link.

See [CREDITS.md](CREDITS.md) for third-party work.
