import { Hero } from './Hero';
import { RecallSection } from './RecallSection';
import { EvidencePanel } from './EvidencePanel';
import { Features } from './Features';
import { CTA } from '../../../components/Closing';
import { RelatedReading } from '../../../components/RelatedReading';
import { SoftwareGuide } from '../../../components/SoftwareGuide';
import { TRACE_GUIDE } from '../../../data/softwareGuides';
import { usePageMeta } from '../../../lib/usePageMeta';

export default function TracePage() {
  usePageMeta({
    title: 'Supply Chain Traceability Software, India | TierraTrace',
    description: 'Supply chain traceability software made in India for manufacturers and exporters. Follow a lot from supplier to shipment and back, and scope a recall.',
    path: '/platform/trace',
  });
  return (
    <>
      <Hero />
      <RecallSection />
      <EvidencePanel />
      <Features />
      <SoftwareGuide guide={TRACE_GUIDE} />
      <RelatedReading page="trace" />
      <CTA />
    </>
  );
}
