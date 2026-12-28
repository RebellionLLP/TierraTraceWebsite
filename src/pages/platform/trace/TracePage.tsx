import { Hero } from './Hero';
import { RecallSection } from './RecallSection';
import { EvidencePanel } from './EvidencePanel';
import { Features } from './Features';
import { CTA } from '../../../components/Closing';
import { RelatedReading } from '../../../components/RelatedReading';
import { usePageMeta } from '../../../lib/usePageMeta';

export default function TracePage() {
  usePageMeta({
    title: 'Batch & Supply Chain Traceability Software | TierraTrace',
    description: 'Follow a lot from supplier to shipment and back. Link batches, movements and certificates so you can answer buyers and scope a recall.',
    path: '/platform/trace',
  });
  return (
    <>
      <Hero />
      <RecallSection />
      <EvidencePanel />
      <Features />
      <RelatedReading page="trace" />
      <CTA />
    </>
  );
}
