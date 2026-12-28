import { siteConfig } from '../data/siteConfig';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { AboutCta, AboutGlance, AboutHero, AboutPrinciples, AboutStory } from '../components/about/AboutSections';

export default function About() {
  return (
    <PageTransition>
      <Seo title="About" path="/about" description={`Learn about ${siteConfig.companyName}, a software engineering studio from India.`} />
      <AboutHero />
      <AboutStory />
      <AboutPrinciples />
      <AboutGlance />
      <AboutCta />
    </PageTransition>
  );
}
