import { pageMeta } from '@/lib/pageMeta';
import LegalPage from '@/src/components/LegalPage';
import FaqSection from '@/src/components/FaqSection';
import { faqsForPage } from '@/src/config/faq';
import { SITE, SHOP, CONTACT } from '@/src/config/site';
import { seoTitle, seoDesc } from '@/lib/seo';
import { FACTS } from '@/src/config/faq';
import { PRODUCTS } from '@/src/config/products';

const putter = PRODUCTS.find((p) => p.slug === 'golf-putter');
const money = (n) => `$${n.toLocaleString('en-AU')}`;
const CITIES = [['Brisbane', '4000'], ['Sydney', '2000'], ['Melbourne', '3000'], ['Adelaide', '5000'], ['Perth', '6000'], ['Hobart', '7000']];

export const metadata = pageMeta({
  path: '/shipping/',
  title: 'Shipping & Delivery Australia',
  description: 'Australia-wide delivery for golf buggies and carts from The Buggy Shop. See how freight is calculated at checkout from your postcode and what you order.',
});

// NOTE: freight figures on this page come from the checkout calculator (src/config/freight.js). The business
// owner must confirm transit times before this page is relied on.
export default function ShippingPage() {
  return (
    <>
    <LegalPage
      title="Shipping & Delivery"
      path="/shipping/"
      intro="How your golf buggy, ride-on cart, battery or accessory reaches you anywhere in Australia."
      updated="October 2026"
      sections={[
        {
          heading: 'How freight is calculated',
          body: [
            `Orders are dispatched from Brisbane. ${SHOP.freightSummary} Small items travel by parcel, battery sets and crated kids buggies by pallet, and carts, side-by-sides and dune buggies by vehicle transport. The freight shown at checkout is added to your order total.`,
            `Examples for one ride-on golf cart: ${CITIES.map(([city, pc]) => `${city} ${FACTS.cartTo(pc)}`).join(', ')}. A golf putter on its own is ${money(FACTS.freightFor(putter, '4000'))} to Brisbane. Regional and remote postcodes can cost more.`,
            `Norfolk Island, Christmas Island, the Cocos Islands and any postcode the checkout cannot price need a call to ${CONTACT.phoneDisplay} before ordering.`,
          ],
        },
        {
          heading: 'Before it leaves us',
          body: [
            'Every vehicle is inspected before dispatch and arrives 95%+ pre-assembled and battery-conditioned for drive-away use.',
            'Dispatch begins once payment has cleared. We email you the carrier details and tracking information when your order ships.',
          ],
        },
        {
          heading: 'On delivery',
          body: [
            ['Be available at the delivery address, or nominate someone who can receive the vehicle.', 'Check the vehicle and packaging at the time of delivery and note any visible damage on the carrier paperwork.', `Contact us on ${CONTACT.phoneDisplay} or ${CONTACT.email} the same day if anything is damaged or missing so we can lodge a claim.`],
          ],
        },
        {
          heading: 'Delivery times and remote areas',
          body: [
            'Transit time depends on the carrier route and your location. We confirm an estimated delivery window by email when your order is dispatched. Rural, regional and island addresses may need extra time.',
          ],
        },
      ]}
    />
    <div className="max-w-3xl mx-auto px-4 sm:px-8 pb-16">
      <FaqSection faqs={faqsForPage('/shipping/')} url="/shipping/" heading="Delivery and payment: your questions answered" id="shipping-faq" />
    </div>
    </>
  );
}
