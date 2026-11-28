// src/config/freight.js
// THE ONE PLACE to change freight prices. Checkout and the order API work freight out from this file
// (lib/freight.js) using the delivery postcode and what is in the order. Everything is dispatched from
// Brisbane 4000. Researched 28 November 2026.
//
// These are ESTIMATES built from published prices, not quotes from a carrier. Compare them with real
// carrier invoices and edit the numbers here. Where no published figure was found, the line says ASSUMPTION.
// Full source notes: docs/FREIGHT.md
//
// Relative imports only: the browser, the server and the build scripts all load this file.

export const DISPATCH = { suburb: 'Brisbane', postcode: '4000' };

// ---------------------------------------------------------------- 1. Destination zones (by postcode)
// Australia Post "Domestic Parcel Post charges as at 1 July 2026, posted in Brisbane (Q1)", Table 3.
// [from, to, zone]. Border postcodes listed there with two zones use the cheaper one, as the guide says.
export const POSTCODE_ZONES = [
  [200, 299, 'N2'], [800, 999, 'NT1'],
  [1000, 2263, 'N1'], [2264, 2484, 'N2'], [2485, 2486, 'Q1'], [2487, 2499, 'N2'], [2500, 2530, 'N1'], [2531, 2554, 'N2'],
  [2555, 2574, 'N1'], [2575, 2647, 'N2'], [2648, 2648, 'V2'], [2649, 2714, 'N2'], [2715, 2715, 'V2'], [2716, 2716, 'N2'],
  [2717, 2719, 'V2'], [2720, 2730, 'N2'], [2731, 2739, 'V2'], [2740, 2786, 'N1'], [2787, 2879, 'N2'], [2880, 2880, 'S2'],
  [2881, 2889, 'N2'], [2890, 2890, 'N1'], [2891, 2898, 'N2'], [2900, 2999, 'N2'],
  [3000, 3220, 'V1'], [3221, 3334, 'V2'], [3335, 3341, 'V1'], [3342, 3424, 'V2'], [3425, 3443, 'V1'], [3444, 3749, 'V2'],
  [3750, 3811, 'V1'], [3812, 3909, 'V2'], [3910, 3920, 'V1'], [3921, 3925, 'V2'], [3926, 3944, 'V1'], [3945, 3971, 'V2'],
  [3972, 3978, 'V1'], [3979, 3979, 'V2'], [3980, 3983, 'V1'], [3984, 3999, 'V2'], [8000, 8999, 'V1'],
  [4000, 4299, 'Q1'], [4300, 4449, 'Q2'], [4450, 4499, 'Q3'], [4500, 4549, 'Q1'], [4550, 4699, 'Q2'], [4700, 4805, 'Q3'],
  [4806, 4899, 'Q4'], [9000, 9299, 'Q1'], [9400, 9596, 'Q1'], [9597, 9599, 'Q2'], [9700, 9799, 'Q1'], [9880, 9919, 'Q2'],
  [9920, 9959, 'Q3'],
  [5000, 5199, 'S1'], [5200, 5799, 'S2'], /* 5750-5799 is not in the guide: ASSUMPTION regional SA */ [5800, 5999, 'S1'],
  [6000, 6214, 'W1'], [6215, 6699, 'W2'], [6700, 6797, 'W3'], [6800, 6999, 'W1'],
  [7000, 7150, 'T1'], [7155, 7999, 'T1'],
];
// Norfolk Island (2899) and Christmas / Cocos Islands (6798-6799) cannot be priced by road: checkout asks them to call.

export const ZONE_NAMES = {
  N1: 'Sydney and metro NSW', N2: 'regional NSW / ACT', V1: 'Melbourne and metro Victoria', V2: 'regional Victoria',
  Q1: 'South East Queensland', Q2: 'southern and central Queensland', Q3: 'central and western Queensland', Q4: 'north Queensland',
  S1: 'Adelaide', S2: 'regional South Australia', NT1: 'the Northern Territory', W1: 'Perth', W2: 'regional Western Australia',
  W3: 'north Western Australia', T1: 'Tasmania',
};

// Postcode ranges inside a zone that are priced differently.
export const BRISBANE_METRO = [[4000, 4207], [4500, 4512], [9000, 9015]]; // ASSUMPTION: the "metro" boundary
export const OUTBACK_QLD = [[4820, 4830]]; // Mount Isa and the north-west

// ---------------------------------------------------------------- 2. Parcels (accessories, parts, boxed buggies)
// Australia Post Parcel Post, own packaging, posted in Brisbane, 1 July 2026 (retail prices).
export const PARCEL = {
  upTo5kg: [[0.25, 10.2], [0.5, 11.7], [1, 16], [3, 20.25], [5, 24.45]], // same price Australia-wide
  maxKg: 22,
  // Over 5 kg, each zone rises by a fixed amount per kilogram: [price for 5-6 kg, step for each extra kg].
  from6kg: {
    N1: [26.3, 1.85], N2: [27.5, 3.05], V1: [26.9, 2.45], V2: [29.3, 4.85], Q1: [24.7, 0.25], Q2: [26.5, 2.05], Q3: [26.7, 2.25],
    Q4: [27.7, 3.25], S1: [27.85, 3.4], S2: [29.75, 5.3], NT1: [31.9, 7.45], W1: [29.3, 4.85], W2: [32.9, 8.45], W3: [33.25, 8.8],
    T1: [29.45, 5],
  },
  signatureOnDelivery: 2.95, // Australia Post add-on, per parcel
};

// ---------------------------------------------------------------- 3. Pallet freight (cart battery sets, crated kids buggies)
// The Quote Yard "Pallet Delivery QLD" (published 1 May 2026): TOP of each standard-pallet range from Brisbane.
export const PALLET = {
  brisbaneMetro: 240, // residential row
  outbackQld: 950, // Mount Isa row
  zone: {
    Q1: 340, Q2: 480, Q3: 700, Q4: 680, N1: 580,
    N2: 650, V1: 650, V2: 650, // N2: ASSUMPTION, priced as Melbourne
    S1: 750, S2: 750, W1: 1200, W2: 1200, W3: 1200, T1: 900,
    NT1: 1200, // ASSUMPTION: no published rate found, priced as Perth
  },
  tailLift: 80, // top of the published tail-lift range
  fuelLevy: 0.24, // goingrate.com.au worked example; the pallet guide does not say its prices include fuel
  gst: 0.1, // the pallet guide does not say its prices include GST
  maxKg: 500, // ASSUMPTION: loose goods per pallet, well inside the 1,000 kg limit
};

// ---------------------------------------------------------------- 4. Vehicle transport (carts, UTVs, dune buggies)
// Price per vehicle from Brisbane: the HIGHEST published figure found for each route.
// Interstate car prices: moveozwheels.com.au and airtasker.com (2026). Brisbane area: towtruckhub.com.au tilt tray
// table. Tasmania: upmove.com.au (June 2026, already door-to-door).
export const VEHICLE = {
  brisbaneMetro: { price: 500 }, // tilt tray, 10-50 km metro
  zone: {
    Q1: { price: 700 }, // regional tilt tray
    Q2: { price: 850, doorToDoor: true }, // ASSUMPTION: priced as Brisbane-Sydney
    Q3: { price: 1200, doorToDoor: true }, // ASSUMPTION: priced as Brisbane-Cairns
    Q4: { price: 1200, doorToDoor: true }, // Brisbane-Cairns
    N1: { price: 850, doorToDoor: true }, // Brisbane-Sydney
    N2: { price: 1450, doorToDoor: true }, // ASSUMPTION: priced as Melbourne
    V1: { price: 1450, doorToDoor: true }, V2: { price: 1450, doorToDoor: true },
    S1: { price: 2100, doorToDoor: true }, S2: { price: 2100, doorToDoor: true },
    NT1: { price: 2443, doorToDoor: true }, // Brisbane-Darwin
    W1: { price: 3196, doorToDoor: true }, W2: { price: 3196, doorToDoor: true }, W3: { price: 3196, doorToDoor: true },
    T1: { price: 2300 }, // Brisbane-Hobart door-to-door
  },
  doorToDoorFee: 180, // goingrate.com.au add-on, used where the route price does not say door-to-door
  gst: 0.1, // none of the vehicle pages say their prices include GST
};

// ASSUMPTION: no published figure was found for remote surcharges. Applied to pallets and vehicles.
export const REMOTE_LOADING = { V2: 0.25, S2: 0.25, W2: 0.25, W3: 0.5 };
export const OUTBACK_QLD_VEHICLE_LOADING = 0.25;

// ---------------------------------------------------------------- 5. Shipping weight of each product
// ESTIMATES used only to price freight. They are not product specifications and are never shown as such.
// "kg" for parcels is the chargeable weight: packed weight, or box volume when that is larger.
//   vehicle = carried on a transporter, priced per unit     crate  = its own pallet
//   pallet  = heavy goods that share pallets by weight      parcel = Australia Post style weight pricing
const BY_SUBCATEGORY = {
  'remote-control-golf-buggies': ['parcel', 40], 'walk-behind': ['parcel', 40], 'gps-follow-buggies': ['parcel', 40], 'conversion-kits': ['parcel', 22],
  '3-wheel': ['parcel', 30], '4-wheel': ['parcel', 30],
  'cart-sets': ['pallet', 180], lithium: ['parcel', 5], chargers: ['parcel', 2],
  'wheels-tyres': ['parcel', 5], 'drive-electrical': ['parcel', 4],
  holders: ['parcel', 1], 'seats-footboards': ['parcel', 12], 'covers-and-bags': ['parcel', 4], 'wheel-upgrades': ['parcel', 8],
  bags: ['parcel', 12], 'golf-balls': ['parcel', 1], 'rangefinders-gps': ['parcel', 1], 'practice-aids': ['parcel', 15],
  'complete-sets': ['parcel', 22], 'woods-and-irons': ['parcel', 8], 'wedges-and-putters': ['parcel', 5],
};
const BY_CATEGORY = {
  'luxury-golf-carts': ['vehicle', 450], 'off-road-buggies': ['vehicle', 700], 'kids-buggies': ['crate', 90],
};
// Single products that differ from their group.
const BY_SLUG = {
  'giant-48v-100ah-golf-cart-drop-in-lithium-battery': ['pallet', 45],
  'trojan-gc2-lithium-battery-48v-24v': ['pallet', 45],
  'voltrac-flex-lithium-conversion-kit-e-z-go-rxv-club-car-48v': ['pallet', 80],
  'trojan-t105-flooded-battery-set-48v-8-batteries': ['pallet', 250],
  'lead-acid-12v-24ah-buggy-battery': ['parcel', 10],
  'golf-buggy-battery-bag': ['parcel', 1],
  'pneumatic-wheel-rim-18x8-5-8-4-stud': ['parcel', 10],
  'golf-cart-turf-tyres': ['parcel', 10],
  'golf-driver': ['parcel', 5],
  'ex-demo-mgi-zip-navigator-at-remote-buggy': ['parcel', 40],
  'ex-fleet-ezgo-rxv-48v-lithium-2-seat-cart': ['vehicle', 450],
};

/** { band, kg } for a product record. A record may set its own `shipping` to override. */
export function shippingClassFor(product) {
  const [band, kg] = BY_SLUG[product.slug]
    || BY_CATEGORY[product.category]
    || BY_SUBCATEGORY[product.subcategory]
    || ['parcel', 10];
  // A recorded weight (plus packing) wins when it is heavier than the group estimate.
  const recorded = Number(product.weightKg) || 0;
  return { band, kg: Math.max(kg, recorded ? recorded + (band === 'parcel' ? 3 : 0) : 0) };
}
