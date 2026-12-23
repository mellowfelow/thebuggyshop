// app/api/feed/route.js
// Google Merchant Center product feed (RSS 2.0 / Google Shopping XML).
// Register this URL in Merchant Center → Data sources → Add product source → File → URL.
import { PRODUCTS } from '@/src/config/products';
import { SITE } from '@/src/config/core';
import { CATEGORY_TREE } from '@/src/config/categories';
import { highestFreight } from '@/lib/freight';

const ORIGIN = `https://${SITE.domain}`;

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

function googleCategory(product) {
  const cat = product.category;
  const sub = product.subcategory;
  if (cat === 'ride-on-golf-carts' || cat === 'off-road-buggies') return 'Vehicles & Parts > Vehicles > Motor Vehicles > Golf Carts';
  if (cat === 'electric-golf-buggies' || cat === 'push-pull-golf-buggies') return 'Sporting Goods > Outdoor Recreation > Golf > Golf Carts & Accessories > Golf Push & Pull Carts';
  if (cat === 'golf-batteries') return 'Sporting Goods > Outdoor Recreation > Golf > Golf Cart Accessories';
  if (sub === 'golf-bags' || sub === 'golf-covers' || sub === 'golf-accessories') return 'Sporting Goods > Outdoor Recreation > Golf > Golf Accessories';
  if (cat === 'accessories' || cat === 'parts') return 'Sporting Goods > Outdoor Recreation > Golf > Golf Cart Accessories';
  return 'Sporting Goods > Outdoor Recreation > Golf > Golf Carts & Accessories > Golf Push & Pull Carts';
}

function condition(product) {
  if (product.condition === 'Used' || product.condition === 'Ex-Demo') return 'used';
  return 'new';
}

function productUrl(product) {
  return `${ORIGIN}/shop/${product.category}/${product.slug}/`;
}

function imageUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  return `${ORIGIN}${path.startsWith('/') ? '' : '/'}${path}`;
}

function categoryLabel(product) {
  const cat = CATEGORY_TREE.find((c) => c.id === product.category || c.slug === product.category);
  const sub = CATEGORY_TREE.find((c) => c.id === product.subcategory || c.slug === product.subcategory);
  const parts = [];
  if (cat) parts.push(cat.navLabel);
  if (sub && sub.id !== cat?.id) parts.push(sub.navLabel);
  return parts.join(' > ') || 'Golf Buggies';
}

function itemXml(p) {
  const mainImage = p.images?.[0];
  if (!mainImage) return '';

  const lines = [
    '  <item>',
    `    <g:id>${esc(p.sku || p.slug)}</g:id>`,
    `    <title>${esc(p.name.slice(0, 150))}</title>`,
    `    <description>${esc((p.shortDescription || p.description || '').slice(0, 5000))}</description>`,
    `    <link>${esc(productUrl(p))}</link>`,
    `    <g:image_link>${esc(imageUrl(mainImage))}</g:image_link>`,
  ];

  if (p.images?.length > 1) {
    for (const img of p.images.slice(1, 10)) {
      lines.push(`    <g:additional_image_link>${esc(imageUrl(img))}</g:additional_image_link>`);
    }
  }

  lines.push(
    `    <g:availability>in_stock</g:availability>`,
    `    <g:price>${p.price.toFixed(2)} AUD</g:price>`,
    `    <g:condition>${condition(p)}</g:condition>`,
    `    <g:google_product_category>${esc(googleCategory(p))}</g:google_product_category>`,
    `    <g:product_type>${esc(categoryLabel(p))}</g:product_type>`,
  );

  if (p.brandName && !/^(various|generic)$/i.test(p.brandName)) {
    lines.push(`    <g:brand>${esc(p.brandName)}</g:brand>`);
  }

  if (p.sku) {
    lines.push(`    <g:mpn>${esc(p.sku)}</g:mpn>`);
  }

  lines.push(`    <g:identifier_exists>no</g:identifier_exists>`);

  if (p.weightKg) {
    lines.push(`    <g:shipping_weight>${p.weightKg} kg</g:shipping_weight>`);
  } else if (p.shipping?.kg) {
    lines.push(`    <g:shipping_weight>${p.shipping.kg} kg</g:shipping_weight>`);
  }

  const maxShipping = highestFreight(p);
  if (maxShipping) {
    lines.push(
      `    <g:shipping>`,
      `      <g:country>AU</g:country>`,
      `      <g:price>${Number(maxShipping).toFixed(2)} AUD</g:price>`,
      `    </g:shipping>`,
    );
  }

  lines.push('  </item>');
  return lines.join('\n');
}

export async function GET() {
  const items = PRODUCTS.filter((p) => p.images?.length > 0).map(itemXml).filter(Boolean);

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">',
    '<channel>',
    `  <title>${esc(SITE.name)} Product Feed</title>`,
    `  <link>${ORIGIN}</link>`,
    `  <description>Google Merchant Center product feed for ${esc(SITE.name)}</description>`,
    ...items,
    '</channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
