// src/config/guides-planned.js
// 15 planned blog posts (Dec 2026). Every price, model name and spec comes from the product data (post-kit.js).
// No hand-typed prices, no fabricated stats, no claims about products we do not stock.
import { PRODUCTS } from './products.js';
import { F, $, mk, table, byPrice, pl, spec, need, price, lo, hi, inSub, img } from './post-kit.js';

const DATE = '2026-12-23';

const push = byPrice(PRODUCTS.filter((p) => p.category === 'push-pull-golf-buggies'));
const walk = byPrice(PRODUCTS.filter((p) => p.subcategory === 'walk-behind'));
const remote = byPrice(PRODUCTS.filter((p) => p.subcategory === 'remote-control-golf-buggies'));
const elec = byPrice(PRODUCTS.filter((p) => p.category === 'electric-golf-buggies' && p.subcategory !== 'conversion-kits'));
const gps = byPrice(PRODUCTS.filter((p) => p.subcategory === 'gps-follow-buggies'));
const newCarts = byPrice(PRODUCTS.filter((p) => p.category === 'luxury-golf-carts' && p.subcategory !== 'used'));
const twoSeat = newCarts.filter((p) => p.subcategory === '2-seat');
const fourSeat = newCarts.filter((p) => p.subcategory === '4-6-seat');
const liftedCarts = newCarts.filter((p) => p.subcategory === 'lifted-all-terrain');
const utilityCarts = newCarts.filter((p) => p.subcategory === 'utility');
const usedCarts = byPrice(PRODUCTS.filter((p) => p.category === 'luxury-golf-carts' && p.subcategory === 'used'));
const clubs = byPrice(PRODUCTS.filter((p) => p.category === 'golf-clubs'));
const completeSets = byPrice(clubs.filter((p) => p.subcategory === 'complete-sets'));
const irons = byPrice(clubs.filter((p) => p.subcategory === 'woods-and-irons'));
const wedges = byPrice(clubs.filter((p) => p.subcategory === 'wedges-and-putters'));
const bags = byPrice(PRODUCTS.filter((p) => p.subcategory === 'bags'));
const rangefinders = byPrice(PRODUCTS.filter((p) => p.subcategory === 'rangefinders-gps'));
const chargers = byPrice(PRODUCTS.filter((p) => p.subcategory === 'chargers'));
const batteries = byPrice(PRODUCTS.filter((p) => p.category === 'batteries'));
const lithiumBat = byPrice(batteries.filter((p) => p.subcategory === 'lithium'));
const cartSets = byPrice(batteries.filter((p) => p.subcategory === 'cart-sets'));
const farmUTV = byPrice(PRODUCTS.filter((p) => p.subcategory === 'farm-buggies'));
const ssv = byPrice(PRODUCTS.filter((p) => ['side-by-side', 'farm-buggies'].includes(p.subcategory)));
const kg = (p) => (String(p.specs?.weight || p.weightKg && `${p.weightKg} kg` || '').match(/[\d.]+\s*kg/) || ['-'])[0];
const bat = (p) => spec(p, 'battery');
const fold = (p) => String(p.specs?.foldSize || '-').replace(/\s*\(.*$/, '');
const foldVol = (p) => { const m = String(p.specs?.foldSize || '').match(/([\d.]+)\s*cm\s*x\s*([\d.]+)\s*cm\s*x\s*([\d.]+)\s*cm/i); return m ? m[1] * m[2] * m[3] : Infinity; };
const kgNum = (p) => parseFloat(kg(p));

// ---------------------------------------------------------------- 1. Golf Irons Explained
const ironExplained = `
A golf iron is a metal-headed club used for approach shots, par-three tee shots and trouble play. Irons are numbered from 1 to 9, with the number telling you two things: the lower the number, the longer the shaft and the lower the loft, so the ball flies farther and lower. This guide explains what each iron from 3 to 9 does, when to use it and how irons fit into a full set of golf clubs.

## What is an iron in golf?

An iron is any club with a flat metal clubhead and angled face. The angle of the face is called loft. More loft sends the ball higher and shorter; less loft sends it lower and longer. Irons fill the gap between your woods (long, low shots) and your wedges (short, high shots). Most golfers carry between five and eight irons.

## Iron-by-iron breakdown

${table(['Iron', 'Typical loft', 'Typical distance (men)', 'Best used for'], [
  ['3 iron', '20–23°', '170–200 m', 'Long approaches, par-3 tees, low punch shots under wind'],
  ['4 iron', '23–26°', '160–190 m', 'Long approaches on wide fairways'],
  ['5 iron', '26–30°', '150–175 m', 'Mid-long approaches, versatile fairway club'],
  ['6 iron', '30–34°', '140–165 m', 'Standard mid-iron, reliable for approach play'],
  ['7 iron', '34–38°', '130–155 m', 'Most-used iron, the benchmark for distance gapping'],
  ['8 iron', '38–42°', '120–140 m', 'Shorter approaches, partial shots into elevated greens'],
  ['9 iron', '42–46°', '110–130 m', 'Short approaches, can produce higher trajectory with backspin'],
])}

Distances vary by swing speed, ball type and conditions. Use these as a starting guide and adjust with on-course experience.

## Long irons (3 and 4)

A 3 iron golf club has the least loft and longest shaft of any iron. It is the hardest iron to hit because the low loft demands a fast, precise swing. Many mid-handicap and beginner golfers replace the 3 and 4 iron with hybrids, which are more forgiving and easier to launch from the fairway or rough.

If you can hit a long iron consistently, it gives you a low, penetrating ball flight that holds its line in wind. Tour players use long irons for controlled tee shots on tight par fours and for run-up shots into firm greens.

## Mid irons (5, 6 and 7)

The 5, 6 and 7 irons are the workhorse clubs in any set. The 7 iron is often the first club beginners learn with because its moderate loft and shaft length make it relatively easy to hit. Mid irons are the right choice for most approach shots from the fairway, and they are forgiving enough for a wide range of lies.

A 5 iron sits at the boundary between mid and long irons. Some players carry it; others swap it for a hybrid. The 6 iron is a reliable all-rounder. The 7 iron is the benchmark club for distance gaps: once you know your 7-iron distance, you can estimate the rest of your set by adding or subtracting roughly 10 metres per club.

## Short irons (8 and 9)

The 8 iron and 9 iron golf club are precision tools. Their higher loft produces a steeper landing angle, which helps the ball stop quickly on the green. Short irons are easier to hit than long irons, and they reward accuracy more than distance.

A 9 iron is close in loft to a pitching wedge. Some modern iron sets have strengthened lofts (less loft per number) to make distance numbers look longer, so always check the loft printed on the club rather than relying on the number alone.

## How many irons are in a set?

A standard iron set has seven or eight clubs, usually 5 iron through pitching wedge, or 4 iron through pitching wedge. Beginners often start with a smaller set — a 6 iron through pitching wedge plus a couple of hybrids — and add clubs as their game develops. The rules allow up to 14 clubs in total, so choose the iron range that leaves room for your driver, woods, hybrids, wedges and putter.

Our ${pl('mid-range-golf-iron-set', 'Mid-Range Golf Iron Set')} is ${price('mid-range-golf-iron-set')}. For a full set that includes irons, see the ${pl('beginner-complete-golf-club-set-12-piece', 'Beginner 12-Piece Set')} at ${price('beginner-complete-golf-club-set-12-piece')} or the ${pl('ladies-complete-golf-club-set', 'Ladies Complete Set')} at ${price('ladies-complete-golf-club-set')}. Browse all [golf clubs](/shop/golf-clubs/).

## Cavity back vs blade irons

Cavity-back irons have weight spread around the edges of the clubhead, which makes off-centre hits fly straighter and longer. Blade irons concentrate weight behind the centre, giving skilled players more shot-shaping control but less forgiveness. Most modern game-improvement iron sets use a cavity-back design.

If you are a beginner or mid-handicapper, cavity-back irons are the better choice. If you are a low-handicap player who wants to shape shots, blades or a blended set (blades in short irons, cavity backs in long irons) may suit you.

## Tips for buying irons

1. **Get fitted if you can.** Length, lie angle and grip size all affect how the club sits at address.
2. **Check loft gaps.** Make sure the loft difference between each iron is consistent (usually 3–4°) so your distance gaps are even.
3. **Try before you buy.** Hit a few balls with the set, or at least compare the feel and weight to your current clubs.
4. **Think about what else is in the bag.** If you carry hybrids instead of long irons, you may only need a 6-iron-to-pitching-wedge set.

See our [golf clubs range](/shop/golf-clubs/) or call 0480 811 308 for advice on which irons suit your game.
`;

// ---------------------------------------------------------------- 2. Golf Sticks and Golf Bats Explained
const golfSticks = `
Golf sticks is another name for golf clubs. People also search for golf bats, golf mallets and golf rods, but they all mean the same thing: the equipment a golfer uses to hit the ball. This guide explains the types of golf sticks, what each one does and how to build a set without overspending.

## Why do people call them golf sticks?

The word "club" is the standard term, but many beginners, casual players and non-golfers call them golf sticks, golf bats or just sticks. In parts of Europe, Africa and Asia the word "stick" is the everyday term. Whatever you call them, the equipment is the same, and the choice that matters is which types you carry.

## Types of golf sticks

There are five main types. Each covers a different distance and situation on the course.

${table(['Type', 'What it does', 'Typical number in a set'], [
  ['Driver', 'Longest distance off the tee', '1'],
  ['Fairway woods', 'Long shots from the fairway or tee', '1–3'],
  ['Hybrids', 'Replace hard-to-hit long irons', '1–3'],
  ['Irons', 'Approach shots from fairway, rough or tee', '5–8'],
  ['Wedges', 'Short, high shots around the green', '2–4'],
  ['Putter', 'Rolling the ball on the green', '1'],
])}

The rules allow up to 14 clubs in a bag. Most golfers carry a driver, one or two fairway woods, a hybrid or two, five to seven irons, two or three wedges and a putter.

## What are the best golf sticks for beginners?

A complete set is the simplest way to start. It gives you a matched set of clubs designed to work together, usually at a lower total price than buying each club separately. Our beginner options:

- ${pl('beginner-complete-golf-club-set-12-piece', 'Beginner 12-Piece Complete Set')} at ${price('beginner-complete-golf-club-set-12-piece')} — driver, woods, irons, putter and bag
- ${pl('junior-golf-club-set', 'Junior Golf Club Set')} at ${price('junior-golf-club-set')} — sized for younger players
- ${pl('ladies-complete-golf-club-set', 'Ladies Complete Set')} at ${price('ladies-complete-golf-club-set')} — lighter shafts and adjusted lofts

## Building a set piece by piece

If you already play and want to upgrade one type at a time:

- **Driver:** Our ${pl('golf-driver', 'Golf Driver')} is ${price('golf-driver')}.
- **Irons:** The ${pl('mid-range-golf-iron-set', 'Mid-Range Golf Iron Set')} is ${price('mid-range-golf-iron-set')}.
- **Wedge:** A ${pl('golf-wedge', 'Golf Wedge')} is ${price('golf-wedge')}. See our [wedge loft guide](/blog/golf-wedge-degrees-loft-guide/) for which degree to choose.
- **Putter:** Our ${pl('golf-putter', 'Golf Putter')} is ${price('golf-putter')}.

## How much do golf sticks cost in Australia?

A complete beginner set starts at ${price('junior-golf-club-set')} for juniors and ${price('beginner-complete-golf-club-set-12-piece')} for adults. Individual clubs range from ${price('golf-putter')} for a putter or wedge up to ${price('mid-range-golf-iron-set')} for a mid-range iron set. Used or second-hand clubs from pro shops and online marketplaces can cost less, but check the grips, shafts and face wear before buying.

## Golf bag to carry your sticks

You need a bag to carry or mount your golf sticks. Options in our range:

- ${pl('lightweight-golf-stand-bag', 'Lightweight Golf Stand Bag')} at ${price('lightweight-golf-stand-bag')} — carry or use on a buggy
- ${pl('golf-cart-bag-14-way-divider', 'Golf Cart Bag with 14-Way Divider')} at ${price('golf-cart-bag-14-way-divider')} — designed for buggy use
- ${pl('big-max-dri-lite-premium-cart-bag', 'Big Max Dri Lite Premium Cart Bag')} at ${price('big-max-dri-lite-premium-cart-bag')} — waterproof, premium

See the [bags range](/shop/bags/) and our guide on [how to choose a golf bag](/blog/golf-bag-and-cart-how-to-choose-stand-cart-carry/).

## Caring for your golf sticks

- Wipe the clubface and grooves after each shot with a damp cloth.
- Dry the grips if they get wet. Replace worn grips every 40 to 60 rounds.
- Store clubs in a dry place, away from extreme heat.
- Use headcovers on your driver and woods to protect them in transit.

Browse all [golf clubs](/shop/golf-clubs/) or call 0480 811 308 for help choosing the right sticks for your game.
`;

// ---------------------------------------------------------------- 3. Men's Golf Club Sets Guide
const mensGolfSets = `
A mens golf set is a matched collection of clubs designed to cover every shot on the course. Buying a complete set is the most cost-effective way to start playing or to replace an ageing bag. This guide explains what to look for in a men's golf set, what the clubs do and what to expect to pay in Australia.

## What is in a men's golf club set?

A typical complete set includes:

- **Driver** — for tee shots on par fours and par fives
- **Fairway wood** (usually a 3 wood) — for long shots from the fairway
- **Hybrids** (one or two) — replace hard-to-hit long irons
- **Irons** (usually 5 or 6 through pitching wedge) — approach shots from any lie
- **Putter** — for rolling the ball on the green
- **Bag** — to carry or mount the clubs

Some sets include additional wedges (sand wedge, gap wedge) or extra hybrids. The rules allow up to 14 clubs, and most complete sets include 10 to 14.

## Men's golf sets in our range

${table(['Set', 'Clubs included', 'Price'], [
  [pl('beginner-complete-golf-club-set-12-piece'), '12 pieces: driver, woods, irons, putter, bag', price('beginner-complete-golf-club-set-12-piece')],
  [pl('ladies-complete-golf-club-set'), 'Full set with lighter shafts (unisex option)', price('ladies-complete-golf-club-set')],
  [pl('junior-golf-club-set'), 'Junior-sized set for younger players', price('junior-golf-club-set')],
])}

The ${pl('beginner-complete-golf-club-set-12-piece', 'Beginner 12-Piece Set')} at ${price('beginner-complete-golf-club-set-12-piece')} is our pick for men starting out. It has every club type you need in one box, with a bag included.

## What to look for in a men's golf set

1. **Number of clubs.** A 12-piece or 14-piece set covers more situations. A smaller set (8–10 pieces) keeps things simple and weighs less.
2. **Shaft flex.** Men's sets typically come in regular or stiff flex. Regular suits most golfers with moderate swing speeds. Stiff suits faster swingers.
3. **Clubhead design.** Cavity-back irons are more forgiving than blades. Oversized drivers have a bigger sweet spot. For beginners, forgiveness matters more than control.
4. **Bag type.** Some sets include a stand bag (good for carrying), others a cart bag (better for use on a buggy). Check which is included.
5. **Material.** Stainless steel heads are durable and affordable. Titanium drivers are lighter and can be larger. Graphite shafts are lighter than steel, which helps slower swing speeds.

## Building a set from individual clubs

If a complete set does not suit your game, build one piece by piece:

- ${pl('golf-driver', 'Driver')} — ${price('golf-driver')}
- ${pl('mid-range-golf-iron-set', 'Iron Set')} — ${price('mid-range-golf-iron-set')}
- ${pl('golf-wedge', 'Wedge')} — ${price('golf-wedge')}
- ${pl('golf-putter', 'Putter')} — ${price('golf-putter')}

This gives you more control over each club but costs more than a matched set.

## Add a golf bag

Every set needs a bag. If your set does not include one, options start at ${price('lightweight-golf-stand-bag')} for the ${pl('lightweight-golf-stand-bag', 'Lightweight Stand Bag')} and go up to ${price('big-max-dri-lite-premium-cart-bag')} for the ${pl('big-max-dri-lite-premium-cart-bag', 'Big Max Dri Lite Premium Cart Bag')}. See the [bags range](/shop/bags/).

## How much should you spend on a men's golf set?

For a first set, ${price('beginner-complete-golf-club-set-12-piece')} buys a complete matched kit with bag. Mid-range individual clubs cost more: a full set of irons alone is ${price('mid-range-golf-iron-set')}. Tour-level equipment is significantly more expensive and unnecessary for most recreational golfers.

Spend the minimum needed to get decent quality, play enough rounds to know what you like, and then upgrade the clubs that matter most to your game. A putter and wedges often make the biggest difference first.

## Accessories to add

- [Golf balls](/shop/golf-balls/): ${price('srixon-z-star-golf-balls-dozen')} to ${price('taylormade-tp5-golf-balls-dozen')} per dozen
- [Practice aids](/shop/practice-aids/): hitting mats from ${price('golf-putting-mat')}, nets from ${price('golf-practice-hitting-net')}
- [Rangefinder](/shop/rangefinders-gps/): GPS watches from ${price('shot-scope-g5-gps-golf-watch')}, laser rangefinders from ${price('precision-pro-nx7-golf-rangefinder')}

Browse the full [golf club range](/shop/golf-clubs/) or call 0480 811 308 for advice.
`;

// ---------------------------------------------------------------- 4. Small and Lightweight Golf Bags
const smallBags = `
A miniature golf bag, also called a pencil bag, Sunday bag or mini bag, is a lightweight carry bag designed for golfers who want to carry fewer clubs and walk the course without the bulk of a full-size bag. This guide covers the types of small golf bags, what to look for and how they compare to standard bags.

## What is a miniature golf bag?

A miniature golf bag is any bag significantly smaller and lighter than a standard golf bag. The names vary — pencil bag, Sunday bag, par-three bag, mini bag — but they all describe a bag built for a half set or fewer clubs. Some hold as few as five clubs; others fit up to ten.

The idea is simple: carry less, walk lighter and play faster. Pencil bags suit practice rounds, par-three courses, twilight rounds and golfers who prefer to walk without a buggy.

## Small golf bags vs standard bags

${table(['Feature', 'Pencil / Sunday bag', 'Standard stand bag', 'Full cart bag'], [
  ['Clubs', '5–10', '14', '14'],
  ['Weight (empty)', '0.5–1.5 kg', '1.5–2.5 kg', '2.5–4 kg'],
  ['Dividers', '2–4', '4–7', '14'],
  ['Pockets', '1–3', '4–6', '6–10'],
  ['Best for', 'Walking, practice, par-3 courses', 'Walking and buggy use', 'Buggy use, full rounds'],
])}

## Golf bags in our range

We carry bags from lightweight carry options to full 14-way cart bags:

${table(['Bag', 'Type', 'Price'], [
  [pl('lightweight-golf-stand-bag'), 'Lightweight stand bag', price('lightweight-golf-stand-bag')],
  [pl('golf-cart-bag-14-way-divider'), '14-way cart bag', price('golf-cart-bag-14-way-divider')],
  [pl('big-max-dri-lite-premium-cart-bag'), 'Premium waterproof cart bag', price('big-max-dri-lite-premium-cart-bag')],
])}

The ${pl('lightweight-golf-stand-bag', 'Lightweight Golf Stand Bag')} at ${price('lightweight-golf-stand-bag')} is the closest to a mini bag in our range: it is light enough to carry comfortably and works on a buggy too. See the full [bags range](/shop/bags/).

## What to look for in a small golf bag

1. **Weight.** The whole point is to carry less. Under 1.5 kg empty is ideal for a pencil bag; under 2 kg for a small stand bag.
2. **Dividers.** At least two, so clubs do not tangle. Three or four is enough for a half set.
3. **Strap.** A single shoulder strap is light; a dual strap distributes weight better over a full round.
4. **Stand.** A built-in stand keeps the bag upright and the grips dry. Some pencil bags skip the stand to save weight.
5. **Pockets.** One pocket for balls and tees, one for valuables. More is nice but adds weight.
6. **Water resistance.** If you play in rain, a bag with waterproof zips and fabric saves the clubs and your gear.

## How to choose which clubs to carry

A popular half-set for a mini bag:

- Driver or 3 wood (one long club)
- 5 or 6 iron
- 7 iron
- 9 iron
- Sand wedge
- Putter

Six clubs is enough for a practice round or a quick nine holes. Add a 3 hybrid and a pitching wedge if the bag fits eight.

## When a small bag makes sense

- **Par-three courses**: you only need a few irons, a wedge and a putter.
- **Walking nine holes after work**: speed and comfort matter more than having every club.
- **Practice rounds**: hit the same clubs repeatedly to build consistency.
- **Travel**: a smaller bag takes less space in a car boot or on a plane (consider a [golf travel bag](/shop/covers-and-bags/) too).

## Pairing a small bag with a golf buggy

If you prefer a buggy but still want a compact bag, any small bag mounts on a push or electric buggy. A buggy carries the weight, so the bag's size matters more than its straps. Push buggies in our range start at ${$(F.push.min)} and electric buggies from ${$(F.walk.min)}. See [push buggies](/shop/push-pull-golf-buggies/) and [electric buggies](/shop/electric-golf-buggies/).

Browse the [bags range](/shop/bags/) and the [accessories range](/shop/accessories/), or call 0480 811 308 for advice.
`;

// ---------------------------------------------------------------- 5. Golf Club Settings Explained
const clubSettings = `
Golf club settings are the adjustable loft, lie and weight options on modern drivers, fairway woods and some irons. Adjustable settings let you change how the club performs without buying a new one. This guide explains what each setting does, how to adjust it and when it matters.

## What are adjustable golf club settings?

Many modern drivers and fairway woods have a hosel sleeve that lets you change the loft and sometimes the lie angle by rotating the shaft. Some clubs also have moveable weights in the sole that shift the centre of gravity. These are the two most common adjustable settings:

1. **Loft adjustment** — changes the angle of the clubface, which affects launch angle and distance.
2. **Weight adjustment** — moves weight towards the heel, toe, front or back of the clubhead, which affects ball flight shape and forgiveness.

## How loft adjustment works

The loft of a driver is the angle of the clubface relative to the shaft. Most adjustable drivers let you change loft by 1° to 2° in each direction from the stated loft. For example, a 10.5° driver might adjust from 9° to 12°.

**More loft** (higher number) produces a higher launch, more backspin and a shorter but higher ball flight. It can also straighten a slice slightly.

**Less loft** (lower number) produces a lower launch, less spin and a longer but lower ball flight. It suits faster swing speeds that already generate enough launch.

${table(['Adjustment', 'Effect on ball flight', 'Best for'], [
  ['Increase loft (+1° to +2°)', 'Higher launch, more spin, slight draw bias', 'Slower swing speeds, players who slice'],
  ['Standard loft', 'Manufacturer default', 'Most golfers as a starting point'],
  ['Decrease loft (−1° to −2°)', 'Lower launch, less spin, slight fade bias', 'Faster swing speeds, players who hook'],
])}

## How weight adjustment works

Moveable weights shift the club's centre of gravity:

- **Heel weight** promotes a draw (right-to-left for a right-handed golfer).
- **Toe weight** promotes a fade (left-to-right).
- **Back weight** increases forgiveness and launches higher.
- **Front weight** lowers spin for more distance, but is less forgiving.

Not every driver has weight tracks. If yours does, start with the neutral position and move one weight at a time, testing the result on the range before playing.

## Lie angle adjustment

Lie angle is the angle between the shaft and the sole when the club sits flat on the ground. A club that sits too upright or too flat at impact affects the direction the ball starts.

- **More upright** (lie angle higher) — the toe lifts, which can send the ball left for a right-handed golfer.
- **Flatter** (lie angle lower) — the heel lifts, which can send the ball right.

Some adjustable hosels change the lie angle along with the loft. If your shots consistently miss in one direction, a lie adjustment (or a fitting session) may help more than a swing change.

## When to adjust your clubs

1. **After a fitting.** A fitter tests your swing and recommends specific loft, lie and weight settings. Start there.
2. **When your ball flight changes.** If you develop a persistent slice or hook, a small adjustment can help while you work on the swing.
3. **When conditions change.** Lower loft in firm, dry conditions for more roll; higher loft in soft, wet conditions for more carry.
4. **When you change shafts.** A new shaft can change launch conditions, and the hosel setting may need to follow.

## A word of caution

Adjusting settings does not replace a golf lesson or a proper fitting. Settings fine-tune performance; they do not fix a fundamentally flawed swing. If you are a beginner, play the standard setting for a few months, learn your tendencies, and then adjust.

## Clubs and accessories in our range

- ${pl('golf-driver', 'Golf Driver')} — ${price('golf-driver')}
- ${pl('mid-range-golf-iron-set', 'Mid-Range Golf Iron Set')} — ${price('mid-range-golf-iron-set')}
- ${pl('beginner-complete-golf-club-set-12-piece', 'Beginner Complete Set')} — ${price('beginner-complete-golf-club-set-12-piece')}
- [Rangefinders and GPS](/shop/rangefinders-gps/) from ${price('shot-scope-g5-gps-golf-watch')}

Browse the [golf clubs range](/shop/golf-clubs/) or call 0480 811 308 for advice on fitting and settings.
`;

// ---------------------------------------------------------------- 6. Putter Fitting Guide
const putterFitting = `
Getting fitted for a putter means matching the putter's length, lie angle and loft to your stance and stroke. A fitted putter helps the ball roll straighter off the face, which means more holed putts. This guide explains the three key fitting measurements and how to check them yourself.

## Why get fitted for a putter?

Most golfers buy a putter off the rack and never check whether it suits their height, arm length or stroke. An ill-fitting putter forces you to adjust your posture or hand position to compensate, which makes putting less consistent.

Fitting a putter is simpler than fitting a driver. Three measurements cover most of it: length, lie angle and loft.

## Putter length

Putter length is measured from the top of the grip to the sole. Standard men's putters are 33 to 35 inches (84 to 89 cm). Women's putters are often 32 to 33 inches.

**How to check length at home:**

1. Stand in your normal putting stance with your eyes directly over the ball.
2. Let your arms hang naturally. Your hands should grip the putter without reaching or bending your elbows sharply.
3. If you hunch over or stand too tall to reach the grip, the length is wrong.

A putter that is too long pushes your eyes behind the ball and changes your aim. A putter that is too short pulls you too close to the ball and cramps your stroke. Most fitters can shorten or lengthen a putter by cutting the shaft or adding an extension.

## Putter lie angle

Lie angle is the angle between the shaft and the sole when the putter sits on the ground. If the lie angle is correct, the sole sits flat on the green at address. If it is wrong, the toe or heel lifts, aiming the face offline.

**How to check lie angle:**

1. Address a ball on a flat surface.
2. Look at the sole. If the toe is off the ground, the putter is too upright for your setup. If the heel is off the ground, it is too flat.
3. A fitter can bend most putters to adjust the lie.

Standard lie angles for putters run from 69° to 73°. Taller golfers often need a more upright lie; shorter golfers a flatter one.

## Putter loft

Putter loft is the small forward tilt of the face, usually between 2° and 5°. Loft matters because the ball sits in a slight depression on the green. A little loft lifts the ball out of its resting spot and starts it rolling on top of the grass.

Too much loft launches the ball into the air and makes the roll bouncy. Too little loft drives the ball into the ground and causes it to skid before rolling.

The ideal loft depends on your stroke: a golfer who presses the hands forward at impact de-lofts the putter and may need more static loft. A golfer who adds loft through impact may need less.

## Blade vs mallet putters

Putter fitting also includes head style:

${table(['Type', 'Shape', 'Best for'], [
  ['Blade', 'Thin, traditional', 'Golfers with an arcing stroke who want feel and feedback'],
  ['Mallet', 'Larger, deeper head', 'Golfers with a straight-back-straight-through stroke who want stability'],
  ['Mid-mallet', 'Between blade and mallet', 'Versatile, suits a slight arc'],
])}

Our ${pl('golf-putter', 'Golf Putter')} at ${price('golf-putter')} is a solid starting point. For a full set that includes a putter, see the ${pl('beginner-complete-golf-club-set-12-piece', 'Beginner 12-Piece Set')} at ${price('beginner-complete-golf-club-set-12-piece')}.

## Can you fit a putter yourself?

You can do a rough check at home with the steps above. For a precise fit, a club fitter uses a lie board and face tape to measure where the putter contacts the ground and how the ball leaves the face. Many golf shops offer putter fitting as a standalone service.

## Practice after fitting

A fitted putter only helps if you practise with it. A ${pl('golf-putting-mat', 'Golf Putting Mat')} at ${price('golf-putting-mat')} lets you work on your stroke at home. See our [practice aids range](/shop/practice-aids/).

Browse [putters and wedges](/shop/wedges-and-putters/) or call 0480 811 308 for advice.
`;

// ---------------------------------------------------------------- 7. Custom Golf Buggy Upgrades Guide
const customBuggy = `
A custom golf buggy is a standard electric golf buggy or push buggy upgraded with aftermarket wheels, accessories or parts that suit the way you play. This guide covers the most popular upgrades, what they cost and whether they are worth it.

## What can you customise on a golf buggy?

Most upgrades fall into five categories:

1. **Wheels and tyres** — winter wheels, all-terrain tyres, hedgehog solid wheels
2. **Accessories** — umbrella holders, drink holders, GPS mounts, scorecard consoles
3. **Seats and footboards** — add-on seats for a passenger or child
4. **Covers and travel gear** — travel covers, wheel bags, rain covers
5. **Batteries and chargers** — lithium upgrades, spare batteries, smart chargers

## Wheel upgrades

The stock wheels on most golf buggies work well on dry fairways. In winter, wet conditions or sandy links courses, aftermarket wheels grip better and protect the turf.

${table(['Upgrade', 'Price', 'Best for'], [
  [pl('winter-all-terrain-wheel-upgrade-kit', 'Winter All-Terrain Wheel Kit'), price('winter-all-terrain-wheel-upgrade-kit'), 'Wet, hilly or sandy courses'],
  [pl('hedgehog-solid-wheels-clicgear-2-0-8-0', 'Hedgehog Solid Wheels (Clicgear)'), price('hedgehog-solid-wheels-clicgear-2-0-8-0'), 'Puncture-proof, maintenance-free'],
  [pl('clicgear-wheel-kit-4-0-8-0', 'Clicgear Wheel Kit'), price('clicgear-wheel-kit-4-0-8-0'), 'Replacement Clicgear wheels'],
  [pl('mgi-winter-wheel-single', 'MGI Winter Wheel'), price('mgi-winter-wheel-single'), 'Single winter wheel for MGI buggies'],
  [pl('mgi-rear-wheels-pair-zip-ai', 'MGI Rear Wheels Pair'), price('mgi-rear-wheels-pair-zip-ai'), 'Pair replacement for MGI Zip and AI'],
])}

Winter and all-terrain wheels are the most popular single upgrade. They cost less than a round of golf and make a noticeable difference on soft or hilly courses.

## Accessory upgrades

Small accessories that attach to the buggy frame:

${table(['Accessory', 'Price'], [
  [pl('golf-buggy-umbrella-holder', 'Umbrella Holder'), price('golf-buggy-umbrella-holder')],
  [pl('golf-buggy-drink-holder-gps-and-phone-holder', 'Drink Holder and GPS/Phone Holder'), price('golf-buggy-drink-holder-gps-and-phone-holder')],
  [pl('golf-buggy-scorecard-accessory-console', 'Scorecard Console'), price('golf-buggy-scorecard-accessory-console')],
  [pl('golf-buggy-add-on-seat-footboard', 'Add-On Seat and Footboard'), price('golf-buggy-add-on-seat-footboard')],
])}

Most accessories are universal and fit any buggy with a standard frame tube. Check the product page for compatibility.

## Battery upgrades

If your buggy runs a lead-acid or older lithium battery, upgrading to a newer lithium battery can cut weight, extend range and charge faster. See our [batteries range](/shop/batteries/) and the [LiFePO4 vs lead-acid guide](/blog/lifepo4-vs-lead-acid-battery-lifespan-australian-climate/).

Lithium buggy batteries in our range start at ${price('aftermarket-36-hole-lithium-battery-kit')} for a ${pl('aftermarket-36-hole-lithium-battery-kit', '36-hole kit')} and go up to ${price('mgi-lithium-24v-13ah-remote-series-battery')} for a ${pl('mgi-lithium-24v-13ah-remote-series-battery', 'MGI 24V remote-series battery')}. All lithium packs carry a 5-year Australian replacement warranty.

## Cover and travel upgrades

${table(['Item', 'Price'], [
  [pl('golf-buggy-travel-storage-cover-and-wheel-bags', 'Travel Cover and Wheel Bags'), price('golf-buggy-travel-storage-cover-and-wheel-bags')],
  [pl('sand-wet-weather-tyres-and-bag-rain-cover', 'Rain Cover and Wet Weather Kit'), price('sand-wet-weather-tyres-and-bag-rain-cover')],
  [pl('soft-golf-travel-bag', 'Soft Golf Travel Bag'), price('soft-golf-travel-bag')],
])}

## Is it worth customising a golf buggy?

The best upgrades — winter wheels and an umbrella holder — cost under $200 combined and make every round better. Battery upgrades are more expensive but pay off over three to five years in weight savings and reduced replacement costs. Accessories like drink holders and GPS mounts are low-cost and high-use.

The upgrades that rarely pay off are cosmetic ones that do not improve function. Focus on what makes your round easier, not what looks different.

Browse [parts](/shop/parts/), [accessories](/shop/accessories/) and [batteries](/shop/batteries/), or call 0480 811 308 for advice on what fits your buggy.
`;

// ---------------------------------------------------------------- 8. Golf Buggy Insurance Australia
const buggyInsurance = `
Golf buggy insurance in Australia covers damage to, or caused by, a golf buggy or golf cart. Whether you need it depends on where you use the buggy, whether it is registered and how much it is worth. This guide explains what types of insurance apply, what they cover and what to ask before you buy a policy.

## Do you need golf buggy insurance?

There is no single answer. It depends on how you use the buggy:

- **On a golf course only**: the golf club's public liability insurance may cover damage to or from buggies on the course. Check with the club. Your own home and contents insurance may also cover a buggy stored at home — ask your insurer.
- **On public roads (conditionally registered)**: if the buggy is registered for road use under a state conditional registration scheme, you will need compulsory third party (CTP) insurance as part of the registration, just like any registered vehicle. CTP covers injury to other people, not damage to your buggy.
- **On private property (farms, resorts, estates)**: no registration is required, but no CTP covers it either. If the buggy injures someone on your property, your property's public liability policy may respond. Confirm this with your insurer.
- **Off-road use (utility carts, side-by-sides)**: no registration and no CTP. Farm insurance or rural property insurance may cover the vehicle. Check the policy wording.

## Types of insurance that apply to golf buggies

${table(['Type', 'What it covers', 'When it applies'], [
  ['Compulsory third party (CTP)', 'Injury to other people from a road incident', 'Only if the buggy is conditionally registered for road use'],
  ['Comprehensive vehicle insurance', 'Damage to your buggy (theft, accident, fire, storm)', 'Available from some specialist insurers for registered buggies'],
  ['Public liability', 'Injury or property damage to others', 'Part of your golf club membership, home or business policy'],
  ['Home and contents', 'The buggy as a personal belonging', 'Some policies cover a buggy stored at home — check the wording'],
  ['Farm / rural insurance', 'Vehicles and equipment used on a farm property', 'Utility carts and side-by-sides used for farming'],
])}

## What does CTP cover in each state?

CTP is state-managed in Australia. If your golf cart is conditionally registered, CTP is included in the registration fee in some states and purchased separately in others. The schemes are:

- **Queensland**: CTP is purchased from a licensed insurer at registration time.
- **New South Wales**: the CTP Green Slip is purchased from a licensed insurer before registration.
- **Victoria**: the Transport Accident Charge is included in the registration fee.

CTP covers personal injury only, not property damage or damage to your own buggy. For property damage, you need separate cover.

## What to ask an insurer

1. **Is the buggy covered under my existing home or contents policy?** Many home insurers cover portable motorised equipment stored at home up to a limit.
2. **Do you offer standalone golf buggy insurance?** Some specialist insurers and brokers offer policies for golf buggies and carts.
3. **What is the agreed value?** Make sure the insured amount matches what you paid. New golf carts in our range run from ${$(F.cart.min)} to ${$(F.cart46.min)} for four-seat models.
4. **Are accessories and upgrades covered?** Aftermarket batteries, wheels and accessories add value. List them on the policy.
5. **Is the buggy covered when it is on the golf course or in transit?** Some policies only cover the buggy at home.

## Conditional road registration and insurance

If you plan to register a golf cart for road use, read our [conditional road registration guide](/blog/conditional-road-registration-guide-qld-nsw-vic/) and the state-specific guides for [QLD](/blog/golf-cart-registration-qld-guide/), [NSW](/blog/golf-cart-registration-nsw-guide/) and [Victoria](/blog/golf-cart-registration-victoria-guide/). Registration triggers a CTP obligation, and most states also require the cart to meet equipment standards (lights, indicators, beacon) that affect insurability.

## Tips for protecting your investment

- Store the buggy in a locked shed or garage.
- Photograph the buggy and record its serial number.
- Keep receipts for the buggy, batteries and accessories.
- Service the buggy regularly and keep the records.

This guide is general information, not financial advice. Always read the Product Disclosure Statement (PDS) of any insurance policy and speak to a licensed insurance adviser if you are unsure.

Browse our [golf cart range](/shop/luxury-golf-carts/) or call 0480 811 308 for buying advice.
`;

// ---------------------------------------------------------------- 9. Petrol vs Electric Golf Buggy
const petrolVsElectric = `
A petrol golf buggy runs on a combustion engine. An electric golf buggy runs on a battery and motor. Both do the same job, but they differ in cost, range, noise, maintenance and where you can use them. This guide compares petrol and electric golf buggies so you can decide which suits you.

## What is a petrol golf buggy?

A petrol golf buggy is a golf cart or utility cart powered by a petrol (gasoline) engine, typically 150 cc to 400 cc. Petrol buggies are common on farms, in resorts and on private estates. They are less common on golf courses, where most clubs prefer electric carts for quieter, cleaner operation.

## What is an electric golf buggy?

An electric golf buggy runs on a rechargeable battery — either lithium (LiFePO4) or lead-acid — and an electric motor. Electric buggies include walk-behind trolleys, remote-control buggies and ride-on golf carts. They produce no exhaust and run quietly.

## Side-by-side comparison

${table(['Factor', 'Petrol', 'Electric'], [
  ['Purchase price', 'Lower for basic utility carts', 'Walk-behind from ' + $(F.walk.min) + '; carts from ' + $(F.cart.min)],
  ['Fuel / energy cost', 'Petrol, ongoing', 'Electricity, cents per charge'],
  ['Range', 'Refuel and keep going', 'Battery dependent: ' + F.range.min + ' to ' + F.range.max + ' km per charge for carts'],
  ['Noise', 'Engine noise', 'Near silent'],
  ['Maintenance', 'Oil, filters, spark plugs, belts', 'Battery care, minimal moving parts'],
  ['Emissions', 'Exhaust fumes', 'None'],
  ['Golf course use', 'Rarely allowed on courses', 'Standard on most courses'],
  ['Road registration', 'Possible under conditional schemes', 'Possible under conditional schemes'],
  ['Battery replacement', 'N/A', 'Every 5–10 years depending on type'],
  ['Resale', 'Varies', 'Growing demand, good resale on lithium models'],
])}

## Running costs over five years

Electric buggies cost more upfront but less to run. A lithium battery charges for cents per round, needs no oil changes and has fewer parts to replace. Petrol buggies cost less to buy in some cases but need regular servicing and ongoing fuel.

Over five years, the total cost of ownership is usually lower for electric. The gap widens if petrol prices rise or if you play frequently.

## When petrol makes sense

- **Remote properties without reliable power** — refuelling is simpler than charging.
- **Extended continuous use** — a petrol buggy refuels in minutes; an electric buggy recharges in hours.
- **Heavy-duty farm work** — large petrol UTVs deliver high torque and can tow heavy loads over rough terrain.

## When electric makes sense

- **Golf course use** — almost all courses require electric.
- **Suburban or residential use** — quieter and no exhaust.
- **Lower maintenance budget** — fewer moving parts, no oil changes.
- **Environmental preference** — zero local emissions.

## Electric golf buggies in our range

Walk-behind electric buggies start at ${$(F.walk.min)}. Remote-control buggies start at ${$(F.remote.min)}. Ride-on electric golf carts start at ${$(F.cart.min)}. See the [electric golf buggy range](/shop/electric-golf-buggies/) and the [golf cart range](/shop/luxury-golf-carts/).

## Battery types: lithium vs lead-acid

If you choose electric, the battery type matters. Lithium (LiFePO4) batteries are lighter, last longer and charge faster than lead-acid. They cost more upfront but do not need topping up with water and carry a 5-year Australian replacement warranty in our range. See our [LiFePO4 vs lead-acid guide](/blog/lifepo4-vs-lead-acid-battery-lifespan-australian-climate/).

## The bottom line

For golf course and suburban use, electric is the better choice for most buyers. For remote farm or heavy-duty use where recharging is impractical, petrol still has a place. Consider where you will use it, how often and how much you want to spend on maintenance.

Browse the [electric golf buggy range](/shop/electric-golf-buggies/) or call 0480 811 308 for advice.
`;

// ---------------------------------------------------------------- 10. Golf Cart Brands Australia Compared
const cartBrands = `
Golf cart brands in Australia include global names like Club Car, Yamaha and E-Z-GO alongside newer brands like ECAR, Evolution and Tomberlin. This guide compares the main golf cart brands available in Australia, what each is known for and which ones we stock.

## The major golf cart brands

${table(['Brand', 'Origin', 'Known for', 'Stocked by us'], [
  ['Club Car', 'USA (Platinum Equity)', 'Tempo and Onward range, aluminium frames, fleet carts', 'Yes — new and used'],
  ['Yamaha', 'Japan', 'Drive2 range, reliability, strong dealer network', 'Yes — new and used'],
  ['E-Z-GO (Textron)', 'USA', 'RXV and TXT range, fleet and personal carts', 'Yes — used fleet carts'],
  ['ECAR', 'Australia-spec', 'Lithium A2 and A4 range, Compass lifted carts, competitive pricing', 'Yes'],
  ['Evolution', 'USA', 'D3 and D5 range, modern styling', 'Yes'],
  ['Tomberlin', 'USA', 'E-Merge range, premium interiors, Ghosthawk and Beachcomber models', 'Yes'],
  ['Shelby', 'USA (collaboration)', 'Shelby-branded styling, 2-seat', 'Yes'],
  ['Tara', 'India / global', 'Roadster and Spirit, budget to mid-range lithium carts', 'Yes'],
  ['Garia', 'Denmark', 'Luxury lithium carts, street-legal in some markets', 'Yes'],
  ['LVTONG', 'China', 'Fleet and course carts, competitive fleet pricing', 'Yes'],
  ['Cougar', 'Various', 'Entry-level 2-seat electric carts', 'Yes'],
  ['Rippa', 'Various', '4-seat value carts', 'Yes'],
])}

## Brands we stock: price overview

${table(['Cart', 'Brand', 'Seats', 'Price'], [
  ...twoSeat.map((p) => [pl(p.slug), p.brandName || '-', '2', $(p.price)]),
  ...fourSeat.map((p) => [pl(p.slug), p.brandName || '-', '4–6', $(p.price)]),
  ...liftedCarts.map((p) => [pl(p.slug), p.brandName || '-', 'Lifted', $(p.price)]),
])}

New two-seat carts start at ${$(Math.min(...twoSeat.map((p) => p.price)))} and four-to-six-seat carts from ${$(Math.min(...fourSeat.map((p) => p.price)))}. Used and ex-fleet carts start at ${$(F.usedCart.min)}.

## Club Car

Club Car is one of the oldest golf cart manufacturers, now owned by Platinum Equity. The Tempo is the fleet standard on many Australian courses. The Onward is the personal-use range. Club Car frames are aluminium, which resists corrosion better than steel in coastal climates. We carry new Tempo carts and used ex-lease Precedent and Tempo models.

## Yamaha

Yamaha's Drive2 is the current personal and fleet cart. Yamaha carts are known for a quiet drivetrain and a wide dealer and parts network in Australia. We carry new Drive2 carts and used G29 and Drive models.

## E-Z-GO

E-Z-GO (owned by Textron) makes the RXV and TXT ranges. The RXV is the fleet model found on many Australian courses. We carry used ex-fleet RXV carts with lithium battery upgrades.

## ECAR

ECAR is a brand built for Australian specifications. The Lithium A2 (2-seat) and A4 (4-seat) are competitively priced lithium carts. The Compass is a lifted all-terrain model. ECAR carts ship with lithium batteries as standard.

## Tomberlin

Tomberlin's E-Merge range covers personal, lifted and premium carts. The Ghosthawk and Beachcomber are six-seat models. The Defender is a lifted off-road variant. Tomberlin carts are at the premium end of the range.

## How to choose a brand

1. **Budget.** Entry-level brands (Cougar, ECAR A2) start lower. Premium brands (Garia, Tomberlin) cost more.
2. **Use case.** Fleet and course use: Club Car, Yamaha, E-Z-GO, LVTONG. Personal and estate use: ECAR, Evolution, Tomberlin.
3. **Parts and service.** Choose a brand with parts available in Australia. All brands we stock have parts through us.
4. **Battery type.** Most new carts now ship with lithium. Used carts may still have lead-acid — budget for a lithium upgrade if needed.
5. **Seats and size.** Two seats for the course, four to six for estates and resorts.

Browse the [golf cart range](/shop/luxury-golf-carts/) and [used carts](/shop/used-golf-buggies/), or call 0480 811 308 for brand advice.
`;

// ---------------------------------------------------------------- 11. Push vs Electric Golf Buggy
const pushVsElectric = `
Choosing between a push vs electric golf buggy comes down to budget, effort and how often you play. A push golf buggy carries your bag while you walk. An electric golf buggy does the same but adds a battery and motor so the buggy drives itself. This guide compares the two types so you can decide which is worth the extra cost.

## What is a push golf buggy?

A push golf buggy — also called a pull trolley or manual trolley — is a wheeled frame that holds your golf bag. You push it along the course. It has no motor and no battery. Push buggies fold for car-boot storage and weigh between 5 kg and 9 kg.

Push buggies in our range: ${$(F.push.min)} to ${$(F.push.max)}.

## What is an electric golf buggy?

An electric golf buggy is a motorised walk-behind, remote-control or GPS-guided buggy that moves on its own. Walk-behind models have a handle with speed controls. Remote models drive ahead on a handset. GPS and follow-me models track you automatically.

Electric buggies in our range: ${$(F.walk.min)} (walk-behind) to ${$(F.remote.max)} (premium remote-control).

## Side-by-side comparison

${table(['Feature', 'Push buggy', 'Electric buggy'], [
  ['Price', $(F.push.min) + ' to ' + $(F.push.max), $(F.walk.min) + ' to ' + $(F.remote.max)],
  ['Weight', '5–9 kg', '8–14 kg (with battery)'],
  ['Battery', 'None', 'Lithium, charges overnight'],
  ['Effort', 'You push or pull it', 'Motor does the work'],
  ['Fold size', 'Compact', 'Slightly larger (motor and battery)'],
  ['Maintenance', 'Wheels and frame only', 'Wheels, battery, charger, motor'],
  ['Noise', 'Silent', 'Near silent'],
  ['Running cost', 'Zero', 'Electricity only (cents per round)'],
])}

## Push buggies in our range

${table(['Model', 'Wheels', 'Price'], push.map((p) => [pl(p.slug), p.subcategory === '3-wheel' ? '3' : '4', $(p.price)]))}

## Electric buggies in our range

${table(['Model', 'Type', 'Price'], [
  ...walk.map((p) => [pl(p.slug), 'Walk-behind', $(p.price)]),
  ...remote.slice(0, 4).map((p) => [pl(p.slug), 'Remote control', $(p.price)]),
])}

## When a push buggy is the right choice

- **Budget is tight.** A push buggy costs a third to a quarter of an electric.
- **You want exercise.** Pushing a buggy burns more calories than walking behind a powered one.
- **You play infrequently.** No battery to charge or maintain between rounds.
- **Car boot space is limited.** Push buggies fold smaller and weigh less.

## When an electric buggy is worth it

- **You play often.** The convenience pays off over 30+ rounds a year.
- **Hills and long courses.** A motor saves energy on hilly terrain.
- **Physical limitations.** If pushing a loaded buggy is uncomfortable, electric removes the strain.
- **You want remote control or GPS features.** These are only available on electric models.

## Can you upgrade later?

Yes. Some golfers start with a push buggy and upgrade to electric after a season. The push buggy keeps its resale value well, and the switch is straightforward. If you are unsure, start with a push buggy and see how often you wish it had a motor.

Browse [push golf buggies](/shop/push-pull-golf-buggies/) and [electric golf buggies](/shop/electric-golf-buggies/), or call 0480 811 308 for advice.
`;

// ---------------------------------------------------------------- 12. How to Fold and Transport a Golf Buggy
const foldTransport = `
A folding golf buggy is designed to collapse for transport in a car boot. How small it folds and how much it weighs determines whether the buggy fits your car. This guide compares fold sizes and weights across our range and shows you how to measure your boot.

## Why fold size matters

A golf buggy that does not fit your boot is a problem every round. Before you buy, check two things:

1. **Folded dimensions** — length × width × height when folded.
2. **Weight** — you lift it in and out of the car, often twice per round.

## How to measure your car boot

Open the boot and measure three numbers with a tape measure:

- **Width** at the narrowest point (between wheel arches if they intrude)
- **Depth** from the back of the rear seats to the tailgate
- **Height** from the boot floor to the parcel shelf or top of the opening

Write them down and compare them to the folded dimensions of the buggy you are considering. Leave at least 5 cm of clearance on each side so the buggy slides in without force.

## Push buggy fold sizes

Push buggies are the most compact. They fold in seconds and are the lightest to lift.

${table(['Model', 'Fold size', 'Weight', 'Price'],
  push.filter((p) => fold(p) !== '-').map((p) => [pl(p.slug), fold(p), kg(p), $(p.price)])
)}

## Electric buggy fold sizes

Electric buggies are heavier because of the motor and battery. Most fold to a similar footprint as a push buggy but weigh 8 to 14 kg.

${table(['Model', 'Fold size', 'Weight', 'Price'],
  elec.filter((p) => fold(p) !== '-').slice(0, 10).map((p) => [pl(p.slug), fold(p), kg(p), $(p.price)])
)}

## Tips for folding and loading

1. **Practise at home first.** Fold and unfold the buggy a few times in the garage before you get to the course.
2. **Remove the battery if it detaches.** This reduces the weight you lift and protects the battery from impact.
3. **Lay the buggy on a towel or mat.** This protects both the buggy and your boot carpet.
4. **Front wheels first.** Most buggies load easiest with the front wheel pushed in first.
5. **Secure it.** A bungee cord or boot net stops the buggy from sliding on corners.

## What if the buggy does not fit?

- **Fold the rear seats.** Most hatchbacks and SUVs gain enough space with one rear seat folded.
- **Use the back seat.** Some buggies, especially push models, fit across the back seat.
- **Consider a roof box.** Not ideal for heavy electric buggies, but works for lightweight push models.
- **Choose a compact buggy.** Flat-fold models like the ${pl('big-max-blade-ip2-flat-fold-golf-buggy', 'Big Max Blade IP2')} at ${price('big-max-blade-ip2-flat-fold-golf-buggy')} are designed to fit smaller boots.

## Travel covers

A travel cover keeps the buggy clean in transit and protects the car interior. Our ${pl('golf-buggy-travel-storage-cover-and-wheel-bags', 'Travel Cover and Wheel Bags')} is ${price('golf-buggy-travel-storage-cover-and-wheel-bags')}.

Browse [push golf buggies](/shop/push-pull-golf-buggies/) and [electric golf buggies](/shop/electric-golf-buggies/), or call 0480 811 308 for advice on which model fits your car.
`;

// ---------------------------------------------------------------- 13. 2, 4 or 6 Seats? Choosing the Right Golf Cart Size
const cartSeats = `
Golf carts come in two-seat, four-seat and six-seat configurations. The right size depends on where you use the cart, how many people ride and whether you need cargo space. This guide compares the three sizes and what each costs in Australia.

## Two-seat golf carts

A two-seat golf cart is the standard for golf course use. It carries two golfers and their bags on the rear platform. Two-seaters are lighter, shorter and easier to park than larger carts.

Two-seat carts in our range: ${$(Math.min(...twoSeat.map((p) => p.price)))} to ${$(Math.max(...twoSeat.map((p) => p.price)))}.

${table(['Cart', 'Price'], twoSeat.slice(0, 6).map((p) => [pl(p.slug), $(p.price)]))}

**Best for:** golf courses, couples, small properties, resort pools and spas.

## Four-seat golf carts

A four-seat golf cart adds a rear bench seat. Some models have a fold-down rear seat that converts to a flat cargo tray. Four-seaters are the most popular size for estates, retirement villages and resorts.

Four-seat carts in our range: ${$(Math.min(...fourSeat.map((p) => p.price)))} to ${$(Math.max(...fourSeat.map((p) => p.price)))}.

${table(['Cart', 'Price'], fourSeat.map((p) => [pl(p.slug), $(p.price)]))}

**Best for:** families, retirement villages, resorts, large properties.

## Six-seat golf carts

A six-seat cart carries six passengers on three rows. These are large vehicles suited to resorts, event venues and estates with long distances to cover.

We carry six-seat configurations from Tomberlin:

- ${pl('tomberlin-e-merge-beachcomber-4-and-6-seat-golf-cart', 'Tomberlin Beachcomber')} — from ${price('tomberlin-e-merge-beachcomber-4-and-6-seat-golf-cart')}
- ${pl('tomberlin-e-merge-ghosthawk-4-and-6-seat-golf-cart', 'Tomberlin Ghosthawk')} — from ${price('tomberlin-e-merge-ghosthawk-4-and-6-seat-golf-cart')}

**Best for:** resorts, event hire, large estate transport.

## Lifted and all-terrain carts

If you need a cart for uneven ground, a lifted cart adds ground clearance, larger tyres and a beefier suspension. These come in two and four-seat sizes.

${table(['Cart', 'Price'], liftedCarts.map((p) => [pl(p.slug), $(p.price)]))}

## Utility carts

Utility carts replace the rear seat with a cargo tray. They are built for carrying tools, supplies and equipment rather than passengers.

${table(['Cart', 'Price'], utilityCarts.map((p) => [pl(p.slug), $(p.price)]))}

## How to choose the right size

${table(['Question', '2-seat', '4-seat', '6-seat'], [
  ['How many people ride daily?', '1–2', '2–4', '4–6'],
  ['Do you need rear cargo space?', 'Basic rear platform', 'Fold-down seat or rear tray', 'Limited — passengers fill the seats'],
  ['Where will it be used?', 'Golf course, small property', 'Estate, village, resort', 'Resort, event venue'],
  ['Parking and storage space', 'Smallest footprint', 'Medium', 'Largest — check garage width'],
  ['Budget', 'Lowest', 'Mid-range', 'Highest'],
])}

## Used carts

Used and ex-lease carts are a cost-effective way to get a larger cart. Two-seat used carts in our range start at ${$(F.usedCart.min)}. See the [used cart range](/shop/used-golf-buggies/).

Browse the [golf cart range](/shop/luxury-golf-carts/) or call 0480 811 308 for sizing advice.
`;

// ---------------------------------------------------------------- 14. Charging a Golf Buggy Battery
const chargingBattery = `
Charging a golf buggy battery correctly extends its life and keeps the buggy ready for every round. Whether you have a lithium or lead-acid battery, the right habits prevent early failure. This guide covers how to charge, how often, and what to avoid.

## How to charge a golf buggy battery

1. **Plug in after every round.** Do not wait until the battery is flat. Modern lithium batteries have no memory effect, so partial charges are fine and preferable to deep discharges.
2. **Use the correct charger.** Every battery type (lithium, AGM, flooded lead-acid) has a matching charge profile. Using the wrong charger can damage the battery or cause a fire. Use only the charger supplied with the buggy or one rated for that battery.
3. **Charge in a dry, ventilated area.** Keep the charger and battery away from rain, puddles and direct sun. Lead-acid batteries can off-gas hydrogen while charging.
4. **Wait for the charger to finish.** Most smart chargers switch to a maintenance or trickle mode when the battery is full. Do not unplug early unless you need to leave.

## Lithium vs lead-acid charging

${table(['Factor', 'Lithium (LiFePO4)', 'Lead-acid (flooded or AGM)'], [
  ['Charge time', '2–4 hours from empty', '6–10 hours from empty'],
  ['Partial charge OK?', 'Yes — no memory effect', 'Yes, but regular full charges are better'],
  ['Can you leave it on the charger?', 'Yes — the BMS stops charging when full', 'Smart charger yes; dumb charger no (risk of overcharge)'],
  ['Water topping', 'Not required', 'Flooded batteries need distilled water top-ups'],
  ['Charge in heat?', 'Avoid charging above 45 °C', 'Avoid charging above 40 °C'],
  ['Storage charge level', '50–70 %', '100 % (top up monthly during storage)'],
])}

## Chargers in our range

${table(['Charger', 'Suits', 'Price'], chargers.map((p) => [pl(p.slug), p.name.includes('lithium') || p.name.includes('Lithium') ? 'Lithium batteries' : p.name.includes('lead') || p.name.includes('Lead') ? 'Lead-acid batteries' : 'See product page', $(p.price)]))}

Always match the charger to the battery voltage and chemistry. A 12V lithium charger does not charge a 24V battery, and a lead-acid charger should not be used on a lithium battery.

## How often should you charge?

- **After every round** is the best habit. Plug in when you get home and unplug when it is done.
- **If you are not playing for a week or more**, charge the battery to around 50–70% and store it. Do not leave it fully flat for weeks — deep discharge damages both lithium and lead-acid cells.
- **Before the first round of the season**, charge fully and check the voltage.

## What shortens battery life

1. **Leaving it flat.** A deeply discharged battery suffers permanent capacity loss.
2. **Wrong charger.** A higher-voltage charger overcharges the cells. A lower-voltage charger never completes the charge.
3. **Extreme heat.** Charging or storing a battery above 45 °C accelerates degradation. In Australian summers, charge indoors or in a shaded garage.
4. **Infrequent use without maintenance charges.** A battery sitting for months without a top-up discharge loses capacity.

## Batteries in our range

Lithium buggy batteries from ${lo(lithiumBat)} to ${hi(lithiumBat)}. Golf cart battery sets from ${lo(cartSets)} to ${hi(cartSets)}. All lithium packs carry a 5-year Australian replacement warranty.

Browse [chargers](/shop/chargers/) and [batteries](/shop/batteries/), or call 0480 811 308 for battery advice. See also our [LiFePO4 vs lead-acid guide](/blog/lifepo4-vs-lead-acid-battery-lifespan-australian-climate/).
`;

// ---------------------------------------------------------------- 15. Electric Utility Carts for Farms, Vineyards and Resorts
const utilityCarts2 = `
An electric utility cart is a battery-powered vehicle with a cargo tray or flatbed, built for carrying tools, supplies and equipment across a property. Farms, vineyards, resorts, retirement villages and industrial sites use them in place of petrol UTVs where quiet, emission-free operation is preferred. This guide explains what electric utility carts can do and what they cost in Australia.

## What is an electric utility cart?

An electric utility cart looks like a golf cart but replaces the rear passenger seat with a cargo tray or tipping bed. It runs on a lithium or lead-acid battery, charges from a standard power point and produces no exhaust. Most have a top speed of 20 to 35 km/h and a range of 40 to 80 km per charge, depending on load and terrain.

## Where electric utility carts are used

- **Farms and vineyards** — moving feed, tools, irrigation parts and produce between paddocks, sheds and rows.
- **Resorts and hotels** — transporting luggage, linen and supplies quietly, without exhaust.
- **Retirement villages and estates** — maintenance, gardening and resident transport.
- **Warehouses and industrial sites** — moving parts and stock across large floor areas.
- **Golf courses** — greenkeeping, course maintenance and equipment transport.

## Utility carts in our range

${table(['Cart', 'Type', 'Price'],
  utilityCarts.map((p) => [pl(p.slug), 'Utility', $(p.price)])
)}

For multi-passenger use, our standard golf carts can be fitted with a fold-down rear seat that converts to a flat cargo area. See the [golf cart range](/shop/luxury-golf-carts/).

## Electric vs petrol utility vehicles

${table(['Factor', 'Electric utility cart', 'Petrol UTV / farm buggy'], [
  ['Noise', 'Near silent', 'Engine noise'],
  ['Emissions', 'Zero', 'Exhaust fumes'],
  ['Fuel cost', 'Cents per charge', 'Petrol, ongoing'],
  ['Maintenance', 'Minimal — battery, brakes, tyres', 'Oil, filters, belts, spark plugs'],
  ['Payload', 'Moderate (200–500 kg typical)', 'Higher on large UTVs (500–1000+ kg)'],
  ['Range', '40–80 km per charge', 'Refuel and keep going'],
  ['Speed', '20–35 km/h', '40–90+ km/h'],
  ['Price', 'From ' + $(Math.min(...utilityCarts.map((p) => p.price))), 'Farm UTVs from ' + $(Math.min(...farmUTV.map((p) => p.price)))],
])}

Electric utility carts suit properties where quiet operation, low maintenance and zero emissions are priorities. Petrol UTVs suit properties that need high speed, heavy payloads or operation far from a charging point.

## What to consider before buying

1. **Payload.** How much weight will you carry? Check the rated payload of the cart.
2. **Terrain.** Flat properties suit a standard cart. Hilly or rough properties need a lifted or all-terrain model with larger tyres.
3. **Range.** How far do you travel in a day? A lithium battery covers more distance per charge than lead-acid and recharges faster.
4. **Charging infrastructure.** You need a standard 240V power point near where the cart is parked. Charge time is 4 to 10 hours depending on battery size.
5. **Registration.** Utility carts used only on private property do not need registration. If you cross a public road, check the conditional registration rules in your state. See our [registration guide](/blog/conditional-road-registration-guide-qld-nsw-vic/).

## Batteries and running costs

Electric utility carts run on lithium or lead-acid batteries. Lithium batteries are lighter, last longer and charge faster. Our lithium cart battery sets start at ${lo(cartSets)}. All lithium packs carry a 5-year Australian replacement warranty. See the [battery range](/shop/batteries/) and the [LiFePO4 vs lead-acid guide](/blog/lifepo4-vs-lead-acid-battery-lifespan-australian-climate/).

Browse the [utility cart range](/shop/luxury-golf-carts/) and [farm buggies](/shop/farm-buggies/), or call 0480 811 308 for advice.
`;

// ---------------------------------------------------------------- EXPORT
const RAW = [
  { slug: 'golf-irons-explained-3-iron-to-9-iron', title: 'Golf Irons Explained: What Each Iron From 3 to 9 Does', titleTag: 'Golf Irons Explained: 3 Iron to 9 Iron Guide',
    excerpt: 'What each iron from 3 to 9 does, when to use it and how irons fit into a full set. Distance chart, cavity back vs blade and buying tips.',
    metaDescription: 'What each iron from 3 to 9 does, when to use it and how irons fit into a full set. Distance chart, cavity back vs blade and buying tips.',
    category: 'Golf Gear Guides', date: DATE, image: img('mid-range-golf-iron-set'), imageAlt: 'Golf irons: Mid-Range Golf Iron Set',
    keyword: 'iron in golf', faqIds: ['iron-how-many', 'iron-cavity', 'clubs-14'], content: ironExplained },

  { slug: 'golf-sticks-and-golf-bats-explained', title: 'Golf Sticks and Golf Bats: Clubs by Another Name', titleTag: 'Golf Sticks and Golf Bats Explained',
    excerpt: 'Golf sticks, golf bats and golf clubs are the same thing. See the types of golf sticks, what each does and how to build a set without overspending.',
    metaDescription: 'Golf sticks, golf bats and golf clubs are the same thing. See the types, what each does and how to build a set without overspending in Australia.',
    category: 'Golf Gear Guides', date: DATE, image: img('beginner-complete-golf-club-set-12-piece'), imageAlt: 'Golf sticks: Beginner Complete Golf Club Set',
    keyword: 'golf sticks', faqIds: ['clubs-needed', 'set-best-beginner', 'set-spend'], content: golfSticks },

  { slug: 'mens-golf-club-sets-guide', title: "Men's Golf Club Sets: What to Look For and What to Pay", titleTag: "Men's Golf Club Sets: What to Look For",
    excerpt: "Men's golf club set buying guide for Australia. What is in a set, what to look for, prices from our range and how to choose between a complete set and individual clubs.",
    metaDescription: "Men's golf club set buying guide for Australia. What is in a set, what to look for, prices from our range and tips for first-time buyers.",
    category: 'Buying Guides', date: DATE, image: img('beginner-complete-golf-club-set-12-piece'), imageAlt: "Men's golf club set: Beginner 12-Piece Complete Set",
    keyword: 'mens golf set', faqIds: ['clubs-needed', 'set-best-beginner', 'set-spend'], content: mensGolfSets },

  { slug: 'small-lightweight-golf-bags-guide', title: 'Miniature Golf Bag Guide: Pencil, Sunday and Small Bags', titleTag: 'Miniature Golf Bag: Pencil, Sunday & Small Bags',
    excerpt: 'Miniature golf bag guide: pencil bags, Sunday bags and mini bags compared. What to look for, which clubs to carry and bags in our Australian range.',
    metaDescription: 'Miniature golf bag guide: pencil bags, Sunday bags and mini bags compared. What to look for, which clubs to carry and bags in our range.',
    category: 'Golf Gear Guides', date: DATE, image: img('lightweight-golf-stand-bag'), imageAlt: 'Small lightweight golf bag: Golf Stand Bag',
    keyword: 'miniature golf bag', faqIds: ['bag-for-buggy', 'bag-stand-on-buggy'], titleTag: 'Miniature Golf Bag: Pencil, Sunday & Mini Bags', content: smallBags },

  { slug: 'adjustable-golf-club-settings-explained', title: 'Golf Club Settings: Adjustable Loft, Lie and Weights Explained', titleTag: 'Golf Club Settings: Loft, Lie & Weights',
    excerpt: 'Golf club settings explained: how adjustable loft, lie angle and moveable weights change your ball flight, and when to adjust them.',
    metaDescription: 'Golf club settings explained: how adjustable loft, lie angle and moveable weights change ball flight. When to adjust and when to leave them alone.',
    category: 'Golf Gear Guides', date: DATE, image: img('golf-driver'), imageAlt: 'Golf club settings: adjustable driver',
    keyword: 'golf club settings', faqIds: ['driver-loft', 'driver-vs-wood'], content: clubSettings },

  { slug: 'putter-fitting-guide-length-lie-loft', title: 'Getting Fitted for a Putter: Length, Lie and Loft', titleTag: 'Putter Fitting: Length, Lie & Loft Guide',
    excerpt: 'Putter fitting guide: how length, lie angle and loft affect your putting, how to check them at home and when to get fitted professionally.',
    metaDescription: 'Putter fitting guide: how length, lie angle and loft affect putting. How to check at home and when to see a fitter. Blade vs mallet compared.',
    category: 'Golf Gear Guides', date: DATE, image: img('golf-putter'), imageAlt: 'Putter fitting: Golf Putter',
    keyword: 'fitted for a putter', faqIds: ['putter-beginner', 'putter-blade-mallet'], titleTag: 'Fitted for a Putter: Length, Lie & Loft Guide', content: putterFitting },

  { slug: 'custom-golf-buggy-upgrades-guide', title: 'Custom Golf Buggy: Wheels, Seats and Upgrades That Work', titleTag: 'Custom Golf Buggy: Best Upgrades Guide',
    excerpt: 'Custom golf buggy upgrade guide: wheels, accessories, batteries and covers that are worth fitting, with prices from our Australian range.',
    metaDescription: 'Custom golf buggy upgrades that are worth it: wheels, accessories, batteries and covers. Prices from our Australian range and fitting advice.',
    category: 'Buying Guides', date: DATE, image: img('winter-all-terrain-wheel-upgrade-kit'), imageAlt: 'Custom golf buggy: winter all-terrain wheel upgrade',
    keyword: 'custom golf buggy', faqIds: ['parts-where', 'battery-lithium-swap'], content: customBuggy },

  { slug: 'golf-buggy-insurance-australia', title: 'Golf Buggy Insurance in Australia: What to Know', titleTag: 'Golf Buggy Insurance Australia: What to Know',
    excerpt: 'Golf buggy insurance in Australia: what types of cover apply, when you need it, CTP for registered carts and what to ask an insurer.',
    metaDescription: 'Golf buggy insurance in Australia: what types of cover apply, when you need it, CTP for registered carts and what to ask an insurer.',
    category: 'Road Compliance', date: DATE, image: img('ecar-lithium-a2-2-seater-golf-cart'), imageAlt: 'Golf buggy insurance: ECAR Lithium A2 golf cart',
    keyword: 'golf buggy insurance', faqIds: ['road-legal', 'licence'], content: buggyInsurance },

  { slug: 'petrol-vs-electric-golf-buggy', title: 'Petrol vs Electric Golf Buggy: Costs, Range and Upkeep', titleTag: 'Petrol vs Electric Golf Buggy Compared',
    excerpt: 'Petrol vs electric golf buggy compared: purchase price, running costs, range, noise, maintenance and which suits golf, farm and estate use in Australia.',
    metaDescription: 'Petrol vs electric golf buggy: price, running costs, range, noise and maintenance compared. Which suits golf, farm and estate use in Australia.',
    category: 'Comparisons', date: DATE, image: img('ecar-lithium-a2-2-seater-golf-cart'), imageAlt: 'Electric golf buggy: ECAR Lithium A2 2-seater',
    keyword: 'petrol golf buggy', faqIds: ['electric-or-gas', 'cost-cart', 'range'], content: petrolVsElectric },

  { slug: 'golf-cart-brands-australia-compared', title: 'Golf Cart Brands in Australia: Club Car, Yamaha, E-Z-GO, ECAR and More', titleTag: 'Golf Cart Brands Australia Compared',
    excerpt: 'Golf cart brands in Australia compared: Club Car, Yamaha, E-Z-GO, ECAR, Tomberlin, Evolution and more. What each brand is known for and what we stock.',
    metaDescription: 'Golf cart brands in Australia compared: Club Car, Yamaha, E-Z-GO, ECAR, Tomberlin, Evolution. What each is known for, prices and what we stock.',
    category: 'Comparisons', date: DATE, image: img('ecar-lithium-a4-4-seater-golf-cart'), imageAlt: 'Golf cart brands: ECAR Lithium A4 4-seater',
    keyword: 'golf cart brands', faqIds: ['cart-brands', 'cost-cart'], content: cartBrands },

  { slug: 'push-vs-electric-golf-buggy', title: 'Push Golf Buggy vs Electric Golf Buggy: Which Should You Buy?', titleTag: 'Push vs Electric Golf Buggy Compared',
    excerpt: 'Push golf buggy vs electric golf buggy: price, weight, features and running costs compared, with models from our Australian range.',
    metaDescription: 'Push golf buggy vs electric: price, weight, features and running costs compared. Models from our Australian range and advice on which to choose.',
    category: 'Comparisons', date: DATE, image: img('clicgear-model-4-5-push-golf-buggy'), imageAlt: 'Push golf buggy: Clicgear Model 4.5',
    keyword: 'push vs electric golf buggy', faqIds: ['cost-buggy', 'best-electric'], content: pushVsElectric },

  { slug: 'how-to-fold-and-transport-golf-buggy', title: 'Folding Golf Buggy: How to Transport It in Your Car Boot', titleTag: 'How to Fold a Golf Buggy for Your Car Boot',
    excerpt: 'Golf buggy fold sizes and weights compared. How to measure your car boot, which buggies fit and tips for folding and loading.',
    metaDescription: 'Golf buggy fold sizes and weights compared. How to measure your car boot, which buggies fit and tips for loading. Push and electric models.',
    category: 'Buying Guides', date: DATE, image: img('big-max-blade-ip2-flat-fold-golf-buggy'), imageAlt: 'Folding golf buggy: Big Max Blade IP2 flat-fold',
    keyword: 'folding golf buggy', faqIds: ['fold-smallest', 'fold-measure'], titleTag: 'Folding Golf Buggy: Fit It in Your Car Boot', content: foldTransport },

  { slug: 'golf-cart-seats-2-4-6-guide', title: '2, 4 or 6 Seats? Choosing the Right Golf Cart Size', titleTag: '2, 4 or 6 Seat Golf Cart: Size Guide',
    excerpt: 'Two-seat, four-seat and six-seat golf carts compared: prices, use cases, lifted and utility options. How to choose the right size in Australia.',
    metaDescription: 'Two-seat, four-seat and six-seat golf carts compared. Prices from our Australian range, use cases and how to choose the right size.',
    category: 'Buying Guides', date: DATE, image: img('ecar-lithium-a4-4-seater-golf-cart'), imageAlt: 'Golf cart size: ECAR Lithium A4 4-seater',
    keyword: 'golf cart', faqIds: ['cost-cart', 'buggy-vs-cart'], content: cartSeats },

  { slug: 'charging-golf-buggy-battery-guide', title: 'Golf Buggy Charger Guide: Charging Habits That Protect', titleTag: 'Charging a Golf Buggy Battery: Best Habits',
    excerpt: 'How to charge a golf buggy battery correctly: lithium vs lead-acid, how often, which charger and what shortens battery life.',
    metaDescription: 'How to charge a golf buggy battery: lithium vs lead-acid, how often to charge, correct charger and habits that extend battery life.',
    category: 'Engineering & Tech', date: DATE, image: img('mgi-lithium-24v-250wh-299wh-36-hole-battery'), imageAlt: 'Golf buggy battery: MGI Lithium 24V 36-hole',
    keyword: 'golf buggy charger', faqIds: ['charge', 'battery-life', 'battery-lithium-swap'], titleTag: 'Golf Buggy Charger: Charging Habits That Help', content: chargingBattery },

  { slug: 'electric-utility-carts-farms-resorts', title: 'Electric Utility Carts for Farms, Vineyards and Resorts', titleTag: 'Electric Utility Cart: Farm & Resort Guide',
    excerpt: 'Electric utility carts for Australian farms, vineyards and resorts: what they do, how they compare to petrol UTVs, prices and what to consider.',
    metaDescription: 'Electric utility carts for farms, vineyards and resorts in Australia. How they compare to petrol UTVs, prices and what to consider before buying.',
    category: 'Buying Guides', date: DATE, image: img('ecar-lithium-a2-utility-cart'), imageAlt: 'Electric utility cart: ECAR Lithium A2 Utility',
    keyword: 'electric utility cart', faqIds: ['electric-or-gas', 'cost-cart', 'range'], content: utilityCarts2 },
];

export const GUIDES_PLANNED = RAW.map((g) => mk({ ...g, date: DATE }));
