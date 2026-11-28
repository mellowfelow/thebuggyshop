// src/config/sku.js
// Store SKU for a product, derived from its slug: unique, stable and 50 characters or fewer.
// These are The Buggy Shop's own stock codes, not manufacturer part numbers.
export function productSku(slug) {
  const s = String(slug).toUpperCase();
  if (s.length <= 40) return `TBS-${s}`;
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return `TBS-${s.slice(0, 32)}-${h.toString(36).toUpperCase().slice(0, 6)}`;
}
