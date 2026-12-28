import { DppHero } from './dpp/DppHero';
import { DppConnects, DppCta, DppDemo, DppJourneys } from './dpp/DppSections';
import { HowItWorks } from './dpp/HowItWorks';
import { RelatedReading } from '../../../components/RelatedReading';
import { usePageMeta } from '../../../lib/usePageMeta';
import '../../home/sections/sections.css';
import './dpp/dpp.css';

const TITLE = 'Digital Product Passport Software | TierraTrace';
const DESCRIPTION =
  'Create Digital Product Passports from your own product, batch and document records. Each published passport is signed and opens from a QR code.';

/** Digital Product Passport sub-landing page. */
export default function PassportPage() {
  usePageMeta({ title: TITLE, description: DESCRIPTION, path: '/platform/passport' });

  return (
    <div className="dp">
      <DppHero />
      <DppConnects />
      <HowItWorks />
      <DppDemo />
      <DppJourneys />
      <RelatedReading page="passport" />
      <DppCta />
    </div>
  );
}
