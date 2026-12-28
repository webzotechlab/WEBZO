import { siteConfig } from '../data/siteConfig';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { ContactCta, ContactHero, ContactMain, ContactOffice, ContactSteps } from '../components/contact/ContactSections';

export default function Contact() {
  return (
    <PageTransition>
      <Seo title="Contact" path="/contact" description={`Contact ${siteConfig.companyName}. ${siteConfig.replyTimeText}.`} />
      <ContactHero />
      <ContactMain />
      <ContactSteps />
      <ContactOffice />
      <ContactCta />
    </PageTransition>
  );
}
