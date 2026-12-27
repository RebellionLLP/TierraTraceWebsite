import { CTA } from '../../../components/Closing';
import { RelatedReading } from '../../../components/RelatedReading';
import { usePageMeta } from '../../../lib/usePageMeta';
import { StudioHero } from './StudioHero';
import { StudioWorkspaceSection } from './StudioWorkspaceSection';
import { StudioAudiencesSection, StudioCapabilitiesSection, StudioFrameworksSection } from './StudioSections';

export default function StudioPage() {
  usePageMeta({
    title: 'Sustainability Reporting Software | TierraTrace Studio',
    description: 'A simple 6-step procedure for all companies to collect, analyse, report and comply with global sustainability standards.',
    path: '/platform/studio',
  });

  return (
    <>
      <StudioHero />
      <StudioFrameworksSection />
      <StudioCapabilitiesSection />
      <StudioWorkspaceSection />
      <StudioAudiencesSection />
      <RelatedReading page="studio" />
      <CTA />
    </>
  );
}
