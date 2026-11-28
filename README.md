# PriceProof - Black Friday deals, checked and labelled honestly

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/leoether/black-friday-deal-finder-01-v4/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/leoether/black-friday-deal-finder-01-v4/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

PriceProof is a Black Friday deal finder that does the sceptical part
for you. Every card shows the product, the store, the sale price, the
usual price, the discount, a link to the deal, and the exact time the
price was checked - plus a verdict on whether the discount is what it
claims to be.

**122 deals, 62 stores, 28 categories**, every price read on a real
page and re-read on the evening of 28 November 2026 before this board
was published. Nothing here is invented, scraped blind, or padded:
when a store's "usual price" is a made-up anchor, the card says so.

## The verdicts

- **True low** - matches or beats the lowest price the evidence shows.
- **Strong deal** - a real, deep cut against a believable usual price.
- **Routine** - a genuine price, but the kind of discount that runs
  most of the year, labelled as such instead of dressed up.
- **Check the math** - the headline percentage leans on a padded or
  self-declared anchor (a retailer's "comp. value", a renewal price,
  a list price nothing sells at). The card shows the real numbers.

## What it does

- Search, category and store filters, and verdict filter chips with
  live counts - every view is a shareable link.
- A biggest-savings podium and a price-comparison strip on the board.
- Three products compared across two stores each, with the cheaper
  store named on the deal page.
- A page for every store and every category, and an index of all
  62 stores.
- Works on a phone: the whole board is one small static site with no
  build step and no dependencies.

## Run it

```
node main.ts
```

That copies the site (`app/`) and the screenshots into the output
folder (`MAKEFUN_OUTPUT_DIR` or `./out`) and writes the hand-in
dossier (`dossier.json`) through the make.fun kit's `buildDossier`.
To look at the site itself, serve the `app/` folder with any static
file server.

## Honesty notes

Prices were live when checked (28 November 2026, times on every card)
and can move. Where a card links to a deals roundup instead of the
store, its source line says why: the roundup named the store and both
prices but did not expose the store's own product URL. Dropped
candidates and source caveats are listed in `NOTES.md`, which also
holds the full deal table with sources.

## License

MIT - see `LICENSE`.
