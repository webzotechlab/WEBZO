import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { ServicesEngagement, ServicesGrid, ServicesHero } from '../components/services/ServicesSections';

export default function Services() {
  return (
    <PageTransition>
      <Seo
        title="Services"
        path="/services"
        description="Explore our 6 software engineering services: Web & SaaS, Mobile Apps, AI Automation, Cloud & DevOps, UI/UX Design, and Security & Performance."
      />
      <ServicesHero />
      <ServicesGrid />
      <ServicesEngagement />
    </PageTransition>
  );
}
