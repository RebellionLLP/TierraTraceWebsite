import type { Article } from './types';

/**
 * Published articles. Factual statements carry `cite` ids from sources.ts and were checked against the
 * original documents on `lastVerified`. Analysis and recommendations are written as such, and the
 * TierraTrace view is kept in `perspective`, separate from the reporting. Nothing here is legal advice.
 */
const AUTHOR = 'TierraTrace Editorial Team';
const V = '2026-10-21';
const UPDATED = '2026-12-27';

export const ARTICLES: Article[] = [
  /* ---------------------------------------------------------------- Digital Product Passports */
  {
    slug: 'eu-digital-product-passport-policy-2026',
    category: 'digital-product-passports',
    status: 'published',
    title: 'Digital Product Passports: where EU policy stands in 2026',
    seoTitle: 'EU Digital Product Passport Rules in 2026 | TierraTrace',
    excerpt:
      'The ESPR is in force and defines what a passport must be, but product-specific obligations arrive only through delegated acts. Batteries get the first fixed passport date, in February 2027.',
    summary: [
      'The Ecodesign for Sustainable Products Regulation (ESPR) has been in force since 18 July 2024. It is a framework: a passport becomes mandatory for a product group only when a delegated act for that group requires one.',
      'The regulation already fixes what any passport must do — a data carrier linked to a persistent unique product identifier, open and interoperable standards, and access rights by audience.',
      'The Batteries Regulation sets the first firm date: from 18 February 2027, LMT, industrial (over 2 kWh) and electric-vehicle batteries need a battery passport.',
      'The EU passport registry opened on 20 July 2026. The Commission’s indicative timeline puts the acts for textiles, tyres and aluminium in the second half of 2027.',
    ],
    author: AUTHOR,
    publishedAt: V,
    updatedAt: UPDATED,
    lastVerified: UPDATED,
    tags: ['ESPR', 'Digital Product Passport', 'Batteries Regulation', 'EU policy'],
    body: [
      { t: 'h2', text: 'What is in force today' },
      {
        t: 'p',
        text: 'Regulation (EU) 2024/1781, the ESPR, was adopted on 13 June 2024, published in the Official Journal on 28 June 2024 and entered into force twenty days later, on 18 July 2024. It replaces the Ecodesign Directive and widens ecodesign from energy-related products to almost any physical good placed on the EU market, including components and intermediate products. Food, feed, medicinal products and certain vehicles are excluded.',
        cite: ['espr'],
      },
      {
        t: 'p',
        text: 'The ESPR does not, on its own, require a passport for any product. Article 9 states that a product may only be placed on the market if a digital product passport is available “in accordance with the applicable delegated acts adopted pursuant to Article 4”. In practice, each product group gets its own delegated act, which sets the information to be carried, the data carrier and who may see what.',
        cite: ['espr'],
      },
      { t: 'h2', text: 'What every passport will have to do' },
      { t: 'p', text: 'Articles 10 and 11 set essential requirements that apply to every passport once a delegated act triggers it:', cite: ['espr'] },
      {
        t: 'list',
        items: [
          'It is connected through a data carrier to a persistent unique product identifier, and the carrier is physically present on the product, its packaging or accompanying documentation (Art. 10(1)(a)–(b)).',
          'The data carrier and identifier comply with the standards referred to in Annex III, or equivalent European or international standards, until harmonised standards are published (Art. 10(1)(c)).',
          'All data is based on open standards, developed with an interoperable format (Art. 10(1)(d)).',
          'The economic operator makes a back-up copy available through a digital product passport service provider (Art. 10(4)).',
          'Passports are fully interoperable with each other, and customers, repairers, recyclers, authorities and other actors get free and easy access according to the access rights set in the delegated act (Art. 11).',
        ],
        cite: ['espr'],
      },
      {
        t: 'p',
        text: 'The Commission opened the passport registry on 20 July 2026. It stores unique identifiers, registration data and, where relevant, the commodity code. It does not hold the passport itself, which stays with the company responsible or its service provider. Implementing Regulation (EU) 2026/1778 sets the rules for proving who you are and registering a passport.',
        cite: ['dpp-registry', 'registry-act', 'espr'],
      },
      { t: 'h2', text: 'Which products come first' },
      {
        t: 'p',
        text: 'On 16 April 2025 the Commission adopted the first ESPR and Energy Labelling Working Plan for 2025–2030. Its priority products are steel and aluminium, textiles (with a focus on apparel), furniture, tyres and mattresses, alongside horizontal measures on repairability — including a repairability score — and recyclability for electrical and electronic equipment. A mid-term review is planned for 2028.',
        cite: ['espr-plan'],
      },
      {
        t: 'p',
        text: 'The Commission now publishes the dates it is working towards for adopting each act:',
        cite: ['dpp-timeline'],
      },
      {
        t: 'list',
        items: [
          'Iron and steel: fourth quarter of 2026.',
          'Textiles, aluminium and tyres: third to fourth quarter of 2027.',
          'Furniture: 2028.',
          'Mattresses and ICT products: 2029.',
        ],
        cite: ['dpp-timeline'],
      },
      {
        t: 'note',
        title: 'Adoption is not the start date',
        text: 'These dates are indicative, and they are for adopting the rules. The Commission says companies then get a transition period of at least 18 months. A passport is required for a product group only from the date set in its adopted act.',
        cite: ['dpp-timeline'],
      },
      { t: 'h2', text: 'Batteries: the first fixed date' },
      {
        t: 'p',
        text: 'The Batteries Regulation, Regulation (EU) 2023/1542, sets its own passport. From 18 February 2027, each LMT battery, each industrial battery with a capacity above 2 kWh and each electric-vehicle battery placed on the market or put into service must have a “battery passport” (Art. 77). From the same date, all batteries must carry a QR code that gives access to the passport or, for other batteries, the required information (Art. 13(6)).',
        cite: ['battery'],
      },
      {
        t: 'p',
        text: 'Not every field is due on that date. The Commission says carbon footprint, recycled content and due diligence information will not be required in February 2027, because those duties have their own later dates.',
        cite: ['battery-faq'],
      },
      { t: 'h2', text: 'A related obligation already applying: unsold goods' },
      {
        t: 'p',
        text: 'Separately from the passport, Article 25 of the ESPR prohibits the destruction of unsold consumer products listed in Annex VII — apparel, clothing accessories and footwear — from 19 July 2026. The prohibition does not apply to micro and small enterprises and applies to medium-sized enterprises from 19 July 2030.',
        cite: ['espr'],
      },
      { t: 'h2', text: 'What this means for manufacturers and exporters' },
      {
        t: 'p',
        text: 'The information a passport will carry is set per product group, but the plumbing is common: a stable identifier per product, model or batch, a data carrier on the product, structured data in open formats, and controlled access. Those foundations can be built ahead of any delegated act without guessing its content.',
      },
      {
        t: 'checklist',
        title: 'Practical next steps',
        items: [
          'Map which of your product groups appear in the 2025–2030 working plan, and which fall under the Batteries Regulation.',
          'Decide the identification level you can sustain — model, batch or item — and where the identifier is assigned in production.',
          'Inventory where the likely passport data lives today (ERP, PLM, supplier declarations, test reports) and who owns each field.',
          'Choose open identification standards for products, operators and facilities rather than proprietary codes.',
          'Track the Commission’s ESPR pages for draft delegated acts on your product groups and respond to consultations.',
        ],
      },
    ],
    perspective:
      'Most of the work in a passport is not the QR code. It is knowing, for each product or batch, which records support each attribute and who can see them. TierraTrace Passport is built around that: structured product records linked to their sources, published through a data carrier. It can support the evidence and data work a delegated act will require; it does not by itself make a product compliant.',
    product: { label: 'TierraTrace Passport', to: '/platform/passport' },
    next: [
      { label: 'Textile passports: what exporters can prepare', to: '/industries/textiles' },
      { label: 'Battery passports: records to prepare', to: '/industries/batteries' },
    ],
  },
  {
    slug: 'eu-passport-registry-manufacturers-outside-eu',
    category: 'digital-product-passports',
    status: 'published',
    title: 'EU product passport registry: who registers when the factory is outside the EU',
    seoTitle: 'EU Passport Registry for Non-EU Manufacturers | TierraTrace',
    excerpt:
      'The EU product passport registry is open. See who registers a passport, when a manufacturer outside the EU can, and what to agree with your importer.',
    summary: [
      'The company that places the product on the EU market registers the passport. If you sell to an EU importer, that is normally the importer.',
      'A manufacturer in India or any other non-EU country can register when it is the responsible company itself, after proving its identity in the registry.',
      'The registry holds identifiers and registration data. The passport and its product data stay with the responsible company or its service provider.',
      'Batteries come first, on 18 February 2027. Textiles and most other products are waiting for their own rules.',
    ],
    author: AUTHOR,
    publishedAt: UPDATED,
    lastVerified: UPDATED,
    tags: ['DPP registry', 'Digital Product Passport', 'Non-EU manufacturers', 'Importers', 'Batteries Regulation'],
    body: [
      { t: 'h2', text: 'Who registers the passport?' },
      {
        t: 'p',
        text: 'The registry opened on 20 July 2026. For products covered by the EU’s ecodesign rules, a passport must be registered by a verified economic operator that places the product on the EU market or puts it into service. Batteries follow the same idea under their own regulation. What matters is who places the product on the market, not where the factory is.',
        cite: ['registry-act', 'dpp-registry', 'battery-faq'],
      },
      { t: 'h2', text: 'Which of these is you?' },
      {
        t: 'list',
        items: [
          'You sell finished goods to an EU importer. The importer normally registers the passport. It will need your product data and identifiers to do so.',
          'You place the goods on the EU market yourself. You are the responsible company, and you can register from outside the EU once the registry has verified you.',
          'You make battery cells, modules or parts. Parts that will be built into a finished battery in the EU do not normally need their own passport. The company that completes the battery is responsible, and it will ask you for data.',
          'You sell a product with a battery already installed, such as an e-bike. The passport belongs to the battery, and the EU importer of the product is normally responsible for it.',
          'Your customer asks you to write the passport. For batteries, the responsible company can authorise you in writing to create or update it. That company still registers it and stays responsible for the data.',
        ],
        cite: ['registry-act', 'battery-faq'],
      },
      {
        t: 'note',
        title: 'Check who the importer is',
        text: 'The rules for your product may also require a responsible company inside the EU. If you cannot say in one sentence which company places your product on the EU market, settle that with your buyer or an adviser first.',
      },
      { t: 'h2', text: 'How does a company outside the EU get verified?' },
      {
        t: 'p',
        text: 'A company outside the EU proves its identity with a qualified electronic seal from a qualified trust service provider under EU law, or with an electronic attestation of attributes issued under Union law. A sole trader uses a qualified electronic signature or the same kind of attestation.',
        cite: ['registry-act'],
      },
      {
        t: 'p',
        text: 'Verified status ends when the electronic identification expires, and after three years at the latest. After that, the company cannot register new passports or change registered data until it repeats the check. Ask a provider about cost and waiting time before you promise a date to a buyer.',
        cite: ['registry-act'],
      },
      { t: 'h2', text: 'What does the registry store?' },
      {
        t: 'p',
        text: 'It stores unique identifiers, registration data and high-level details for each product, not the full passport. The responsible company hosts the passport itself or uses a service provider. When you register, the registry checks the submitted data automatically and returns a unique registration identifier.',
        cite: ['dpp-registry', 'registry-act'],
      },
      {
        t: 'p',
        text: 'A passport can be required for a model, a batch or a single item. The rules for each product say which. If you already give every batch its own number, you are ready for two of the three.',
        cite: ['registry-act'],
      },
      { t: 'h2', text: 'When do you need to act?' },
      {
        t: 'list',
        items: [
          'Electric vehicle batteries, batteries for e-bikes and e-scooters, and industrial batteries above 2 kWh: the passport is mandatory from 18 February 2027.',
          'Textiles, tyres and aluminium: the Commission expects to adopt the rules in the second half of 2027, followed by at least 18 months to prepare. These dates are indicative.',
          'Other products: check whether an EU act for your product group asks for a passport. Without one, there is nothing to register.',
        ],
        cite: ['battery', 'dpp-timeline'],
      },
      { t: 'h2', text: 'What happens at EU customs?' },
      {
        t: 'p',
        text: 'Batteries differ from other products here. A battery passport must be registered, but its registration identifier is not entered in the electronic customs declaration. For products under the ecodesign rules, it is. The Commission expects the automatic link between the registry and customs around 2029.',
        cite: ['battery-faq', 'dpp-faq'],
      },
      {
        t: 'checklist',
        title: 'Agree these points with your EU buyer',
        items: [
          'Which company places the product on the EU market, by its legal name.',
          'Who creates the passport, who hosts it and who corrects it later.',
          'Who assigns the unique identifiers, and whether they are for a model, a batch or an item.',
          'Which data you supply, in which format, and how long before shipment.',
          'Which data is confidential and must not appear on the public part of the passport.',
          'Whether you will both try the registry’s testing environment before the first real shipment.',
        ],
      },
    ],
    perspective:
      'For most factories the registry is the small part of the job. The larger part is having a correct record for each batch when the importer asks. TierraTrace Passport builds the passport from your own product, batch and document records. Uploading identifiers to the EU registry is separate work, so raise it with us at the start of a pilot.',
    product: { label: 'TierraTrace Passport', to: '/platform/passport' },
    next: [
      { label: 'Battery passports: records to prepare', to: '/industries/batteries' },
      { label: 'Textile passports: what exporters can prepare', to: '/industries/textiles' },
    ],
  },

  {
    slug: 'battery-passport-data-points-suppliers',
    category: 'digital-product-passports',
    status: 'published',
    title: 'EU battery passport data points: what suppliers will be asked for',
    seoTitle: 'Battery Passport Data Points for Suppliers | TierraTrace',
    excerpt:
      'The Commission’s December 2026 table lists 72 battery passport items. Which ones start on 18 February 2027, which wait, and what cell, pack and component suppliers should get ready.',
    summary: [
      'The Commission’s guidance, version 5 of 23 December 2026, lists 72 numbered items for electric vehicle, light transport and industrial batteries above 2 kWh.',
      'Carbon footprint, recycled content and responsible sourcing items stay empty on 18 February 2027.',
      'Detailed composition, spare parts and dismantling information are needed from the first day, but they are not public.',
      'Whoever places the finished battery on the EU market creates the passport. Much of the data comes from suppliers.',
    ],
    author: AUTHOR,
    publishedAt: '2026-12-28',
    lastVerified: '2026-12-28',
    tags: ['Batteries', 'Digital Product Passports', 'Suppliers', 'Data', 'Exporters'],
    body: [
      { t: 'h2', text: 'Who answers for the data' },
      {
        t: 'p',
        text: 'The company that places the finished battery on the EU market is responsible for the passport and for everything in it. It can authorise another company in writing to fill in or update the data, and it stays responsible. A supplier of cells, modules or parts does not register a passport for them.',
        cite: ['battery', 'battery-faq'],
      },
      {
        t: 'p',
        text: 'That customer still cannot fill in the table alone. The groups below are our reading of who usually holds each item. Agree the split with your own customer.',
      },
      { t: 'h2', text: 'What a cell maker should prepare' },
      {
        t: 'list',
        items: [
          'The chemistry, chosen from a fixed list or described as “other”.',
          'Hazardous substances other than mercury, cadmium and lead. The field can stay empty if there are none.',
          'Critical raw materials above 0.1% by weight.',
          'The share of renewable content.',
          'Detailed composition, including the cathode, anode and electrolyte materials. This part is restricted.',
          'Internal resistance of the cell.',
        ],
        cite: ['battery-points'],
      },
      {
        t: 'note',
        title: 'How detailed is “detailed composition”?',
        text: 'Two technical documents use different thresholds, 1% and 0.1%. The Commission calls both potentially reasonable, as long as the answer says more than a general chemistry name such as “LFP”. Ask your customer which one they use.',
        cite: ['battery-faq'],
      },
      { t: 'h2', text: 'What a pack maker or design team should prepare' },
      {
        t: 'list',
        items: [
          'Weight in kilograms, and capacity in ampere-hours.',
          'Minimum, nominal and maximum voltage.',
          'Original power capability and power limits.',
          'Expected lifetime in cycles, with the reference test used. For industrial batteries this applies only where lifetime can be given in cycles.',
          'The temperature range the battery can withstand when it is not in use.',
          'Energy efficiency at the start and at half of cycle life. This applies to only some industrial batteries.',
          'The fire extinguishing agent to use.',
          'Part numbers, and contact details for spare parts. Restricted.',
          'Dismantling information: exploded diagrams, the order of steps, fasteners, tools, warnings, and the number and layout of cells. Restricted.',
        ],
        cite: ['battery-points'],
      },
      { t: 'h2', text: 'Documents behind the passport' },
      {
        t: 'p',
        text: 'The EU declaration of conformity is public and is added as a web link. Results of the test reports that prove compliance are also required, but only notified bodies, national authorities and the Commission can see them.',
        cite: ['battery-points'],
      },
      { t: 'h2', text: 'What stays empty in February 2027' },
      {
        t: 'list',
        items: [
          'The carbon footprint declaration and label.',
          'Information on responsible sourcing.',
          'Recycled cobalt, lithium, nickel and lead.',
          'Instructions for use, which are on hold while the EU finishes a wider change to the law.',
        ],
        cite: ['battery-points'],
      },
      {
        t: 'p',
        text: 'These items have their own start dates. If a customer asks for them now, ask whether it is for the passport or for their own reporting.',
        cite: ['battery-faq'],
      },
      { t: 'h2', text: 'Data that comes from using the battery' },
      {
        t: 'p',
        text: 'Charging cycles, accidents, operating temperature and state of charge are recorded once the battery is in use, so these fields can be empty on a new battery. Its status, such as “original” or “repurposed”, must be there from the start. So must the performance and durability values.',
        cite: ['battery-points', 'battery-faq'],
      },
      { t: 'h2', text: 'Who can see restricted data' },
      {
        t: 'p',
        text: 'Composition and dismantling data can be seen by authorities, notified bodies and people with a “legitimate interest”. The Commission’s December guidance says a further EU act will explain who that covers. Until it is adopted, do not promise a customer exactly who will be able to read your composition data.',
        cite: ['battery-points'],
      },
      {
        t: 'note',
        title: 'Check the version before you rely on it',
        text: 'The guidance helps with preparation. It says it is not the Commission’s official position, and the regulation comes first. It has already reached version 5, so open the current one before you agree a data format.',
        cite: ['battery-points', 'battery'],
      },
      {
        t: 'checklist',
        title: 'Before you answer a customer’s data request',
        items: [
          'Ask which battery category and which version of the table they are using.',
          'Mark each item as yours, theirs or a test laboratory’s.',
          'Check that every test report names the exact model and test method.',
          'Agree units, thresholds and file formats in writing.',
          'Mark which answers are restricted, and who at the customer may see them.',
          'Link each answer to the cell or component lots it describes.',
          'Agree who tells whom when a material, supplier or part number changes.',
        ],
      },
    ],
    perspective:
      'Most of these answers describe a battery model, but a supplier change affects particular lots. If you cannot say which batteries contain the new cells, you cannot say which passports to correct. TierraTrace links component lots, test reports and production batches to the finished product. Uploading to the EU registry and collecting live data from a battery in use are separate work.',
    product: { label: 'TierraTrace Passport', to: '/platform/passport' },
    next: [
      { label: 'Battery passports: which batteries need one', to: '/industries/batteries' },
      { label: 'Who registers a passport when the factory is outside the EU', to: '/insights/digital-product-passports/eu-passport-registry-manufacturers-outside-eu' },
    ],
  },

  /* ---------------------------------------------------------------- Supply Chain Traceability */
  {
    slug: 'eudr-plot-location-file-geojson',
    category: 'supply-chain-traceability',
    status: 'published',
    title: 'EUDR plot location files: a GeoJSON guide for Indian coffee exporters',
    seoTitle: 'EUDR GeoJSON File Guide for Coffee | TierraTrace',
    excerpt:
      'EU buyers need the location of every coffee plot, in a file their system can read. What the Commission’s format asks for, the mistakes that cause errors, and how to check yours before you send it.',
    summary: [
      'The EU Information System reads plot locations from a GeoJSON file in the WGS 84 coordinate system, which is what phone GPS uses.',
      'Longitude comes first, then latitude. Many people write them the other way round.',
      'A plot of four hectares or less can be one point. Four hectares is about 9.88 acres. A larger plot needs a boundary.',
      'Open shapes, crossing lines, holes and passwords all cause errors. The files for one statement must fit within 25 MB in total.',
    ],
    author: AUTHOR,
    publishedAt: '2026-12-28',
    lastVerified: '2026-12-28',
    tags: ['EUDR', 'Coffee', 'GeoJSON', 'Geolocation', 'Exporters'],
    body: [
      { t: 'h2', text: 'Who needs this file' },
      {
        t: 'p',
        text: 'The EU company that first places the coffee on the EU market usually files the due diligence statement. It must collect the location of every plot where the coffee grew. The exporter in India is often the only one who can get that from growers, so the buyer will ask you for it.',
        cite: ['eudr', 'eudr-guide'],
      },
      {
        t: 'p',
        text: 'India is listed as low risk. That can remove the risk assessment step for the buyer. It does not remove the duty to collect plot locations.',
        cite: ['eudr-risk', 'eudr'],
      },
      { t: 'h2', text: 'A point or a boundary' },
      {
        t: 'p',
        text: 'The regulation asks for latitude and longitude with at least six decimal digits. One point is enough for a plot of up to four hectares. For coffee, a plot larger than four hectares needs a polygon, which is a line of points around its edge.',
        cite: ['eudr'],
      },
      {
        t: 'p',
        text: 'Growers in India often give their land in acres. Four hectares is about 9.88 acres, so a 10-acre plot needs a boundary. Measure the plot, because one estate can contain several plots and each one needs its own location.',
      },
      { t: 'h2', text: 'What goes in the file' },
      {
        t: 'p',
        text: 'GeoJSON is a text format for map shapes. Each plot is one entry, with its shape and a few labels. The Commission’s system reads these four labels and ignores any others. Spell them exactly as shown, capital letters included.',
        cite: ['eudr-geojson'],
      },
      {
        t: 'list',
        items: [
          'ProductionPlace: a name for the plot. It is optional, and the Commission recommends it.',
          'ProducerCountry: the two-letter country code. For India it is IN. A file that lists several producers must have it on every plot.',
          'ProducerName: the grower’s name. It is optional. Agree with your buyer and the grower before you share it.',
          'Area: the size in hectares, for plots given as a point. If you leave it out, the system records four hectares.',
        ],
        cite: ['eudr-geojson'],
      },
      { t: 'h2', text: 'The mistake that moves a farm to the Arctic' },
      {
        t: 'p',
        text: 'GeoJSON puts longitude first. Map apps usually show latitude first. A plot in Kodagu sits near latitude 12.4 and longitude 75.7, so the file must say 75.7 and then 12.4. Swap them and the plot lands in the sea near Svalbard, far north of Norway.',
        cite: ['eudr-geojson'],
      },
      {
        t: 'p',
        text: 'The system may not call this an error, because both numbers are valid coordinates. Open the file on a map and look at where the plots are. In India, the first number is always the larger one.',
      },
      { t: 'h2', text: 'Errors the Commission lists' },
      {
        t: 'list',
        items: [
          'The boundary is open. The last point must repeat the first one.',
          'The lines cross, as in a figure of eight. This happens when someone walks back over their own path.',
          'The plot has a hole, such as a pond or a house cut out of the middle. Draw it as two shapes that meet.',
          'The shape is a line. A walked track saved as a line is not a plot.',
          'Two points become the same once the system cuts them to six decimals.',
          'The area is written in quotation marks. The system then reads it as zero.',
          'The file is a PDF or a text file, or it has a password.',
        ],
        cite: ['eudr-geojson'],
      },
      {
        t: 'note',
        title: 'If the file is too large',
        text: 'The limit is 25 MB for one statement, counting every plot file in it. The Commission suggests using two points for a straight edge instead of one every few metres, and single points for plots under four hectares.',
        cite: ['eudr-geojson'],
      },
      {
        t: 'checklist',
        title: 'Check the file before you send it',
        items: [
          'Open it on a map. Every plot sits on the right farm.',
          'Count the plots. The number matches the growers in this export lot.',
          'Every plot above 9.88 acres has a boundary.',
          'Coordinates have six decimals, with longitude first.',
          'ProducerCountry is IN on every plot.',
          'Areas are in hectares and have no quotation marks.',
          'Each plot name matches the name in your purchase record.',
          'Your buyer has opened a test file with two or three plots.',
        ],
      },
    ],
    perspective:
      'A correct file is half the answer. Your buyer also has to know that the coffee in this container came from the plots in this file. Curing and blending can break that link, so record which grower lots went into each export lot while the work is happening. TierraTrace keeps those lots, growers and documents connected. It is in testing, and the first trace test on one past order is free.',
    product: { label: 'TierraTrace Atlas', to: '/platform/atlas' },
    next: [
      { label: 'Coffee: what EU buyers ask Indian exporters for', to: '/industries/coffee' },
      { label: 'Batch and lot traceability software', to: '/platform/trace' },
    ],
  },

  {
    slug: 'designing-lot-level-traceability',
    category: 'supply-chain-traceability',
    status: 'published',
    title: 'Designing lot-level traceability across multi-tier supply chains',
    seoTitle: 'How to Design Lot-Level Traceability | TierraTrace',
    excerpt:
      'Legal minimums often require knowing one step back and one step forward. Answering a recall or a due diligence question needs more: identified lots, recorded transformations and an explicit chain-of-custody model.',
    summary: [
      'Some laws set a “one step back, one step forward” minimum — EU food law is the clearest example. Multi-tier questions need lot genealogy built on top of it.',
      'Open standards already cover the building blocks: GS1 identifiers for products, locations and logistic units, and EPCIS 2.0 for capturing what happened, where, when and why.',
      'How material characteristics move through mixing and processing depends on the chain-of-custody model. ISO 22095 defines the terminology; new 2026 parts set requirements for mass balance and book and claim.',
      'Quantities, transformations and gaps are where traceability systems most often fail under scrutiny.',
    ],
    author: AUTHOR,
    publishedAt: V,
    lastVerified: V,
    tags: ['Traceability', 'Chain of custody', 'GS1', 'EPCIS', 'Lot genealogy'],
    body: [
      { t: 'h2', text: 'The legal minimum: one step each way' },
      {
        t: 'p',
        text: 'EU food law shows the baseline many regimes start from. Article 18 of Regulation (EC) No 178/2002 requires traceability “at all stages of production, processing and distribution”, and requires food and feed businesses to identify who supplied them and to which businesses they supplied, and to make that information available to authorities on demand.',
        cite: ['gfl'],
      },
      {
        t: 'p',
        text: 'Each business holding its own links is enough to reconstruct a chain eventually. It is not enough to answer quickly which finished products contain a flagged input — that requires the internal transformations, not just the trading links.',
      },
      { t: 'h2', text: 'Where newer rules push further' },
      {
        t: 'p',
        text: 'The EU Deforestation Regulation moves the question upstream. In its text as adopted in 2023, Article 9(1) requires operators to collect information for each relevant product, accompanied by evidence — including quantity, country of production and the geolocation of all plots of land where the commodities were produced — and to keep it for five years. Its core obligations now apply from 30 December 2026, following Regulation (EU) 2025/2650.',
        cite: ['eudr', 'eudr-2025'],
      },
      {
        t: 'p',
        text: 'The Forced Labour Regulation applies from 14 December 2027 to all products, including components, regardless of sector or origin. Investigations are expected to focus on the parts of supply chains closest to where risk is likely to occur, which again puts weight on knowing which upstream sources fed which products.',
        cite: ['forced-labour'],
      },
      { t: 'h2', text: 'Building blocks that already exist' },
      {
        t: 'p',
        text: 'GS1 identifiers give each thing a stable key: GTINs for products, GLNs for locations and parties, SSCCs for logistic units, with batch and serial numbers alongside. GS1 Digital Link encodes those identifiers in a web URI, so one 2D barcode can both scan at a till and resolve to online information such as traceability data.',
        cite: ['digital-link'],
      },
      {
        t: 'p',
        text: 'GS1’s EPCIS standard captures the “what, when, where, why and how” of products as events. Version 2.0 adds sensor data, certification details, JSON/JSON-LD syntax, a REST API for capturing and querying events, and GS1 Digital Link URIs within event data.',
        cite: ['epcis'],
      },
      { t: 'h2', text: 'Choosing a chain-of-custody model' },
      {
        t: 'p',
        text: 'Whether a claim such as “organic” or “recycled” survives processing depends on the chain-of-custody model in use. ISO 22095:2020 provides harmonised terminology, general requirements for different models and guidance on when each might be appropriate. ISO is explicit that the standard is not intended to be used on its own to make or verify claims.',
        cite: ['iso-22095'],
      },
      {
        t: 'p',
        text: 'In March 2026 ISO published two further parts. ISO 22095-2 covers mass balance, where material with and without a characteristic can be mixed and what matters is accurate accounting of quantities in and out. ISO 22095-3 covers book and claim, where the characteristic is transferred through administrative instruments rather than physical flows.',
        cite: ['iso-22095-news'],
      },
      { t: 'h2', text: 'Where traceability breaks under scrutiny' },
      {
        t: 'list',
        items: [
          'Transformations are not recorded: an input lot is consumed but the output lots it fed are not linked, so the genealogy stops at the factory door.',
          'Splits and merges lose quantities: sublots and merged lots exist, but how much of each input went where does not.',
          'Gaps are hidden: a stage with no data looks the same as a stage with good data.',
          'Identifiers change hands: each party re-keys a lot under its own code without keeping the mapping.',
        ],
      },
      {
        t: 'checklist',
        title: 'Practical next steps',
        items: [
          'Decide the traceable unit at each stage (batch, lot, logistic unit, item) and where it is created.',
          'Record transformations as events with input and output lots and quantities, not only shipments.',
          'State the chain-of-custody model behind each claim, and check it against ISO 22095 terminology.',
          'Adopt GS1 identifiers and EPCIS events where partners can support them, and keep mappings where they cannot.',
          'Show missing records as gaps rather than omitting them.',
        ],
      },
    ],
    perspective:
      'TierraTrace Trace is designed around the failure points above: lots, transformations and quantities recorded as linked events, with gaps shown rather than hidden, so a flagged input can be followed to the batches and shipments it reached. How complete that picture is depends on the records partners provide.',
    product: { label: 'TierraTrace Trace', to: '/platform/trace' },
    next: [
      { label: 'Coffee: keep lots traceable for EU buyers', to: '/industries/coffee' },
      { label: 'Textiles: link yarn, fabric and orders', to: '/industries/textiles' },
    ],
  },

  /* ---------------------------------------------------------------- Sustainability Intelligence */
  {
    slug: 'evidence-trails-for-sustainability-data',
    category: 'sustainability-intelligence',
    status: 'published',
    title: 'Building reliable evidence trails for sustainability data',
    seoTitle: 'Evidence Trails for Sustainability Data | TierraTrace',
    excerpt:
      'EU reporting scope has narrowed and the ESRS have been simplified, but assurance has not gone away. Reported figures still need to trace back to records someone can check.',
    summary: [
      'Omnibus I (Directive (EU) 2026/470) limits CSRD reporting to undertakings with more than EUR 450 million net turnover and more than 1,000 employees.',
      'The simplified ESRS (Delegated Regulation (EU) 2026/1563) were published on 21 September 2026, entered into force on 10 November 2026 and apply to financial years from 1 January 2027. Double materiality is retained.',
      'Limited assurance remains; the deadline for the Commission to adopt EU limited-assurance standards moved to 1 July 2027.',
      'Fewer datapoints raise the value of each one: every reported figure should resolve to a source record, a method and an owner.',
    ],
    author: AUTHOR,
    publishedAt: V,
    updatedAt: UPDATED,
    lastVerified: UPDATED,
    tags: ['CSRD', 'ESRS', 'Assurance', 'Data governance', 'ISSB'],
    body: [
      { t: 'h2', text: 'What changed in 2025 and 2026' },
      {
        t: 'p',
        text: 'Three legal acts reshaped EU sustainability reporting. Directive (EU) 2025/794, published on 16 April 2025, moved the second and third CSRD reporting waves to financial years starting on or after 1 January 2027 and 1 January 2028.',
        cite: ['stop-clock'],
      },
      {
        t: 'p',
        text: 'Directive (EU) 2026/470 — Omnibus I — was adopted on 24 February 2026, published on 26 February 2026 and entered into force twenty days later. It limits individual-level reporting to undertakings with net turnover above EUR 450 million and more than 1,000 employees on average. Member States must transpose the reporting amendments by 19 March 2027.',
        cite: ['omnibus'],
      },
      {
        t: 'p',
        text: 'Delegated Regulation (EU) 2026/1563, adopted on 3 July 2026 and published on 21 September 2026, revises the first set of ESRS. It entered into force on 10 November 2026 and applies to financial years beginning on or after 1 January 2027; for financial year 2026, undertakings must state which version of the standards they apply. Double materiality remains part of the standards.',
        cite: ['esrs-2026', 'efrag-esrs'],
      },
      {
        t: 'note',
        title: 'Status as of our last check',
        text: 'On 27 December 2026 the simplified ESRS were in force. They apply to financial years beginning on or after 1 January 2027. The first set of ESRS came with Delegated Regulation (EU) 2023/2772, which this act amends.',
        cite: ['esrs-2026', 'esrs-1'],
      },
      { t: 'h2', text: 'Assurance has been delayed, not removed' },
      {
        t: 'p',
        text: 'Statutory auditors carry out limited assurance of sustainability reporting under the Audit Directive. Omnibus I postponed the deadline for the Commission to adopt EU limited-assurance standards from 1 October 2026 to 1 July 2027, to allow time to develop them. The Commission opened a targeted consultation on the standard on 12 November 2026. It closes on 18 January 2027.',
        cite: ['omnibus', 'csrd-page'],
      },
      {
        t: 'p',
        text: 'Outside the EU, the ISSB issued IFRS S1 and IFRS S2 in June 2023. Jurisdictions decide whether and how to adopt them, so the same company may face more than one framework — another reason to keep figures traceable to a single underlying record.',
        cite: ['issb'],
      },
      { t: 'h2', text: 'What an evidence trail needs' },
      {
        t: 'p',
        text: 'An assurance provider testing a reported figure needs to move from the number back to its basis and forward again. In our experience that requires five things to be recorded together:',
      },
      {
        t: 'list',
        items: [
          'The source record — meter reading, invoice, supplier declaration or test report — rather than a re-typed value.',
          'The method — emission factor, allocation rule or estimate approach — and its version.',
          'The transformation — how source records were aggregated, converted or adjusted, and by whom.',
          'The status — measured, calculated, estimated or supplier-reported — visible at the datapoint.',
          'The history — what changed after first entry, when and why.',
        ],
      },
      {
        t: 'checklist',
        title: 'Practical next steps',
        items: [
          'Confirm whether you remain in scope after Omnibus I, and when your first in-scope financial year starts under national transposition.',
          'Decide which ESRS version you will apply for FY2026, and plan for the revised standards from FY2027.',
          'For each material datapoint, record its source, method, owner and estimate status.',
          'Keep supplier-provided figures linked to the supplier’s document, not only the value.',
          'Run a dry-run evidence walk-through with your assurance provider before the first assured report.',
        ],
      },
    ],
    perspective:
      'TierraTrace Studio is built for the reporting workflow: assembling disclosures against reporting frameworks and keeping each figure linked to the records behind it. What it can show is only as good as the records connected to it, and it does not replace the judgement of preparers or assurance providers.',
    product: { label: 'TierraTrace Studio', to: '/platform/studio' },
    next: [
      { label: 'Product carbon footprint software', to: '/platform/carbon' },
      { label: 'Sustainability data in TierraTrace', to: '/docs/sustainability-data' },
    ],
  },

  /* ---------------------------------------------------------------- Regulatory Intelligence */
  {
    slug: 'compliance-readiness-in-force-and-upcoming',
    category: 'compliance-readiness',
    status: 'published',
    title: 'Compliance readiness: what is in force, what applies later, and what has moved',
    seoTitle: 'EU Supply Chain Rules: Dates and Changes | TierraTrace',
    excerpt:
      'Between April 2025 and September 2026, four EU acts changed the dates or scope of product and supply-chain rules. A dated view of where each stands, and how to prepare without over-reading proposals.',
    summary: [
      'Three start dates are fixed: EUDR core obligations on 30 December 2026, the battery passport on 18 February 2027 and the Forced Labour Regulation on 14 December 2027.',
      'Dates have moved: the EUDR twice, CSRD waves through “stop-the-clock”, and CSDDD application to 26 July 2029 through Omnibus I.',
      'Scope has narrowed for CSRD and CSDDD; it has not narrowed for the EUDR or the Forced Labour Regulation, which turn on products rather than company size thresholds.',
      'Readiness work that holds across these changes is product and supply-chain evidence: identifiers, origin, transformations and supporting documents.',
    ],
    author: AUTHOR,
    publishedAt: V,
    updatedAt: UPDATED,
    lastVerified: UPDATED,
    tags: ['EUDR', 'CSDDD', 'CSRD', 'Forced Labour Regulation', 'Batteries Regulation'],
    body: [
      { t: 'h2', text: 'Read the status before the summary' },
      {
        t: 'p',
        text: 'Commentary often blurs four different states: an act that is in force and applying; one that is in force but whose obligations apply later; one that has been adopted but has not yet entered into force; and proposals or guidance that are not law. The tracker on this page labels each act separately and links to its Official Journal text.',
      },
      { t: 'h2', text: 'Product rules with fixed dates' },
      {
        t: 'p',
        text: 'EUDR. Regulation (EU) 2025/2650, published on 23 December 2025, moved the core obligations of the EU Deforestation Regulation to 30 December 2026, and to 30 June 2027 for micro and small operators established by 31 December 2024. Smaller companies already covered by the EU Timber Regulation do not get the later date. Products added in 2026, such as instant coffee, follow on 30 December 2027. On 15 December 2026 the Commission confirmed the start and said its Information System is running.',
        cite: ['eudr-2025', 'eudr-guide', 'eudr-2026', 'eudr-apply'],
      },
      {
        t: 'p',
        text: 'Batteries. The battery passport applies from 18 February 2027 to LMT batteries, industrial batteries above 2 kWh and electric-vehicle batteries, and all batteries must carry a QR code from the same date. Carbon footprint, recycled content and due diligence data have later dates of their own.',
        cite: ['battery', 'battery-faq'],
      },
      {
        t: 'p',
        text: 'Forced labour. Regulation (EU) 2024/3015 entered into force in December 2024 and applies from 14 December 2027, prohibiting products made with forced labour from being placed or made available on the EU market or exported. The Commission published guidelines and opened a single portal for companies on 30 June 2026.',
        cite: ['forced-labour', 'forced-labour-portal'],
      },
      {
        t: 'p',
        text: 'Ecodesign. The ESPR’s ban on destroying unsold apparel, clothing accessories and footwear has applied to large enterprises since 19 July 2026. Passport requirements depend on product-specific delegated acts. The passport registry has been open since 20 July 2026.',
        cite: ['espr', 'dpp-registry'],
      },
      { t: 'h2', text: 'Corporate rules that have moved' },
      {
        t: 'p',
        text: 'CSDDD. Omnibus I raised the thresholds to more than 5,000 employees and more than EUR 1.5 billion net worldwide turnover, removed the climate transition plan obligation, and requires Member States to transpose by 26 July 2028 and apply the measures from 26 July 2029. The Commission is to adopt general due diligence guidelines by 26 July 2027.',
        cite: ['omnibus', 'csddd'],
      },
      {
        t: 'p',
        text: 'CSRD and ESRS. Reporting is limited to undertakings above EUR 450 million turnover and 1,000 employees, and simplified ESRS apply to financial years from 1 January 2027.',
        cite: ['omnibus', 'esrs-2026'],
      },
      {
        t: 'note',
        title: 'Scope is legal, not sectoral',
        text: 'None of these acts applies to “every company in an industry”. Each has its own scope: product categories (EUDR, Batteries), product groups under delegated acts (ESPR), all products regardless of origin (Forced Labour), or company size thresholds (CSRD, CSDDD). Check scope against the legal text for your products and entities.',
      },
      {
        t: 'checklist',
        title: 'A readiness assessment that survives date changes',
        items: [
          'List your products by EU regime: EUDR commodities, battery categories, ESPR priority groups, and all products for forced labour risk.',
          'For each, record whether the obligation is in force, applies later, or depends on a future delegated act — with the date and source.',
          'Assess evidence you can already produce: product identifiers, origin and geolocation, supplier records, transformations and documents.',
          'Close evidence gaps that matter under several regimes first, such as supplier origin data and lot-level transformation records.',
          'Re-check dates against the Official Journal before each planning cycle; record the date you checked.',
        ],
      },
    ],
    perspective:
      'Dates move; the underlying evidence does not. TierraTrace Trace and Passport may support evidence collection and traceability workflows relevant to these requirements — origin, lots, transformations and documents in one record. Whether a company complies depends on its own obligations and on the legal assessment of its advisers.',
    product: { label: 'TierraTrace Trace', to: '/platform/trace' },
    next: [
      { label: 'Coffee and the deforestation regulation', to: '/industries/coffee' },
      { label: 'Battery passports from 18 February 2027', to: '/industries/batteries' },
      { label: 'Textile passports: the rules as they stand', to: '/industries/textiles' },
    ],
  },
];
