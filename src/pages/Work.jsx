import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { WorkHero, WorkShowcase } from '../components/work/WorkSections';

export default function Work() {
  return (
    <PageTransition>
      <Seo
        title="Work"
        path="/work"
        description="Explore our concept project architectures across E-commerce, SaaS, and AI automation."
      />
      <WorkHero />
      <WorkShowcase />
    </PageTransition>
  );
}
