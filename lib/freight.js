// lib/freight.js
// Works out freight from the delivery postcode and the order lines. Shared by checkout, the order API,
// product schema and the build scripts. All prices live in src/config/freight.js.
import {
  POSTCODE_ZONES, ZONE_NAMES, BRISBANE_METRO, OUTBACK_QLD, PARCEL, PALLET, VEHICLE, REMOTE_LOADING, OUTBACK_QLD_VEHICLE_LOADING,
} from '../src/config/freight.js';

const inRanges = (n, ranges) => ranges.some(([a, b]) => n >= a && n <= b);
const NOT_BY_ROAD = [[2899, 2899], [6798, 6799]];

/** Zone details for a 4-digit postcode, or null when it cannot be priced. */
export function zoneFor(postcode) {
  const text = String(postcode ?? '').trim();
  if (!/^\d{4}$/.test(text)) return null;
  const n = Number(text);
  if (inRanges(n, NOT_BY_ROAD)) return null;
  const hit = POSTCODE_ZONES.find(([a, b]) => n >= a && n <= b);
  if (!hit) return null;
  const zone = hit[2];
  return { zone, name: ZONE_NAMES[zone], metro: inRanges(n, BRISBANE_METRO), outback: inRanges(n, OUTBACK_QLD) };
}

// Which state codes are believable for a postcode (some postcodes straddle a border).
const STATE_RANGES = {
  ACT: [[200, 299], [2540, 2540], [2600, 2639], [2900, 2920]],
  NSW: [[1000, 2999], [3585, 3707], [4375, 4385]],
  VIC: [[3000, 3999], [8000, 8999], [2640, 2739]],
  QLD: [[4000, 4999], [9000, 9999], [2406, 2406], [2485, 2486]],
  SA: [[5000, 5999], [2880, 2880]],
  WA: [[6000, 6999]],
  TAS: [[7000, 7999]],
  NT: [[800, 999], [4825, 4825]],
};
export const statesForPostcode = (postcode) => Object.keys(STATE_RANGES).filter((s) => inRanges(Number(postcode), STATE_RANGES[s]));
/** The most likely state for a postcode, used to pre-select it at checkout. */
export function likelyState(postcode) {
  const n = Number(postcode);
  if (inRanges(n, [[200, 299], [2600, 2618], [2900, 2920]])) return 'ACT';
  if (inRanges(n, [[1000, 2999]])) return 'NSW';
  return statesForPostcode(postcode)[0] || '';
}

function parcelPrice(kg, zone) {
  if (kg <= 5) return PARCEL.upTo5kg.find(([max]) => kg <= max)[1];
  const [base, step] = PARCEL.from6kg[zone];
  return base + (Math.ceil(kg) - 6) * step;
}

/** Combined parcel weight, packed into parcels of up to 22 kg, each signed for. */
function parcelCost(totalKg, zone) {
  const full = Math.floor(totalKg / PARCEL.maxKg);
  const rest = Math.round((totalKg - full * PARCEL.maxKg) * 1000) / 1000;
  const count = full + (rest > 0 ? 1 : 0);
  const amount = full * parcelPrice(PARCEL.maxKg, zone) + (rest > 0 ? parcelPrice(rest, zone) : 0) + count * PARCEL.signatureOnDelivery;
  return { amount, count };
}

function onePallet(z) {
  const base = z.metro ? PALLET.brisbaneMetro : z.outback ? PALLET.outbackQld : PALLET.zone[z.zone];
  return (base * (1 + (REMOTE_LOADING[z.zone] || 0)) + PALLET.tailLift) * (1 + PALLET.fuelLevy) * (1 + PALLET.gst);
}

function oneVehicle(z) {
  const row = z.metro ? VEHICLE.brisbaneMetro : VEHICLE.zone[z.zone];
  const loading = z.outback ? OUTBACK_QLD_VEHICLE_LOADING : REMOTE_LOADING[z.zone] || 0;
  return (row.price * (1 + loading) + (row.doorToDoor ? VEHICLE.doorToDoorFee : 0)) * (1 + VEHICLE.gst);
}

/** The highest freight for one of this product to any postcode the calculator prices. */
export function highestFreight(product) {
  const line = [{ quantity: 1, shipping: product.shipping }];
  const postcodes = [...POSTCODE_ZONES, ...OUTBACK_QLD].map(([from]) => String(from).padStart(4, '0'));
  return Math.max(...postcodes.map((pc) => calculateFreight(line, pc)).filter((f) => f.ok).map((f) => f.total));
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const roundUp = (n) => Math.ceil(n - 1e-9); // whole dollars, never rounded down

/**
 * items: [{ quantity, shipping: { band, kg } }]
 * Returns { ok: true, total, zone, zoneName, lines: [{ label, amount }] } or { ok: false, reason }.
 * reason: 'postcode' (missing or unknown) | 'items' (empty, or a line has no shipping data yet)
 */
export function calculateFreight(items, postcode) {
  const z = zoneFor(postcode);
  if (!z) return { ok: false, reason: 'postcode' };
  const list = Array.isArray(items) ? items : [];
  if (!list.length || list.some((i) => !i?.shipping?.band || !(i.shipping.kg > 0))) return { ok: false, reason: 'items' };

  const sum = { vehicle: 0, crate: 0, palletKg: 0, parcelKg: 0 };
  for (const i of list) {
    const qty = Math.max(1, Math.floor(Number(i.quantity)) || 1);
    if (i.shipping.band === 'vehicle') sum.vehicle += qty;
    else if (i.shipping.band === 'crate') sum.crate += qty;
    else if (i.shipping.band === 'pallet') sum.palletKg += qty * i.shipping.kg;
    else sum.parcelKg += qty * i.shipping.kg;
  }

  const lines = [];
  if (sum.vehicle) lines.push({ label: `Vehicle transport (${plural(sum.vehicle, 'vehicle')})`, amount: roundUp(sum.vehicle * oneVehicle(z)) });
  const pallets = sum.crate + Math.ceil(sum.palletKg / PALLET.maxKg);
  if (pallets) lines.push({ label: `Pallet freight (${plural(pallets, 'pallet')})`, amount: roundUp(pallets * onePallet(z)) });
  if (sum.parcelKg) {
    const parcels = parcelCost(sum.parcelKg, z.zone);
    const bulk = Math.ceil(sum.parcelKg / PALLET.maxKg);
    // A very large parcel order goes on a pallet when that is cheaper.
    lines.push(sum.parcelKg > 100 && bulk * onePallet(z) < parcels.amount
      ? { label: `Pallet freight for boxed items (${plural(bulk, 'pallet')})`, amount: roundUp(bulk * onePallet(z)) }
      : { label: `Parcel delivery (${plural(parcels.count, 'parcel')})`, amount: roundUp(parcels.amount) });
  }

  return { ok: true, postcode: String(postcode).trim(), zone: z.zone, zoneName: z.metro ? 'Brisbane metro' : z.name, lines, total: lines.reduce((s, l) => s + l.amount, 0) };
}
