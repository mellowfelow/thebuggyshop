// src/config/waLink.js
// The ONLY place a customer -> business WhatsApp link is built. Every such message starts with the website
// name, hardcoded here, and the customer's message follows underneath (crosscheck B20a).
// Imports core.js only, so client components can use it without shipping the product catalogue.
import { SITE, CONTACT } from './core.js';

export const WA_SITE_LINE = `*Website: ${SITE.name}* (${SITE.domain})`;

export function waCustomerText(message = '') {
  return `${WA_SITE_LINE}\n\n${message}`;
}

export function waLink(message = '') {
  const shopPhone = (CONTACT.whatsapp || CONTACT.phone).replace(/[^0-9]/g, '');
  return `https://wa.me/${shopPhone}?text=${encodeURIComponent(waCustomerText(message))}`;
}
