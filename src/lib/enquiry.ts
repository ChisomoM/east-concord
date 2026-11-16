import { CONTACT } from '@/(public)/landing/content';

export interface Enquiry {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  matter: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;
const ADS_ID = import.meta.env.VITE_GOOGLE_ADS_ID as string | undefined;
const ADS_LABEL = import.meta.env.VITE_GOOGLE_ADS_CONVERSION_LABEL as string | undefined;

/** Loads the Google tag once, only when VITE_GOOGLE_ADS_ID is set. */
export function initTracking() {
  if (!ADS_ID || window.gtag) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ADS_ID)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  // gtag.js needs the real `arguments` object pushed, not a rest array.
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', ADS_ID);
}

function trackConversion() {
  if (ADS_ID && ADS_LABEL && window.gtag) {
    window.gtag('event', 'conversion', { send_to: `${ADS_ID}/${ADS_LABEL}` });
  }
}

export type SubmitResult = 'sent' | 'mailto';

/**
 * Sends the enquiry. With VITE_ENQUIRY_ENDPOINT set (a Formspree-style URL that
 * accepts JSON) it POSTs there. Without it, it opens the visitor's email app
 * addressed to the department, so no enquiry is silently lost.
 */
export async function submitEnquiry(data: Enquiry): Promise<SubmitResult> {
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: `Website enquiry: ${data.service}` }),
    });
    if (!res.ok) throw new Error(`Enquiry endpoint returned ${res.status}`);
    trackConversion();
    return 'sent';
  }

  const body = [
    `Name: ${data.name}`,
    `Company: ${data.company || '-'}`,
    `Email: ${data.email}`,
    `Telephone / WhatsApp: ${data.phone}`,
    `Country: ${data.country}`,
    `Legal service required: ${data.service}`,
    '',
    data.matter,
  ].join('\n');
  window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry: ${data.service}`)}&body=${encodeURIComponent(body)}`;
  trackConversion();
  return 'mailto';
}
