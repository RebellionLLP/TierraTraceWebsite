import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from './ui';

const TEXTILES = { title: 'Textiles and apparel', text: 'Which lot records to keep from yarn to finished order.', to: '/industries/textiles' };
const COFFEE = { title: 'Coffee and the EUDR', text: 'What EU buyers collect, and how to keep export lots traceable.', to: '/industries/coffee' };
const BATTERIES = { title: 'Battery passports', text: 'Which batteries need one from 18 February 2027, and what suppliers prepare.', to: '/industries/batteries' };
const POLICY = { title: 'EU passport rules in 2026', text: 'What is in force, and when the Commission expects each act.', to: '/insights/digital-product-passports/eu-digital-product-passport-policy-2026' };
const REGISTRY = { title: 'Who registers a passport', text: 'What the EU registry means for a factory outside the EU.', to: '/insights/digital-product-passports/eu-passport-registry-manufacturers-outside-eu' };
const LOTS = { title: 'Designing lot-level traceability', text: 'Where records break, and how to choose the unit you trace.', to: '/insights/supply-chain-traceability/designing-lot-level-traceability' };
const DATES = { title: 'EU supply chain rules by date', text: 'Which acts apply now, which come later and what has moved.', to: '/insights/compliance-readiness/compliance-readiness-in-force-and-upcoming' };
const PLOTS = { title: 'Plot location files for the EUDR', text: 'What the EU system accepts, and the errors to check for first.', to: '/insights/supply-chain-traceability/eudr-plot-location-file-geojson' };
const EVIDENCE = { title: 'Evidence behind sustainability data', text: 'How to link each reported figure to a record someone can check.', to: '/insights/sustainability-intelligence/evidence-trails-for-sustainability-data' };

const RELATED = {
  passport: [TEXTILES, BATTERIES, REGISTRY],
  trace: [COFFEE, TEXTILES, LOTS],
  atlas: [COFFEE, PLOTS, LOTS],
  studio: [EVIDENCE, DATES, POLICY],
  carbon: [BATTERIES, EVIDENCE, DATES],
  verify: [TEXTILES, POLICY, REGISTRY],
  insights: [EVIDENCE, LOTS, COFFEE],
  connect: [LOTS, BATTERIES, TEXTILES],
};

/** Links from a product page to the industry pages and guides that explain when a buyer needs it. */
export function RelatedReading({ page }: { page: keyof typeof RELATED }) {
  return (
    <section aria-labelledby="related-reading" className="border-t border-tt-border bg-white py-16 sm:py-20">
      <Container>
        <h2 id="related-reading" className="text-[26px] font-bold tracking-tight">
          Rules and guides
        </h2>
        <ul className="mt-8 grid gap-3 md:grid-cols-3">
          {RELATED[page].map((r) => (
            <li key={r.to}>
              <Link
                to={r.to}
                className="tt-press group flex h-full flex-col rounded-2xl border border-tt-border bg-white p-6 hover:border-tt-green/35"
              >
                <span className="text-[18px] font-semibold leading-snug">{r.title}</span>
                <span className="mt-2 text-[15px] leading-[1.55] text-tt-muted">{r.text}</span>
                <ArrowRight className="mt-auto h-9 w-4 pt-5 text-tt-green-ink" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
