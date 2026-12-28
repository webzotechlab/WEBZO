import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { ProcessCta, ProcessFaq, ProcessHero, ProcessSprint, ProcessStepper } from '../components/process/ProcessSections';

export default function Process() {
  return (
    <PageTransition>
      <Seo title="Process" path="/process" description="From idea to production in four stages: Discovery & Architecture, UI/UX Prototyping, Agile Engineering, and Deployment & Scaling." />
      <ProcessHero />
      <ProcessStepper />
      <ProcessSprint />
      <ProcessFaq />
      <ProcessCta />
    </PageTransition>
  );
}
