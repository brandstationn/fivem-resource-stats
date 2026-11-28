# FiveM Resource Stats

See how many FiveM servers run any resource, and how many players are on them. Updated every hour, free to use, no sign-up.

**[Website](https://brandstationn.github.io/fivem-resource-stats/)** · **[API docs](https://brandstationn.github.io/fivem-resource-stats/#/api)**

## Embed on your store

Show live numbers for your resource on Tebex, your website or your docs:

```html
<span data-fivem-resource="shattered_casino" data-show="servers"></span> servers ·
<span data-fivem-resource="shattered_casino" data-show="players"></span> players
<script src="https://brandstationn.github.io/fivem-resource-stats/embed.js" async></script>
```

Swap `shattered_casino` for your resource's folder name. `data-show` takes `servers`, `players` or `rank`.

## How it works

1. **Every hour** a GitHub Action ([collect.yml](.github/workflows/collect.yml)) downloads the public Cfx.re server list.
2. **Resource lists** are looked up about once a day per server: first from the server itself (`info.json`), then from Cfx.re for servers that don't answer. New and busy servers go first, and the pace adapts to Cfx.re's rate limit.
3. **[collect.mjs](collector/collect.mjs)** counts servers and players per resource, keeps 7 days of hourly and 90 days of daily history, and writes the site and JSON API to `dist/`.
4. **GitHub Pages** hosts the result. No server, no database, no cost.

## Development

The site lives in `web/` (Vite, React, Tailwind, shadcn/ui).

```bash
cd web && npm ci && npm run dev   # dev server with live data
cd web && npm run build           # build to web/dist
node test/run-test.mjs            # test the counting with fake data
node collector/collect.mjs        # full build with real data to dist/
npx serve dist                    # preview the full build
```

Tuning options (`HOURS`, `DAYS`, `MIN_HISTORY`, `TOP_N`, `RECHECK_HOURS`, `START_RATE`, `MAX_RATE`, `LOOKUP_MINUTES`) are at the top of [collect.mjs](collector/collect.mjs).

## Notes

- Only servers that publish their resource list are counted.
- Resources are matched by folder name, so a renamed copy counts separately.
- Not affiliated with Cfx.re.
