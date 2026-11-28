# How freight is calculated

Researched 28 November 2026. Orders are dispatched from Brisbane 4000. All numbers live in `src/config/freight.js`; the maths is in `lib/freight.js`.

**These are estimates from published prices, not carrier quotes.** They lean high on purpose, but they can still be wrong in either direction. Compare them with real carrier invoices and edit the config.

## Which service each product uses
| Service | Products | How it is priced |
|---|---|---|
| Vehicle transport | Ride-on carts, side-by-sides, farm and dune buggies | Per vehicle |
| Pallet, one each | Kids buggies (crated) | Per pallet |
| Pallet, shared | Cart battery sets and conversion kit | By total weight, 500 kg per pallet |
| Parcel | Boxed push and electric buggies, accessories, parts, golf gear, small batteries | Combined weight in parcels up to 22 kg |

Services add together on a mixed order. There is no multi-vehicle discount.

## Sources
- **Parcels and postcode zones:** [Australia Post Domestic Parcel Post charges, posted in Brisbane, 1 July 2026](https://auspost.com.au/content/dam/auspost_corp/media/documents/post-guides/parcel-post-guide-ms107-brisbane-q1.pdf). Retail prices, plus $2.95 signature on delivery per parcel.
- **Pallets:** [The Quote Yard, Pallet Delivery QLD, 1 May 2026](https://www.thequoteyard.com.au/services/pallet-delivery-qld). Top of each standard-pallet range, plus its top tail-lift charge ($80). It does not state GST or fuel, so 24% fuel ([Going Rate example](https://goingrate.com.au/freight/pallet-freight-cost)) and 10% GST are added.
- **Vehicles, interstate:** the higher of [Move Oz Wheels](https://www.moveozwheels.com.au/interstate-car-transport-in-brisbane/) and [Airtasker](https://www.airtasker.com/au/costs/car-transport/cost-to-transport-car/) car prices from Brisbane. These are car prices, not golf cart or side-by-side prices.
- **Vehicles, Brisbane and SE Queensland:** [Tow Truck Hub tilt tray table](https://www.towtruckhub.com.au/guides/tilt-tray-vs-conventional-tow-truck/): $500 metro, $700 elsewhere in SE Queensland.
- **Vehicles, Tasmania:** [Upmove, June 2026](https://www.upmove.com.au/post/car-transport-tasmania), $2,300 door-to-door.
- **Door-to-door:** +$180 ([Going Rate](https://goingrate.com.au/freight/car-transport-interstate-cost)) on interstate and regional routes. 10% GST is added to vehicle prices because the pages do not state it.

## Assumptions with no published figure (check these first)
- Remote loading: regional Victoria and SA +25%, regional WA +25%, north WA +50%, Mount Isa area vehicles +25%.
- Regional NSW priced as Melbourne. Northern Territory pallets priced as Perth.
- Southern and central Queensland vehicles priced as Brisbane to Sydney; further west and north as Brisbane to Cairns.
- The Brisbane metro postcode boundary, and 500 kg of loose goods per pallet.
- **Shipping weights.** Only 46 products had a recorded weight. Every freight weight is an estimate by product type (or the recorded weight plus packing when heavier). It is used only for freight and is never shown as a specification.

## Known limits
- A boxed electric or push buggy may be too large for Australia Post. It is priced by weight as parcels; a courier could charge more.
- Lithium and lead-acid batteries can be restricted as dangerous goods. No dangerous-goods surcharge is included.
- Norfolk Island, Christmas Island, the Cocos Islands and unknown postcodes cannot be ordered online; checkout asks the customer to call.

## Changing a price
1. Edit `src/config/freight.js`. A single product can be overridden in `BY_SLUG`, or with a `shipping: { band, kg }` field on its record.
2. Run `npm run build && npm run crosscheck`.
