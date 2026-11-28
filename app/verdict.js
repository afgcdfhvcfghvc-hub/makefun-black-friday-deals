// Verdicts and money math for DealHound.
// Every figure on screen is computed from the deal's own sale and usual prices,
// so the discount shown always matches the two prices.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.sale) return 0;
  return Math.round(((deal.was - deal.sale) / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.max(0, deal.was - deal.sale);
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Honest "really a deal?" signal, from discount depth alone plus a record-low
// flag that is set only where the checking source reported one.
export function verdict(deal) {
  const pct = discountPct(deal);
  if (deal.lowest) {
    return { label: 'LOWEST YET', cls: 'lowest', note: 'Lowest price reported for this item this season.' };
  }
  if (pct >= 50) {
    return { label: 'DEEP CUT', cls: 'deep', note: 'Half price or better — the deepest tier of this sale.' };
  }
  if (pct >= 30) {
    return { label: 'STRONG DEAL', cls: 'strong', note: 'Well below its usual price — a genuine saving.' };
  }
  if (pct >= 15) {
    return { label: 'DECENT DEAL', cls: 'decent', note: 'A real saving, not a blowout.' };
  }
  return { label: 'ROUTINE SALE', cls: 'routine', note: 'A small cut — buy it only if you need it now.' };
}

export function bestDeal(deals) {
  return deals.reduce((best, d) => (discountPct(d) > discountPct(best) ? d : best), deals[0]);
}

export function totalSaved(deals) {
  return deals.reduce((sum, d) => sum + savedAmount(d), 0);
}
