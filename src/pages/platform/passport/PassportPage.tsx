import { DppHero } from './dpp/DppHero';
import { DppConnects, DppCta, DppDemo, DppJourneys } from './dpp/DppSections';
import { HowItWorks } from './dpp/HowItWorks';
import { RelatedReading } from '../../../components/RelatedReading';
import { SoftwareGuide } from '../../../components/SoftwareGuide';
import { PASSPORT_GUIDE } from '../../../data/softwareGuides';
import { usePageMeta } from '../../../lib/usePageMeta';
import '../../home/sections/sections.css';
import './dpp/dpp.css';

const TITLE = 'Digital Product Passport Software, India | TierraTrace';
const DESCRIPTION =
  'Digital Product Passport software made in India for manufacturers and exporters. Fill signed passports from your own batches and documents, opened by QR code.';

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
      <SoftwareGuide guide={PASSPORT_GUIDE} />
      <RelatedReading page="passport" />
      <DppCta />
    </div>
  );
}
