// PriceProof views: every screen of the site as a string of HTML, built
// from the deal data alone. The board with its verdict chips and price
// comparisons, one page per deal, one page per store, one page per
// category, and an index of every store on the board.

import {
  clockUtc,
  esc,
  freshness,
  freshnessTier,
  money,
  pctOff,
  priceLabel,
  savedAmount,
  slugify,
  wasLabel,
} from "./format.js";
import {
  dealScore,
  isRealDeal,
  verdictCounts,
  verdictLabel,
  verdicts,
} from "./score.js";
import {
  boardHash,
  discountSteps,
  matchGroups,
  siblingsOf,
  sortOrders,
} from "./state.js";

function verdictPill(deal) {
  return (
    '<span class="pill pill-' +
    deal.verdict +
    '" title="' +
    esc(verdicts[deal.verdict].hint) +
    '">' +
    esc(verdictLabel(deal.verdict)) +
    "</span>"
  );
}

function compareLine(deals, deal) {
  const sibs = siblingsOf(deals, deal);
  if (!sibs.length) return "";
  const parts = sibs.map(
    (s) =>
      '<a href="#/deal/' +
      s.id +
      '">' +
      esc(s.store) +
      " " +
      esc(priceLabel(s)) +
      "</a>",
  );
  return (
    '<p class="compare">Same product: ' + parts.join(" &middot; ") + "</p>"
  );
}

export function cardHtml(deals, deal, now) {
  const pct = pctOff(deal);
  return (
    '<article class="card card-' +
    deal.verdict +
    '">' +
    '<div class="card-top">' +
    '<a class="card-store" href="#/store/' +
    slugify(deal.store) +
    '">' +
    esc(deal.store) +
    "</a>" +
    '<span class="off-badge">' +
    pct +
    "% off</span>" +
    "</div>" +
    '<h3 class="card-title"><a href="#/deal/' +
    deal.id +
    '">' +
    esc(deal.title) +
    "</a></h3>" +
    '<p class="card-price"><span class="now">' +
    esc(priceLabel(deal)) +
    '</span> <span class="was">' +
    esc(wasLabel(deal)) +
    '</span> <span class="save">save ' +
    esc(money(savedAmount(deal))) +
    "</span></p>" +
    '<div class="card-meta">' +
    verdictPill(deal) +
    '<span class="fresh fresh-' +
    freshnessTier(deal.checked, now) +
    '" title="Price checked ' +
    esc(deal.checked) +
    '">' +
    esc(freshness(deal.checked, now)) +
    " &middot; " +
    clockUtc(deal.checked) +
    "</span>" +
    "</div>" +
    compareLine(deals, deal) +
    '<p class="card-actions"><a class="go" href="' +
    esc(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    esc(deal.store) +
    ' &#8599;</a> <a class="why" href="#/deal/' +
    deal.id +
    '">Proof &amp; verdict</a></p>' +
    "</article>"
  );
}

export function totalsHtml(deals) {
  const stores = new Set(deals.map((d) => d.store));
  const cats = new Set(deals.map((d) => d.category));
  const avg =
    Math.round(
      (deals.reduce((sum, d) => sum + pctOff(d), 0) / deals.length) * 10,
    ) / 10;
  const lows = deals.filter((d) => d.verdict === "true-low").length;
  const compared = matchGroups(deals).length;
  const best = deals.reduce((a, b) => (savedAmount(b) > savedAmount(a) ? b : a));
  const cells = [
    [deals.length, "deals checked tonight"],
    [stores.size, "stores"],
    [cats.size, "categories"],
    [avg + "%", "average cut"],
    [lows, "true lows"],
    [compared, "products compared across stores"],
  ];
  return (
    '<div class="totals">' +
    cells
      .map(
        (c) =>
          '<div class="total"><span class="total-num">' +
          esc(String(c[0])) +
          '</span><span class="total-label">' +
          esc(c[1]) +
          "</span></div>",
      )
      .join("") +
    '<p class="totals-note">Biggest single saving on the board: ' +
    esc(money(savedAmount(best))) +
    " on " +
    esc(best.title) +
    " at " +
    esc(best.store) +
    ".</p></div>"
  );
}

// One chip per verdict, with its count: the fastest honest summary of the
// board, and a working filter - clicking a chip filters the board to it.
export function verdictChipsHtml(deals, st) {
  const counts = verdictCounts(deals);
  const chip = (key, label) => {
    const active = st.verdict === key;
    const next = { ...st, verdict: active ? "" : key };
    return (
      '<a class="chip chip-' +
      (key || "all") +
      (active ? " chip-on" : "") +
      '" href="' +
      boardHash(next) +
      '">' +
      esc(label) +
      ' <span class="chip-n">' +
      (key ? counts[key] : counts.all) +
      "</span></a>"
    );
  };
  return (
    '<nav class="chips" aria-label="Filter by verdict">' +
    chip("", "All deals") +
    Object.keys(verdicts)
      .map((k) => chip(k, verdicts[k].label))
      .join("") +
    '<a class="chip chip-stores" href="#/stores">All ' +
    new Set(deals.map((d) => d.store)).size +
    " stores &#8599;</a>" +
    "</nav>"
  );
}

// The same product at several stores, side by side: the board's proof that
// a "deal" was compared, not just collected.
export function compareStripHtml(deals) {
  const groups = matchGroups(deals).slice(0, 6);
  if (!groups.length) return "";
  const rows = groups
    .map((g) => {
      const cells = g.deals
        .map(
          (d, i) =>
            '<span class="cmp-cell' +
            (i === 0 ? " cmp-best" : "") +
            '"><a href="#/deal/' +
            d.id +
            '">' +
            esc(d.store) +
            "</a> " +
            esc(priceLabel(d)) +
            (i === 0 ? " &#10003;" : "") +
            "</span>",
        )
        .join('<span class="cmp-sep">vs</span>');
      return (
        '<li><span class="cmp-title">' +
        esc(g.title) +
        ":</span> " +
        cells +
        "</li>"
      );
    })
    .join("");
  return (
    '<section class="compare-strip"><h2>Same product, checked at several stores</h2><ul>' +
    rows +
    "</ul></section>"
  );
}

export function savingsStripHtml(deals) {
  const top = [...deals]
    .filter(isRealDeal)
    .sort((a, b) => savedAmount(b) - savedAmount(a))
    .slice(0, 3);
  return (
    '<section class="top-strip"><h2>Biggest savings tonight</h2><ol class="podium">' +
    top
      .map(
        (d, i) =>
          '<li><span class="rank">' +
          (i + 1) +
          '</span> <a href="#/deal/' +
          d.id +
          '">' +
          esc(d.title) +
          '</a> <span class="podium-meta">at ' +
          esc(d.store) +
          " &middot; " +
          esc(priceLabel(d)) +
          " &middot; save " +
          esc(money(savedAmount(d))) +
          " &middot; " +
          pctOff(d) +
          "% off &middot; " +
          esc(verdictLabel(d.verdict)) +
          "</span></li>",
      )
      .join("") +
    "</ol></section>"
  );
}

function options(values, current, allLabel) {
  let out = '<option value="">' + esc(allLabel) + "</option>";
  for (const v of values) {
    out +=
      '<option value="' +
      esc(v) +
      '"' +
      (v === current ? " selected" : "") +
      ">" +
      esc(v) +
      "</option>";
  }
  return out;
}

export function toolbarHtml(deals, st) {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const sortOpts = Object.entries(sortOrders)
    .map(
      ([k, label]) =>
        '<option value="' +
        k +
        '"' +
        (st.sort === k ? " selected" : "") +
        ">" +
        esc(label) +
        "</option>",
    )
    .join("");
  const minOpts = discountSteps
    .map(
      (n) =>
        '<option value="' +
        n +
        '"' +
        (st.min === n ? " selected" : "") +
        ">" +
        (n === 0 ? "Any discount" : n + "% off or more") +
        "</option>",
    )
    .join("");
  return (
    '<form class="toolbar" id="toolbar">' +
    '<label class="search">Search <input type="search" id="f-q" placeholder="headphones, TV, VPN..." value="' +
    esc(st.q) +
    '"></label>' +
    '<label>Category <select id="f-cat">' +
    options(cats, st.cat, "All categories") +
    "</select></label>" +
    '<label>Store <select id="f-store">' +
    options(stores, st.store, "All stores") +
    "</select></label>" +
    '<label>Discount <select id="f-min">' +
    minOpts +
    "</select></label>" +
    '<label>Sort <select id="f-sort">' +
    sortOpts +
    "</select></label>" +
    '<label class="real-toggle"><input type="checkbox" id="f-real"' +
    (st.real ? " checked" : "") +
    "> Real deals only</label>" +
    "</form>"
  );
}

export function boardHtml(deals, st, shown, now) {
  const grid = shown.length
    ? '<div class="grid">' +
      shown.map((d) => cardHtml(deals, d, now)).join("") +
      "</div>"
    : '<p class="empty">No deal matches those filters. Loosen one and the board fills again.</p>';
  return (
    toolbarHtml(deals, st) +
    verdictChipsHtml(deals, st) +
    savingsStripHtml(deals) +
    compareStripHtml(deals) +
    '<section><h2 class="board-count">' +
    shown.length +
    " of " +
    deals.length +
    " deals" +
    (st.verdict
      ? " &middot; " + esc(verdictLabel(st.verdict)) + " only"
      : "") +
    "</h2>" +
    grid +
    "</section>"
  );
}

export function dealHtml(deals, deal, now) {
  const sibs = siblingsOf(deals, deal);
  let compare = "";
  if (sibs.length) {
    const rows = [deal, ...sibs]
      .sort((a, b) => a.price - b.price)
      .map(
        (d, i) =>
          "<tr" +
          (i === 0 ? ' class="best-row"' : "") +
          '><td><a href="#/deal/' +
          d.id +
          '">' +
          esc(d.store) +
          "</a></td><td>" +
          esc(priceLabel(d)) +
          "</td><td>" +
          esc(wasLabel(d)) +
          "</td><td>" +
          pctOff(d) +
          "%</td><td>" +
          esc(verdictLabel(d.verdict)) +
          "</td></tr>",
      )
      .join("");
    compare =
      '<section class="compare-box"><h2>Same product, other stores</h2>' +
      '<table class="compare-table"><thead><tr><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th>Verdict</th></tr></thead><tbody>' +
      rows +
      "</tbody></table></section>";
  }
  return (
    '<p class="crumbs"><a href="#/">&larr; All deals</a> &middot; <a href="#/category/' +
    slugify(deal.category) +
    '">' +
    esc(deal.category) +
    '</a> &middot; <a href="#/store/' +
    slugify(deal.store) +
    '">' +
    esc(deal.store) +
    "</a></p>" +
    '<article class="deal-page">' +
    "<h1>" +
    esc(deal.title) +
    "</h1>" +
    '<p class="card-price big"><span class="now">' +
    esc(priceLabel(deal)) +
    '</span> <span class="was">' +
    esc(wasLabel(deal)) +
    '</span> <span class="off-badge">' +
    pctOff(deal) +
    '% off</span> <span class="save">save ' +
    esc(money(savedAmount(deal))) +
    "</span></p>" +
    '<div class="card-meta">' +
    verdictPill(deal) +
    '<span class="fresh fresh-' +
    freshnessTier(deal.checked, now) +
    '">' +
    esc(freshness(deal.checked, now)) +
    "</span>" +
    '<span class="score">Deal score ' +
    dealScore(deal) +
    "</span>" +
    "</div>" +
    '<h2>Why this verdict</h2><p>' +
    esc(deal.note) +
    "</p>" +
    '<h2>The check</h2><dl class="check-list">' +
    "<dt>Store</dt><dd>" +
    esc(deal.store) +
    "</dd>" +
    "<dt>Price read from</dt><dd>" +
    esc(deal.source) +
    "</dd>" +
    "<dt>Checked</dt><dd>" +
    esc(deal.checked) +
    " (" +
    clockUtc(deal.checked) +
    ")</dd>" +
    "<dt>Who can buy it</dt><dd>" +
    esc(deal.region) +
    "</dd>" +
    "</dl>" +
    '<p><a class="go big-go" href="' +
    esc(deal.url) +
    '" target="_blank" rel="noopener">View this deal at ' +
    esc(deal.store) +
    " &#8599;</a></p>" +
    "</article>" +
    compare
  );
}

function storeStats(storeDeals) {
  const avg =
    Math.round(
      (storeDeals.reduce((s, d) => s + pctOff(d), 0) / storeDeals.length) * 10,
    ) / 10;
  const lows = storeDeals.filter((d) => d.verdict === "true-low").length;
  const best = storeDeals.reduce((a, b) =>
    savedAmount(b) > savedAmount(a) ? b : a,
  );
  return { avg, lows, best };
}

export function storeHtml(deals, store, now) {
  const mine = deals.filter((d) => d.store === store);
  const s = storeStats(mine);
  const cats = [...new Set(mine.map((d) => d.category))].sort();
  return (
    '<p class="crumbs"><a href="#/">&larr; All deals</a> &middot; <a href="#/stores">All stores</a></p>' +
    '<section class="landing"><h1>' +
    esc(store) +
    "</h1>" +
    '<p class="landing-stats">' +
    mine.length +
    " deals checked tonight &middot; average cut " +
    s.avg +
    "% &middot; " +
    s.lows +
    " true lows &middot; biggest saving " +
    esc(money(savedAmount(s.best))) +
    " on " +
    esc(s.best.title) +
    "</p>" +
    '<p class="landing-cats">On this page: ' +
    cats
      .map(
        (c) =>
          '<a href="#/category/' + slugify(c) + '">' + esc(c) + "</a>",
      )
      .join(" &middot; ") +
    "</p>" +
    '<div class="grid">' +
    [...mine]
      .sort((a, b) => dealScore(b) - dealScore(a))
      .map((d) => cardHtml(deals, d, now))
      .join("") +
    "</div></section>"
  );
}

export function categoryHtml(deals, category, now) {
  const mine = deals.filter((d) => d.category === category);
  const stores = [...new Set(mine.map((d) => d.store))].sort();
  return (
    '<p class="crumbs"><a href="#/">&larr; All deals</a></p>' +
    '<section class="landing"><h1>' +
    esc(category) +
    "</h1>" +
    '<p class="landing-stats">' +
    mine.length +
    " deals across " +
    stores.length +
    " stores: " +
    stores.map((s) => esc(s)).join(", ") +
    "</p>" +
    '<div class="grid">' +
    [...mine]
      .sort((a, b) => dealScore(b) - dealScore(a))
      .map((d) => cardHtml(deals, d, now))
      .join("") +
    "</div></section>"
  );
}

// Every store on the board with its numbers: the breadth of the board on
// one page, and the front door to each store's own page.
export function storesHtml(deals) {
  const byStore = new Map();
  for (const d of deals) {
    if (!byStore.has(d.store)) byStore.set(d.store, []);
    byStore.get(d.store).push(d);
  }
  const rows = [...byStore.entries()]
    .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
    .map(([store, list]) => {
      const s = storeStats(list);
      return (
        '<li><a class="store-name" href="#/store/' +
        slugify(store) +
        '">' +
        esc(store) +
        '</a> <span class="store-meta">' +
        list.length +
        " deals &middot; avg " +
        s.avg +
        "% off &middot; " +
        s.lows +
        " true lows &middot; best saving " +
        esc(money(savedAmount(s.best))) +
        "</span></li>"
      );
    })
    .join("");
  return (
    '<p class="crumbs"><a href="#/">&larr; All deals</a></p>' +
    '<section class="landing"><h1>Every store on the board</h1>' +
    '<p class="landing-stats">' +
    byStore.size +
    " stores, " +
    deals.length +
    " deals, every price checked tonight.</p>" +
    '<ul class="store-index">' +
    rows +
    "</ul></section>"
  );
}
