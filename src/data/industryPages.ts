import { BadgeCheck, FileCheck2, GitBranch, QrCode, ScanSearch, Truck } from 'lucide-react';
import type { Feature } from '../components/product';
import { APPROACH, type Img } from './siteContent';

/**
 * Copy for /industries/<slug>. Every legal statement links to an official EU page or the Official Journal,
 * read on `updated`. Check those pages again before changing a date here. Product statements describe what
 * TierraTrace does in testing today: no customers, results or timelines are claimed.
 */
export type Source = { label: string; url: string };

export type IndustryPageContent = {
  slug: string;
  name: string;
  title: string;
  description: string;
  updated: string;
  h1: [string, string];
  lead: string;
  proof: string[];
  image: Img;
  records: { title: string; accent: string; lead: string; head: [string, string, string]; rows: [string, string, string][] };
  rules: { title: string; accent: string; points: { title: string; text: string; sources: Source[] }[] };
  features: Feature[];
  checklist: { title: string; accent: string; lead: string; items: string[] };
  faq: { q: string; a: string; source?: Source }[];
  related: { label: string; to: string }[];
};

const image = (id: string): Img => APPROACH.industries.find((i) => i.id === id)!.image;

const EC_TEXTILES = {
  label: 'European Commission: textile apparel passports',
  url: 'https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/textile-apparel_en',
};
const ESPR = { label: 'Regulation (EU) 2024/1781', url: 'https://eur-lex.europa.eu/eli/reg/2024/1781/oj' };
const EC_EUDR = {
  label: 'European Commission: deforestation regulation',
  url: 'https://environment.ec.europa.eu/topics/forests/deforestation/regulation-deforestation-free-products_en',
};
const EC_EUDR_GUIDE = {
  label: 'European Commission: how the regulation is applied',
  url: 'https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation_en',
};
const EUDR = { label: 'Regulation (EU) 2023/1115', url: 'https://eur-lex.europa.eu/eli/reg/2023/1115/oj' };
const EUDR_RISK = { label: 'Implementing Regulation (EU) 2025/1093', url: 'https://eur-lex.europa.eu/eli/reg_impl/2025/1093/oj' };

const EUDR_ACT = { label: 'Delegated Regulation (EU) 2026/2102', url: 'https://eur-lex.europa.eu/eli/reg_del/2026/2102/oj' };

const BATTERY = { label: 'Regulation (EU) 2023/1542', url: 'https://eur-lex.europa.eu/eli/reg/2023/1542/oj' };
const EC_BATTERY = {
  label: 'European Commission: battery passport',
  url: 'https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en',
};
const EC_BATTERY_FAQ = {
  label: 'European Commission: battery passport questions',
  url: 'https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en',
};

export const INDUSTRY_PAGES: IndustryPageContent[] = [
  {
    slug: 'textiles',
    name: 'Textiles & Apparel',
    title: 'Textile Traceability & Product Passports | TierraTrace',
    description:
      'Traceability and Digital Product Passports for textile and garment exporters: link yarn, fabric and garment lots, and see what EU rules ask for today.',
    updated: '2026-12-27',
    h1: ['Textile traceability,', 'from yarn lot to garment.'],
    lead: 'A garment passes through spinning, knitting or weaving, dyeing, cutting and stitching, often in different companies. TierraTrace links the lot numbers from each step, so you can show a buyer what went into an order.',
    proof: ['Lots linked in both directions', 'Certificates kept with the order', 'Passports opened by QR code'],
    image: image('textiles'),
    records: {
      title: 'What buyers ask.',
      accent: 'Where the answer sits.',
      lead: 'Most units hold these records already. The work is to connect them before a buyer asks.',
      head: ['The buyer asks', 'The record that answers', 'Where it often sits today'],
      rows: [
        ['Which cotton went into this style?', 'Yarn lot linked to the fabric batch', 'Yarn invoice and store register'],
        ['Who dyed this fabric?', 'Dyeing batch with the processor’s name', 'Job-work challan'],
        ['Which garments used this roll?', 'Cutting record that links rolls to the order', 'Cutting-room sheet'],
        ['Does this certificate cover my order?', 'Certificate matched to the lot and shipment', 'Merchandiser’s email'],
        ['What is the fibre composition?', 'Specification and test report for the same lot', 'Lab report'],
      ],
    },
    rules: {
      title: 'EU passport rules for textiles,',
      accent: 'as they stand.',
      points: [
        {
          title: 'No textile passport is required yet',
          text: 'The Ecodesign regulation (ESPR) is a framework. It asks for a passport only once a separate act for that product group says so.',
          sources: [ESPR],
        },
        {
          title: 'The textile act is planned for late 2027',
          text: 'The Commission lists the fourth quarter of 2027 for adopting it, and says the timeline may change.',
          sources: [EC_TEXTILES],
        },
        {
          title: 'The data list is not final',
          text: 'The Commission says it may cover sustainability, compliance and traceability information. The act will set the exact list.',
          sources: [EC_TEXTILES],
        },
        {
          title: 'The duty falls on whoever sells into the EU',
          text: 'That can be the manufacturer, the producer or the importer. If your buyer is the importer, expect them to ask you for the data.',
          sources: [EC_TEXTILES],
        },
      ],
    },
    features: [
      { icon: GitBranch, title: 'Yarn to garment links', body: 'Record which lots went into each batch, including batches that split, merge or go out for job work.' },
      { icon: ScanSearch, title: 'Search both ways', body: 'Start from a yarn lot and find the orders that used it, or start from an order and work back.' },
      { icon: FileCheck2, title: 'Certificates in place', body: 'Attach certificates and test reports to the supplier, lot or batch they cover.' },
      { icon: QrCode, title: 'Product passports', body: 'Publish a passport from those records. Each one is signed, and a buyer opens it from a QR code.' },
      { icon: BadgeCheck, title: 'Recall one lot', body: 'Mark a faulty batch, and TierraTrace marks the batches made from it.' },
      { icon: Truck, title: 'Shipment history', body: 'See which customers received goods from a batch.' },
    ],
    checklist: {
      title: 'Check one order',
      accent: 'before a buyer does.',
      lead: 'Take a shipment from last month and try to answer these from your records. Each “no” is a gap to close.',
      items: [
        'Can you name the yarn supplier and lot for every fabric in the order?',
        'Does each dyeing or printing batch carry the same lot number you use in-house?',
        'Can you list the rolls used for each style and colour?',
        'Do you know which subcontractor stitched each part of the order?',
        'Is every certificate still valid, and does it name this product or lot?',
        'Does the fibre composition on the label match the test report?',
        'Could someone else in the office answer these without calling you?',
      ],
    },
    faq: [
      {
        q: 'Do I need a Digital Product Passport to export garments to the EU today?',
        a: 'EU law does not require one for textiles yet. A buyer can still ask for traceability data in its own contract, so read your supplier terms.',
      },
      {
        q: 'What product passport software can an Indian textile exporter use?',
        a: 'You can choose a passport platform, a service from a testing company, or a larger product-data system. Ask each one to show a real lot traced from yarn to shipment, how your subcontractors enter data, and how you take your records out if you leave. TierraTrace is a passport and traceability platform built in Tamil Nadu. It is in testing, and you can ask for a pilot.',
      },
      {
        q: 'Should I wait for the final rules?',
        a: 'Wait before you fix a passport layout. Lot numbers, supplier names and certificates are useful whatever the final list says, so start with those.',
      },
      {
        q: 'My subcontractors use paper. Can they take part?',
        a: 'Yes. Start by having them write your lot number on every challan. Someone in your office can enter the record until they are ready to do it.',
      },
      {
        q: 'Will TierraTrace make my products compliant?',
        a: 'No software can promise that. TierraTrace helps you collect and show records. Confirm which rules apply to your product with the official text or a qualified adviser.',
      },
    ],
    related: [
      { label: 'Digital Product Passport software', to: '/platform/passport' },
      { label: 'EU passport policy in 2026', to: '/insights/digital-product-passports/eu-digital-product-passport-policy-2026' },
      { label: 'Who registers a passport when the factory is outside the EU', to: '/insights/digital-product-passports/eu-passport-registry-manufacturers-outside-eu' },
      { label: 'Batch and supply chain traceability software', to: '/platform/trace' },
      { label: 'How to design lot-level traceability', to: '/insights/supply-chain-traceability/designing-lot-level-traceability' },
    ],
  },
  {
    slug: 'coffee',
    name: 'Coffee',
    title: 'Coffee Traceability & EUDR Records | TierraTrace',
    description:
      'What EU buyers need from Indian coffee exporters under the deforestation regulation (EUDR): dates, plot locations, and how to keep lots traceable.',
    updated: '2026-12-27',
    h1: ['Coffee traceability', 'for exporters to the EU.'],
    lead: 'From 30 December 2026, large and medium-sized EU buyers must know which plots their coffee came from. Curing, grading and blending can break that link. TierraTrace keeps each export lot connected to the grower lots and documents behind it.',
    proof: ['Grower lots linked to export lots', 'Evidence kept with each lot', 'Blends recorded'],
    image: image('coffee'),
    records: {
      title: 'What your EU buyer collects.',
      accent: 'What you can prepare.',
      lead: 'Article 9 of the regulation lists the information the EU operator must collect. Much of it starts with the exporter.',
      head: ['Your buyer needs', 'What to prepare', 'Who usually has it'],
      rows: [
        ['Product description and quantity', 'Coffee type, grade and net weight in kilograms', 'Exporter'],
        ['Country of production', 'Origin for every lot in a blend', 'Exporter and curing works'],
        ['Location of every plot, with the date or period of production', 'Coordinates for each plot and the harvest period', 'Growers, estates and producer groups'],
        ['Supplier contact details', 'Name, postal address and email address', 'Exporter'],
        ['Evidence that the coffee is deforestation-free', 'Information showing the land was not deforested after 31 December 2020', 'Growers and mapping providers'],
        ['Evidence that it was produced legally', 'Documents showing the right to use the land and other relevant local records', 'Growers and estates'],
      ],
    },
    rules: {
      title: 'EUDR for coffee,',
      accent: 'as it stands.',
      points: [
        {
          title: 'It applies from 30 December 2026',
          text: 'That date covers large and medium-sized companies. Most micro and small companies follow on 30 June 2027.',
          sources: [EC_EUDR],
        },
        {
          title: 'The EU buyer usually carries the legal duty',
          text: 'The Commission says businesses outside the EU generally have no legal obligations under the regulation, but may be asked for information such as where products were grown.',
          sources: [EC_EUDR_GUIDE],
        },
        {
          title: 'India is listed as low risk',
          text: 'A buyer can then skip the formal risk assessment and mitigation steps, if the whole supply chain is low risk and there is a negligible risk of mixing. The buyer still collects the information above, including plot locations.',
          sources: [EUDR_RISK, { ...EUDR, label: 'Regulation (EU) 2023/1115, Articles 9 and 13' }],
        },
        {
          title: 'Instant coffee joins a year later',
          text: 'Extracts, essences and concentrates of coffee (code 2101 11 00) come under the regulation from 30 December 2027. Green and roasted coffee are covered already.',
          sources: [EUDR_ACT],
        },
        {
          title: 'Records are kept for five years',
          text: 'The operator must keep the information, with its evidence, for five years. Agree with your buyer who stores what, and keep your own copy.',
          sources: [{ ...EUDR, label: 'Regulation (EU) 2023/1115, Article 9' }],
        },
        {
          title: 'Large plots need a boundary',
          text: 'A plot needs at least one latitude and longitude point with six decimal digits. A plot larger than four hectares needs a polygon that follows its perimeter.',
          sources: [{ ...EUDR, label: 'Regulation (EU) 2023/1115, Article 2(28)' }],
        },
      ],
    },
    features: [
      { icon: GitBranch, title: 'Grower lot to export lot', body: 'Record which incoming lots went into each cured, graded or blended batch.' },
      { icon: ScanSearch, title: 'Answer by lot number', body: 'Start from an export lot and list the supplier lots behind it, without searching through registers.' },
      { icon: FileCheck2, title: 'Evidence with the lot', body: 'Keep certificates, agreements and test reports with the supplier or lot they belong to.' },
      { icon: Truck, title: 'Shipment records', body: 'See which buyer received coffee from each batch.' },
      { icon: BadgeCheck, title: 'Hold a doubtful lot', body: 'If one incoming lot has a problem, find every batch it reached.' },
      { icon: QrCode, title: 'A page for the buyer', body: 'Publish a signed product passport that a buyer can open from a QR code.' },
    ],
    checklist: {
      title: 'Check one export lot',
      accent: 'before you ship.',
      lead: 'Pick a lot that is ready to leave and work through this list with your curing works.',
      items: [
        'Can you list every grower or estate whose coffee is in the lot?',
        'Do you have coordinates for each of their plots, with six decimal digits?',
        'Do plots larger than four hectares have a boundary instead of one point?',
        'Is the harvest period recorded for each incoming lot?',
        'Was coffee without plot data kept apart from this lot?',
        'Do the weights in and out of curing add up?',
        'Have you asked your buyer which file format they want for plot data?',
      ],
    },
    faq: [
      {
        q: 'Do Indian exporters file the due diligence statement?',
        a: 'Usually the EU company that first places the coffee on the EU market does, in the EU’s Information System. If your company does that itself, take advice on whether you are an operator under the regulation.',
      },
      {
        q: 'India is low risk. Does the buyer still need plot locations?',
        a: 'Yes. The simplified process removes the risk assessment and mitigation steps. It does not remove the duty to collect information under Article 9.',
      },
      {
        q: 'Can growers use the Coffee Board’s app for plot data?',
        a: 'Press reports from December 2025 say the India Coffee App has an EUDR module where growers upload documents and coordinates. Ask your growers whether they are registered there, and check with the Coffee Board for the current process.',
        source: { label: 'Onmanorama, 4 December 2025', url: 'https://www.onmanorama.com/news/business/2025/12/04/europian-union-deforestation-law-puts-kerala-coffee-trade-alert-compliance-window-narrows.html' },
      },
      {
        q: 'What if one lot in a blend has no plot data?',
        a: 'The regulation asks for the location of every plot behind the product. Keep that lot apart until you have its data, and speak to your buyer before you blend it.',
      },
      {
        q: 'Will TierraTrace file the due diligence statement for me?',
        a: 'No. TierraTrace keeps lots, suppliers and documents connected, so your buyer has what it needs. The buyer files the statement. Showing that land was not deforested needs its own evidence, such as dated maps or satellite images of each plot.',
      },
    ],
    related: [
      { label: 'Batch and supply chain traceability software', to: '/platform/trace' },
      { label: 'How to prepare the plot location file (GeoJSON)', to: '/insights/supply-chain-traceability/eudr-plot-location-file-geojson' },
      { label: 'Plot mapping and boundaries with Atlas', to: '/platform/atlas' },
      { label: 'How to design lot-level traceability', to: '/insights/supply-chain-traceability/designing-lot-level-traceability' },
      { label: 'EU supply chain rules: dates and changes', to: '/insights/compliance-readiness/compliance-readiness-in-force-and-upcoming' },
      { label: 'Preparing supply chain data', to: '/help/preparing-supply-chain-data' },
    ],
  },
  {
    slug: 'batteries',
    name: 'Batteries',
    title: 'EU Battery Passport 2027: Records to Prepare | TierraTrace',
    description:
      'EU battery passports are mandatory from 18 February 2027. See which batteries need one, who must create it, and which records suppliers should prepare.',
    updated: '2026-12-28',
    h1: ['EU battery passports', 'start 18 February 2027.'],
    lead: 'The company that places the finished battery on the EU market must create the passport. It will need data from cell, module and component suppliers. TierraTrace links component lots, test reports and production batches to the battery they belong to.',
    proof: ['Component lots linked to batches', 'Test reports kept with the model', 'Passports opened by QR code'],
    image: image('battery'),
    records: {
      title: 'What the passport asks for.',
      accent: 'Where to look first.',
      lead: 'Annex XIII of the Batteries Regulation has the full list, and not every item applies to every battery. These groups usually need input from more than one company.',
      head: ['Passport information', 'Record to prepare', 'Who usually has it'],
      rows: [
        ['Chemistry and critical raw materials', 'Bill of materials with declared substances', 'Cell maker'],
        ['Carbon footprint, where the rules require it', 'Calculation, method and source data', 'Battery maker, with supplier data'],
        ['Recycled content, where the rules require it', 'Supplier declarations linked to material lots', 'Material and cell suppliers'],
        ['Capacity, voltage, power and expected lifetime', 'Test reports that name the model and test method', 'Test laboratory and design team'],
        ['Dismantling and spare parts', 'Drawings, disassembly steps and part numbers', 'Pack design team'],
        ['EU declaration of conformity', 'The signed declaration for the model', 'Battery maker'],
      ],
    },
    rules: {
      title: 'Battery passport rules,',
      accent: 'as they stand.',
      points: [
        {
          title: 'Three battery groups need a passport',
          text: 'Electric vehicle batteries, batteries for light means of transport such as e-bikes and e-scooters, and industrial batteries above 2 kWh. The date applies to batteries placed on the market or put into service from 18 February 2027.',
          sources: [EC_BATTERY, { ...BATTERY, label: 'Regulation (EU) 2023/1542, Article 77' }],
        },
        {
          title: 'Component suppliers do not create it',
          text: 'The Commission says the duty lies with the operator that places the finished battery on the market. Suppliers of components or modules should still expect data requests from that customer.',
          sources: [EC_BATTERY],
        },
        {
          title: 'Each battery has its own identity',
          text: 'The passport covers the model and the individual battery. It opens from a QR code linked to a unique identifier, which the operator must also upload to the EU registry.',
          sources: [{ ...BATTERY, label: 'Regulation (EU) 2023/1542, Article 77' }],
        },
        {
          title: 'Some data is due later',
          text: 'The Commission says carbon footprint, recycled content and due diligence information will not be required in February 2027. Those duties have their own dates.',
          sources: [EC_BATTERY_FAQ],
        },
        {
          title: 'Some information is restricted',
          text: 'Anyone can read the basic model information. Detailed composition and dismantling data are for people with a legitimate interest, and test reports are for the authorities.',
          sources: [{ ...BATTERY, label: 'Regulation (EU) 2023/1542, Annex XIII' }],
        },
      ],
    },
    features: [
      { icon: GitBranch, title: 'Component to battery batch', body: 'Record which cell and component lots went into each production batch.' },
      { icon: ScanSearch, title: 'Find affected batteries', body: 'Start from one cell lot and list the batches and shipments that used it.' },
      { icon: FileCheck2, title: 'Test reports in place', body: 'Attach reports, declarations and certificates to the product or batch they cover.' },
      { icon: BadgeCheck, title: 'Recall by batch', body: 'Mark a faulty batch, and TierraTrace marks the batches made from it.' },
      { icon: Truck, title: 'Supplier records', body: 'Keep each supplier, its approval and its certificates in one place.' },
      { icon: QrCode, title: 'A passport from your records', body: 'Publish a signed product passport that opens from a QR code.' },
    ],
    checklist: {
      title: 'Check one battery model',
      accent: 'before February.',
      lead: 'Choose the model you sell most in the EU, or supply parts for, and work through this list with your customer.',
      items: [
        'Does the battery fall into one of the three groups?',
        'Which company places the finished battery on the EU market?',
        'Have you agreed in writing who supplies each data point?',
        'Can you link a battery serial number to its cell lots?',
        'Do test reports name the exact model and the test method?',
        'Do you know which data is public and which is restricted?',
        'Who will correct the passport when something changes?',
      ],
    },
    faq: [
      {
        q: 'We make cells or battery parts in India. Do we need a passport?',
        a: 'The company that places the finished battery on the EU market creates it. Your customer will probably ask you for composition, test and origin data, so agree the format early.',
      },
      {
        q: 'What if we export finished batteries?',
        a: 'Work out who places them on the EU market: your company or your importer. That company registers the passport and keeps it accurate, complete and up to date. It can authorise you in writing to create or update the passport, but it stays responsible.',
        source: EC_BATTERY_FAQ,
      },
      {
        q: 'Where is the official list of data points?',
        a: 'Annex XIII of the regulation sets the information. The Commission also publishes a table for each battery category. Version 5, dated 23 December 2026, has 72 numbered items.',
        source: EC_BATTERY,
      },
      {
        q: 'What does TierraTrace cover for batteries?',
        a: 'It covers component lots, production batches, documents and the passport page. Uploading identifiers to the EU registry and collecting live data from a battery in use are separate work, so raise them with us at the start.',
      },
    ],
    related: [
      { label: 'Battery passport data points: what suppliers prepare', to: '/insights/digital-product-passports/battery-passport-data-points-suppliers' },
      { label: 'Digital Product Passport software', to: '/platform/passport' },
      { label: 'Who registers a passport when the factory is outside the EU', to: '/insights/digital-product-passports/eu-passport-registry-manufacturers-outside-eu' },
      { label: 'Product carbon footprint', to: '/platform/carbon' },
      { label: 'EU passport policy in 2026', to: '/insights/digital-product-passports/eu-digital-product-passport-policy-2026' },
    ],
  },
];
