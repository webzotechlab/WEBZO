import webzoLogo from '../assets/webzo-logo.png';

/**
 * Central site configuration.
 * Contact details, social links and the form key shown on webzo.co.in live here.
 */
export const siteConfig = {
  companyName: 'WEBZO',
  companyTagline: 'Digital Product & Software Engineering Studio',
  logoUrl: webzoLogo,

  // Leave empty to hide phone links.
  phone: '+91 63530 02399',
  // Leave empty to hide email links.
  email: 'contact@webzo.co.in',

  // Empty entries are hidden automatically.
  socialLinks: {
    linkedin: 'https://www.linkedin.com/company/webzo-tech-lab',
    instagram: 'https://www.instagram.com/webzo.co.in',
    x: 'https://x.com/WebzoTechLab',
    github: 'https://github.com/webzotechlab',
  },

  // Used for canonical and og:url tags.
  productionDomain: 'https://webzo.co.in',

  // Web3Forms delivers inquiries to contact@webzo.co.in. The access key is public by design:
  // it can only send mail to the address it was created for.
  formEndpoint: 'https://api.web3forms.com/submit',
  formAccessKey: '9ca6fdd1-e88c-4248-963a-9227029188f9',

  // TODO: Add external booking URL (e.g. Cal.com / Calendly). Empty falls back to /start-project.
  bookingLink: '',

  // International format without +. Empty hides the WhatsApp button.
  whatsappNumber: '916353002399',

  // Confirmed business claims (safe to display)
  replyTimeHours: 2,
  replyTimeText: 'Replies in 2 business hours',
  bugFixDays: 30,
  workingHours: 'Mon to Sat, 9 AM to 6 PM IST',
  location: 'Surat, Gujarat, India',

  // Draft copy
  footerDescription: {
    text: 'A software engineering studio in India building fast, maintainable web platforms, mobile apps, and AI workflows.',
    draft: true,
  },
};
