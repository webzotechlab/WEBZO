import { siteConfig } from '../data/siteConfig';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';

// If the site starts using analytics, cookies or new form fields, update the privacy policy with it.
export function PrivacyPolicy() {
  return (
    <PageTransition>
      <Seo
        title="Privacy Policy"
        path="/privacy"
        description={`Privacy policy for ${siteConfig.companyName}.`}
      />

      <section className="border-b border-border-subtle bg-bg-secondary py-14 sm:py-20">
        <Container>
          <h1 className="text-display-md font-extrabold text-text-primary">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            Last updated: 28 December 2026
          </p>
        </Container>
      </section>

      <Section>
        <div className="prose-like max-w-3xl space-y-6 text-sm leading-relaxed text-text-secondary sm:text-base">
          <p>
            This policy explains how Webzo Tech Lab (&quot;WEBZO&quot;, &quot;we&quot;, &quot;us&quot;) handles personal data collected through webzo.co.in, in line with India&apos;s Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.
          </p>
          <div>
            <h2 className="text-lg font-bold text-text-primary">1. What we collect</h2>
            <p className="mt-2">
              Only what you choose to send us: through the inquiry form, your name, work email, phone number, company name, the service you need, your budget range and your project details; and anything you share by email, phone or WhatsApp. This website does not set cookies and does not use analytics, advertising trackers or ad networks. It saves a few display settings in your browser only (light or dark theme, and whether you have already seen the intro or closed the help message); these are never sent to us.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">2. Why we use it</h2>
            <p className="mt-2">
              To reply to your inquiry, prepare a proposal, deliver services you have engaged us for, and keep a record of our conversation. We will not add you to a marketing list or newsletter without your separate consent, and we never sell personal data.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">3. Who processes it for us</h2>
            <p className="mt-2">
              Form submissions are delivered to our inbox by Web3Forms, an email delivery service. Our email, hosting and communication providers store data on our behalf under their own security commitments, and some of them may store it outside India. We share data only with these providers and only as needed to run our business, or when the law requires it.
            </p>
            <p className="mt-2">
              When you visit the site, our host (GitHub Pages) and Google Fonts, which supplies the site&apos;s typefaces, receive your IP address and browser details as part of serving the page. They handle this under their own privacy policies; we do not receive or use it.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">4. How long we keep it</h2>
            <p className="mt-2">
              Inquiries that do not lead to a project are deleted within 12 months. Records of client projects are kept for as long as needed to perform our contract and meet legal, tax and accounting obligations.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">5. How we protect it</h2>
            <p className="mt-2">
              The site is served over HTTPS, access to our inbox and tools is limited to the people who need it, and accounts are protected with strong passwords and two-factor authentication where available.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">6. Your rights</h2>
            <p className="mt-2">
              You can ask to access, correct or erase your personal data, withdraw consent, or nominate someone to exercise these rights for you. Email <a className="text-brand-accessible underline underline-offset-2" href="mailto:contact@webzo.co.in">contact@webzo.co.in</a> and we will respond within 30 days. If you are not satisfied with our response, you may complain to the Data Protection Board of India.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">7. Changes</h2>
            <p className="mt-2">
              If we change this policy we will update the date at the top of this page.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">8. Contact</h2>
            <p className="mt-2">
              Webzo Tech Lab, Surat, Gujarat, India. Questions or requests about your data go to our Founder, Karan Khunt: email <a className="text-brand-accessible underline underline-offset-2" href="mailto:contact@webzo.co.in">contact@webzo.co.in</a> or call <a className="text-brand-accessible underline underline-offset-2" href="tel:+916353002399">+91 63530 02399</a>.
            </p>
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}

export function TermsConditions() {
  return (
    <PageTransition>
      <Seo
        title="Terms & Conditions"
        path="/terms"
        description={`Terms and conditions for ${siteConfig.companyName}.`}
      />

      <section className="border-b border-border-subtle bg-bg-secondary py-14 sm:py-20">
        <Container>
          <h1 className="text-display-md font-extrabold text-text-primary">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            Last updated: 28 December 2026
          </p>
        </Container>
      </section>

      <Section>
        <div className="max-w-3xl space-y-6 text-sm leading-relaxed text-text-secondary sm:text-base">
          <div>
            <h2 className="text-lg font-bold text-text-primary">1. Scope of Services</h2>
            <p className="mt-2">
              All software development, design, and consulting engagements are governed by a mutually signed Statement of Work (SOW) or Master Services Agreement specifying deliverables, timelines, and payment milestones.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">2. Intellectual Property</h2>
            <p className="mt-2">
              Upon full payment of agreed milestones, clients receive ownership of custom project source code and deliverables created specifically for their engagement.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">3. Post-Launch Bug Fixes</h2>
            <p className="mt-2">
              Every project includes {siteConfig.bugFixDays} days of free bug fixes after launch for defects against the agreed scope.
            </p>
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
