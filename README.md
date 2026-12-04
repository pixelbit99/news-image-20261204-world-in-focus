# news-image-20261204-world-in-focus

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/pixelbit99/news-image-20261204-world-in-focus/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/pixelbit99/news-image-20261204-world-in-focus/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

An original illustrated early edition of 4 December 2026 world news, covering Hormuz, Ukraine, Sudan, US–China technology and Australia. Reporting is cut at 00:25 UTC; the image preserves attribution and uncertainty and is output deterministically without network access.

![World in Focus — 4 December 2026](entry.png)

## Run it

```sh
node main.ts ./output
```

With no argument the program writes `/output/entry.png`, the bounty's required path. It runs on Node 22.18 or later using the standard library alone. No installation or rendering step is needed to run the entry.

## Sources and authoring

[SOURCES.md](SOURCES.md) records the reporting links, original publication times, date interpretation, and the treatment of unverified claims. The original editable artwork is [news.svg](news.svg).

The optional authoring step requires DejaVu Sans fonts and the pinned development renderer:

```sh
npm install --ignore-scripts
npm run render
```

This regenerates `entry.png` from the SVG. The submission runtime does not invoke it.

---

<sub>Entered on [make.fun](https://make.fun/?ref=5d2gjk5h&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
