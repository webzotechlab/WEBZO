/**
 * Title and description of every indexable page, in sitemap order.
 * Used by <Seo /> in the browser and by scripts/build-pages.js at build time, so keep this file
 * free of imports: Node loads it directly.
 */
export const seoPages = [
  {
    path: '/',
    label: 'Home',
    title: 'Webzo Tech Lab | Custom Software, Web & App Development, India',
    description:
      'Webzo Tech Lab (WEBZO) is a software studio in India building custom websites, SaaS platforms, mobile apps, AI automation and cloud systems.',
    priority: '1.0',
  },
  {
    path: '/services',
    label: 'Services',
    title: 'Web, App, AI & Cloud Development Services | Webzo Tech Lab',
    description:
      'Custom web and SaaS development, iOS and Android apps, AI automation, cloud and DevOps, UI/UX design, and security and performance work by Webzo Tech Lab.',
    priority: '0.9',
  },
  {
    path: '/start-project',
    label: 'Start a Project',
    title: 'Start a Project | Webzo Tech Lab',
    description:
      'Tell us about your website, mobile app, SaaS or AI automation project. We reply within 2 business hours, Mon to Sat.',
    priority: '0.8',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact Webzo Tech Lab | Get a Free Consultation',
    description:
      'Start a project with Webzo Tech Lab. Email contact@webzo.co.in or call / WhatsApp +91 63530 02399. Replies within 2 business hours, Mon to Sat.',
    priority: '0.8',
  },
  {
    path: '/process',
    label: 'Process',
    title: 'Our Software Development Process | Webzo Tech Lab',
    description:
      'Discovery, prototype, two-week agile sprints and launch: how Webzo Tech Lab takes a product from idea to production, with fixed estimates and weekly demos.',
    priority: '0.7',
  },
  {
    path: '/about',
    label: 'About',
    title: 'About Us | Webzo Tech Lab, Software Studio in India',
    description:
      'Webzo Tech Lab is a software engineering studio from India. Honest estimates, code you own and weekly transparency on every project.',
    priority: '0.7',
  },
  {
    path: '/work',
    label: 'Work',
    title: 'Concept Projects & Approach | Webzo Tech Lab',
    description:
      'Concept projects showing how Webzo Tech Lab approaches e-commerce, logistics SaaS and AI automation: the plan, the stack and the design targets.',
    priority: '0.6',
  },
  {
    path: '/privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy | Webzo Tech Lab',
    description:
      "How Webzo Tech Lab collects, uses and protects personal data submitted through webzo.co.in, under India's DPDP Act 2023.",
    priority: '0.3',
  },
  {
    path: '/terms',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions | Webzo Tech Lab',
    description: 'Terms and conditions for working with Webzo Tech Lab.',
    priority: '0.3',
  },
];
