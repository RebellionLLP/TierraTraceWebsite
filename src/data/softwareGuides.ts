import type { Source } from './industryPages';

/**
 * Buyer questions for the two software pages (/platform/passport and /platform/trace). Every date links to an
 * official EU page read on `GUIDE_CHECKED`. Check those pages again before changing one. Product statements describe
 * what TierraTrace does in testing today: no customers, results or prices are claimed.
 */
export const GUIDE_CHECKED = '2027-01-01';

export type SoftwareGuide = {
  table: { eyebrow: string; title: string; accent: string; lead: string; head: [string, string, string]; rows: [string, string, string][]; note?: string; sources?: Source[] };
  faq: { title: string; accent: string; items: { q: string; a: string }[] };
};

const EC = 'https://single-market-economy.ec.europa.eu/single-market/digital-product-passport';

export const PASSPORT_GUIDE: SoftwareGuide = {
  table: {
    eyebrow: 'For exporters in India',
    title: 'Which products need a passport,',
    accent: 'and from when.',
    lead: 'The rules are EU law. They reach a factory in India when its product is sold in the EU.',
    head: ['Product', 'Where the rule stands', 'What to prepare now'],
    rows: [
      ['Batteries for electric vehicles, e-bikes and e-scooters, and industrial batteries above 2 kWh', 'Mandatory from 18 February 2027', 'Test reports, material declarations and a unique identifier for each battery'],
      ['Clothing and textiles', 'Rules planned for the last quarter of 2027, then at least 18 months to prepare', 'Yarn, fabric and garment lots that link to each other'],
      ['Iron and steel', 'Planned for the last quarter of 2026. The Commission’s page still lists it as planned', 'Heat numbers, mill certificates and origin records'],
      ['Aluminium and tyres', 'Rules planned for the second half of 2027', 'Batch records and material sources'],
      ['Furniture', 'Rules planned for 2028', 'Material and supplier lists for each model'],
    ],
    note: 'Planned dates are the Commission’s own estimates, and it says they may change. This is general information, not legal advice.',
    sources: [
      { label: 'European Commission: passport timeline', url: `${EC}_en` },
      { label: 'European Commission: battery passport', url: `${EC}/batteries_en` },
      { label: 'European Commission: textile apparel', url: `${EC}/textile-apparel_en` },
      { label: 'European Commission: iron and steel', url: `${EC}/iron-steel_en` },
    ],
  },
  faq: {
    title: 'What buyers of passport software',
    accent: 'ask first.',
    items: [
      {
        q: 'What is Digital Product Passport software?',
        a: 'It collects the facts about a product, such as its materials, origin, batch and certificates, and publishes them on a page that opens from a code on the product. Good software also records where each fact came from.',
      },
      {
        q: 'How do I choose passport software in India?',
        a: 'Give each supplier one real product and ask for a passport you can open on your phone. Then ask how your suppliers enter data, how a mistake is corrected after publishing, where the data is stored, and how you take your records out if you leave.',
      },
      {
        q: 'Is TierraTrace ready to use?',
        a: 'TierraTrace is built and in testing. Rebellion LLP makes it in Tamil Nadu, India. You can ask for a pilot with one of your own products.',
      },
      {
        q: 'Does TierraTrace register passports with the EU?',
        a: 'Registration is separate work, and the company that places the product on the EU market is responsible for it. Tell us at the start of a pilot if you need it, so we can plan the identifiers and data with your buyer.',
      },
      {
        q: 'What do I need to start?',
        a: 'One product, one batch number, the supplier lots that went into it, and the certificates or test reports for it. A spreadsheet is enough for the first passport.',
      },
      {
        q: 'Can you build a passport into our own software?',
        a: 'Yes. Rebellion LLP, the company behind TierraTrace, takes on custom passport projects. Use the contact form and tell us which system you run.',
      },
    ],
  },
};

export const TRACE_GUIDE: SoftwareGuide = {
  table: {
    eyebrow: 'Choosing software',
    title: 'What to check',
    accent: 'before you buy.',
    lead: 'Take one real order to every supplier you compare, and ask them to do these with it.',
    head: ['Ask the software to', 'Why it matters', 'How TierraTrace does it'],
    rows: [
      ['Trace a finished product back to its supplier lots', 'A buyer’s first question is where the material came from', 'Search from a product or a batch and see the lots behind it'],
      ['Trace a supplier lot forward to every shipment', 'A recall depends on it, so test both directions', 'Search from a supplier lot and see the shipments it reached'],
      ['Handle a batch that splits, merges or goes out for job work', 'If the lot number stops here, so does the trail', 'Record which lots went into each batch, including mixed ones'],
      ['Keep the certificate with the lot it covers', 'A certificate in someone’s email cannot answer an audit', 'Attach documents to the supplier, lot or batch'],
      ['Recall one lot', 'You need the affected goods and nothing else', 'Open the reported lot and see the batches, shipments and customers it reached'],
    ],
  },
  faq: {
    title: 'Traceability software in India:',
    accent: 'common questions.',
    items: [
      {
        q: 'What is supply chain traceability software?',
        a: 'It links the lots you buy, the batches you make and the orders you ship. You can then start from any one of them and find the others.',
      },
      {
        q: 'Is it the same as an ERP?',
        a: 'No. An ERP records orders, stock and accounts. Some also track batches, so check yours first. Traceability software earns its place when lots pass through several companies, or when a buyer needs to see the evidence.',
      },
      {
        q: 'Is it the same as barcode or RFID tracking?',
        a: 'No. Barcodes and RFID tags identify an item. Traceability software stores what happened to it. Many factories start with printed lot numbers and add scanning later.',
      },
      {
        q: 'Can a small factory use it?',
        a: 'Yes, if every batch has one number that all departments use. Get that right in a spreadsheet first. It costs little, and every system you try later will need it.',
      },
      {
        q: 'Who makes TierraTrace?',
        a: 'Rebellion LLP, a technology company in Tamil Nadu, India. TierraTrace is built and in testing, and you can ask for a pilot.',
      },
    ],
  },
};
