# xQcUpdates Minecraft

The website of the xQcUpdates Christmas Minecraft server: how to join, how to link a Discord account, and a guide to the player commands.

Plain HTML, CSS and JavaScript. Everything that gets published is in `site/`.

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

Two things to set for the new address, in both `site/index.html` and `site/players.html`:

- `og:image` has to be a full address, such as `https://your-domain/assets/share-card.jpg`, or Discord shows no picture.
- Both pages ask search engines not to list them. Remove the `robots` line to change that.

## Change it

| What | Where |
| --- | --- |
| Join and setup page | `site/index.html` |
| Player commands | `site/players.html` |
| People on the tree | `site/mine/people.js` |
| Players in the village | `site/mine/src/crew.js`, skins in `site/mine/src/tex/crew/` |
| The /link walkthrough | `site/mine/scenes.js` |

The 3D opening is bundled. After changing anything in `site/mine/src`:

```sh
npm install
npm run build
```

The photos on the tree load from `cdn.fibo.lol`, the address at the top of `people.js`. Everything else is in this repository.

See [CREDITS.md](CREDITS.md) for third-party work.
