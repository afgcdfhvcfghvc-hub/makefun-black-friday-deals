// DealHound's finder: renders the deal grid, search, filters, sorting and the
// per-deal detail view with same-product prices at other stores.
import { DEALS, STORES, CATEGORIES, CHECKED_ON } from './deals.js';
import { discountPct, savedAmount, money, verdict, bestDeal, totalSaved } from './verdict.js';

const app = document.getElementById('app');

const state = { q: '', cat: 'All', store: 'All', minOff: 0, sort: 'discount' };

const STORE_CLASS = { Amazon: 'st-amazon', 'Best Buy': 'st-bestbuy', Target: 'st-target', Walmart: 'st-walmart' };

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function storeBadge(store) {
  return `<span class="store-badge ${STORE_CLASS[store] || ''}">${esc(store)}</span>`;
}

function cardHTML(d) {
  const v = verdict(d);
  const pct = discountPct(d);
  return `<article class="card" data-id="${d.id}">
    <div class="card-top"><span class="cat">${esc(d.cat)}</span>${storeBadge(d.store)}</div>
    <h3 class="card-name"><a href="#/deal/${d.id}">${esc(d.name)}</a></h3>
    <p class="card-note">${esc(d.note)}</p>
    <div class="price-row">
      <span class="sale">${money(d.sale)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="saved">You save ${money(savedAmount(d))}</p>
    <p><span class="verdict ${v.cls}">${v.label}</span></p>
    <p class="checked">Checked ${CHECKED_ON} · ${esc(d.source)}</p>
    <div class="card-actions">
      <a class="btn-buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
      <a class="btn-detail" href="#/deal/${d.id}">Details</a>
    </div>
  </article>`;
}

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.cat !== 'All' && d.cat !== state.cat) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountPct(d) < state.minOff) return false;
    if (q && !(d.name + ' ' + d.store + ' ' + d.cat).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === 'discount') list.sort((a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a));
  if (state.sort === 'price') list.sort((a, b) => a.sale - b.sale);
  if (state.sort === 'saved') list.sort((a, b) => savedAmount(b) - savedAmount(a));
  if (state.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function options(values, current, allLabel) {
  return values.map((v) => `<option value="${esc(v)}"${v === current ? ' selected' : ''}>${v === 'All' ? allLabel : esc(v)}</option>`).join('');
}

function renderList() {
  const list = applyFilters();
  const best = bestDeal(DEALS);
  const counts = {};
  for (const d of DEALS) counts[d.cat] = (counts[d.cat] || 0) + 1;
  const topCats = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);

  app.innerHTML = `
  <section class="stats" aria-label="Sale summary">
    <div class="stat"><strong>${DEALS.length}</strong><span>verified deals</span></div>
    <div class="stat"><strong>${STORES.length}</strong><span>stores tracked</span></div>
    <div class="stat"><strong>−${discountPct(best)}%</strong><span>best discount · ${esc(best.name)}</span></div>
    <div class="stat"><strong>${money(totalSaved(DEALS))}</strong><span>total savings if you bought one of each</span></div>
  </section>
  <section class="toolbar" aria-label="Find a deal">
    <input id="q" type="search" placeholder="Search deals — try “airpods”, “TV”, “lego”…" value="${esc(state.q)}" aria-label="Search deals">
    <select id="cat" aria-label="Filter by category">${options(['All', ...CATEGORIES], state.cat, 'All categories')}</select>
    <select id="store" aria-label="Filter by store">${options(['All', ...STORES], state.store, 'All stores')}</select>
    <select id="minoff" aria-label="Minimum discount">
      <option value="0"${state.minOff === 0 ? ' selected' : ''}>Any discount</option>
      <option value="25"${state.minOff === 25 ? ' selected' : ''}>25% off or more</option>
      <option value="40"${state.minOff === 40 ? ' selected' : ''}>40% off or more</option>
      <option value="50"${state.minOff === 50 ? ' selected' : ''}>50% off or more</option>
    </select>
    <select id="sort" aria-label="Sort deals">
      <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest discount</option>
      <option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest price</option>
      <option value="saved"${state.sort === 'saved' ? ' selected' : ''}>Biggest $ saving</option>
      <option value="name"${state.sort === 'name' ? ' selected' : ''}>Name A–Z</option>
    </select>
  </section>
  <p class="cat-chips">${topCats.map(([c, n]) => `<button class="chip" data-cat="${esc(c)}">${esc(c)} · ${n}</button>`).join('')}</p>
  <p class="result-count" id="result-count">Showing ${list.length} of ${DEALS.length} deals · sorted by ${state.sort === 'discount' ? 'biggest discount' : state.sort === 'price' ? 'lowest price' : state.sort === 'saved' ? 'biggest saving' : 'name'}</p>
  <section class="grid" id="grid">${list.map(cardHTML).join('') || '<p class="empty">No deals match — clear the search or loosen a filter.</p>'}</section>
  <section class="compare-note">
    <h2>Same product, several stores? We compare them.</h2>
    <p>AirPods Pro 3 are $149.00 at Amazon and Walmart and $149.99 at Target — open any deal's Details page to see every store carrying that exact product, side by side.</p>
  </section>`;

  document.getElementById('q').addEventListener('input', (e) => { state.q = e.target.value; renderList(); keepFocus('q'); });
  document.getElementById('cat').addEventListener('change', (e) => { state.cat = e.target.value; renderList(); });
  document.getElementById('store').addEventListener('change', (e) => { state.store = e.target.value; renderList(); });
  document.getElementById('minoff').addEventListener('change', (e) => { state.minOff = Number(e.target.value); renderList(); });
  document.getElementById('sort').addEventListener('change', (e) => { state.sort = e.target.value; renderList(); });
  for (const chip of app.querySelectorAll('.chip')) {
    chip.addEventListener('click', () => { state.cat = chip.dataset.cat; renderList(); });
  }
  window.__shotReady = true;
}

function keepFocus(id) {
  const el = document.getElementById(id);
  if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
}

function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) { renderList(); return; }
  const v = verdict(d);
  const pct = discountPct(d);
  const siblings = d.group ? DEALS.filter((x) => x.group === d.group && x.id !== d.id) : [];
  const sameStore = DEALS.filter((x) => x.store === d.store && x.id !== d.id)
    .sort((a, b) => discountPct(b) - discountPct(a)).slice(0, 4);
  const allSame = [d, ...siblings].sort((a, b) => a.sale - b.sale);

  app.innerHTML = `
  <p class="back"><a href="#/">← All ${DEALS.length} deals</a></p>
  <article class="detail">
    <div class="card-top"><span class="cat">${esc(d.cat)}</span>${storeBadge(d.store)}</div>
    <h2>${esc(d.name)}</h2>
    <p class="card-note">${esc(d.note)}</p>
    <div class="detail-prices">
      <div><span class="lbl">Sale price</span><strong class="sale big">${money(d.sale)}</strong></div>
      <div><span class="lbl">Usual price</span><strong class="was big">${money(d.was)}</strong></div>
      <div><span class="lbl">Discount</span><strong class="pct big">−${pct}%</strong></div>
      <div><span class="lbl">You save</span><strong class="big">${money(savedAmount(d))}</strong></div>
    </div>
    <p><span class="verdict ${v.cls}">${v.label}</span> <span class="verdict-note">${esc(v.note)}</span></p>
    <p class="checked">Price checked ${CHECKED_ON} · Source: ${esc(d.source)} · Prices can change — the store's page is the final word.</p>
    <div class="card-actions">
      <a class="btn-buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
      <a class="btn-detail" href="#/">Back to all deals</a>
    </div>
    ${siblings.length ? `<h3>Same product at other stores</h3>
    <table class="compare"><thead><tr><th>Store</th><th>Sale price</th><th>Usual</th><th>Off</th><th></th></tr></thead><tbody>
      ${allSame.map((x) => `<tr${x.id === d.id ? ' class="here"' : ''}><td>${storeBadge(x.store)}</td><td><strong>${money(x.sale)}</strong></td><td>${money(x.was)}</td><td>−${discountPct(x)}%</td><td><a href="${esc(x.url)}" target="_blank" rel="noopener">View ↗</a></td></tr>`).join('')}
    </tbody></table>
    <p class="compare-best">Best price for this product: <strong>${money(allSame[0].sale)}</strong> at ${esc(allSame.filter((x) => x.sale === allSame[0].sale).map((x) => x.store).join(' and '))}.</p>` : ''}
    <h3>More top cuts at ${esc(d.store)}</h3>
    <section class="grid">${sameStore.map(cardHTML).join('')}</section>
  </article>`;
  window.__shotReady = true;
}

function route() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const m = hash.match(/^#\/deal\/([\w-]+)/);
  if (m) renderDetail(m[1]);
  else renderList();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
