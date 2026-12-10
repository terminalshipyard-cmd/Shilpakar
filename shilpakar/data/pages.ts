export interface LegalSection {
  heading: string;
  body: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DRAFT_LEGAL_BANNER =
  'Draft: needs legal review — placeholder policy text provided for structure and design preview only.';

export const PRIVACY_PAGE_DATA = {
  title: 'Privacy Notice',
  eyebrow: 'Policy Draft',
  intro:
    'This draft explains how Shilpakar handles enquiry and commission details submitted on this site.',
  sections: [
    {
      heading: '1. Information collected on enquiry',
      body: 'When you submit a piece enquiry or commission brief, we collect your name, email address, optional WhatsApp number, destination country, and project notes solely to prepare a written quote.',
    },
    {
      heading: '2. Preview mode handling',
      body: 'During design preview, form submissions are validated and logged temporarily without persistent storage or automated marketing emails.',
    },
    {
      heading: '3. Retention & rights',
      body: 'Final data controller details, retention periods, and deletion contact information will be confirmed after legal review prior to launch.',
    },
  ] satisfies LegalSection[],
};

export const TERMS_PAGE_DATA = {
  title: 'Terms of Enquiry',
  eyebrow: 'Policy Draft',
  intro:
    'Shilpakar operates as an enquiry and bespoke commission showroom rather than an online checkout store.',
  sections: [
    {
      heading: '1. Non-binding showroom estimates',
      body: 'All prices displayed on piece pages are starting estimates in USD. Submitting an enquiry does not create a binding order and no payment is collected online.',
    },
    {
      heading: '2. Written quotes & lead times',
      body: 'Final pricing, timber crating specifications, workshop lead times, and handmade variation notes are confirmed in a written quote before production begins.',
    },
    {
      heading: '3. Cultural & export compliance',
      body: 'Export documentation and any required clearances for contemporary religious or cultural works are confirmed with the creating workshop and buyer prior to dispatch.',
    },
  ] satisfies LegalSection[],
};

export const SHIPPING_PAGE_DATA = {
  title: 'Shipping, Crating & Returns',
  eyebrow: 'Logistics Draft',
  intro:
    'Every sculpture and architectural piece is packed individually for international transit.',
  sections: [
    {
      heading: '1. Crating & freight quotes',
      body: 'Shipping, import taxes and duties are quoted separately once delivery country, piece dimensions, and timber crating weight are confirmed.',
    },
    {
      heading: '2. Inspection before dispatch',
      body: 'Pieces are inspected in Nepal prior to crating, with studio photographs shared with the buyer before international handover.',
    },
    {
      heading: '3. Made-to-order returns policy',
      body: 'Because pieces are made to order or commissioned to specific dimensions, return terms and transit-damage remedies will be finalized in the written quote following legal review.',
    },
  ] satisfies LegalSection[],
};

export const FAQ_PAGE_DATA = {
  title: 'Frequently Asked Questions',
  eyebrow: 'Showroom Guide Draft',
  intro:
    'Answers to common collector, interior architect, and trade questions during design preview.',
  items: [
    {
      id: 'faq-1',
      question: 'Can I buy a piece directly online?',
      answer:
        'No. Shilpakar is a curated showroom and enquiry site. Every piece is quoted in writing with lead time, crating, and destination freight before you decide to proceed.',
    },
    {
      id: 'faq-2',
      question: 'Are shipping, import taxes, and duties included in the listed price?',
      answer:
        'No. Listed prices are starting estimates for the piece itself. Shipping, import taxes and duties are quoted separately based on your delivery country.',
    },
    {
      id: 'faq-3',
      question: 'Can dimensions or finishes be customised?',
      answer:
        'Yes. You can request a custom variation from any piece page or submit drawings and approximate dimensions on the Commissions page.',
    },
    {
      id: 'faq-4',
      question: 'Why does the 3D view note say the handmade piece may vary slightly?',
      answer:
        'Made to order: natural materials vary slightly. Hand-chiselled stone, seasoned timber grain, and hand-chased patina carry natural variation between pieces.',
    },
  ] satisfies FaqItem[],
};

export const CONTACT_PAGE_DATA = {
  title: 'Contact & Trade Desk',
  eyebrow: 'Showroom Contact Draft',
  intro:
    'Reach our showroom team via the piece enquiry or bespoke commission forms. Direct studio addresses and response SLAs will be published once verified.',
  channels: [
    {
      label: 'Piece enquiries',
      value: 'Use the piece enquiry page for quotes on catalogue items.',
      href: '/enquire',
      cta: 'Enquire about a piece',
    },
    {
      label: 'Bespoke commissions',
      value: 'Share architectural drawings, dimensions, and material briefs.',
      href: '/commissions',
      cta: 'Request a commission',
    },
    {
      label: 'Response window',
      value: '[Response time to be confirmed]',
      href: '/faq',
      cta: 'Read showroom FAQ',
    },
  ],
};
