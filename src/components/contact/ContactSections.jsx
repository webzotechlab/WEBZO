import { useState } from 'react';
import { ArrowRight, Clock, Github, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Twitter } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { PageHero } from '../common/PageHero';
import { Section } from '../ui/Section';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { ContactForm } from '../common/ContactForm';
import { PrincipleCard } from '../about/PrinciplesStoryCard';

const CHANNELS = [
  { icon: Mail, label: 'Email', value: siteConfig.email || 'contact@webzo.co.in', href: `mailto:${siteConfig.email || 'contact@webzo.co.in'}` },
  { icon: Phone, label: 'Phone', value: siteConfig.phone || '+91 63530 02399', href: `tel:${(siteConfig.phone || '+916353002399').replace(/\s+/g, '')}` },
  { icon: MessageCircle, label: 'WhatsApp', value: siteConfig.phone || '+91 63530 02399', href: `https://wa.me/${siteConfig.whatsappNumber || '916353002399'}`, external: true },
];

const SOCIALS = [
  { label: 'LinkedIn', url: siteConfig.socialLinks.linkedin, icon: Linkedin },
  { label: 'Instagram', url: siteConfig.socialLinks.instagram, icon: Instagram },
  { label: 'X', url: siteConfig.socialLinks.x, icon: Twitter },
  { label: 'GitHub', url: siteConfig.socialLinks.github, icon: Github },
].filter((item) => Boolean(item.url));

const NEXT_STEPS = [
  { icon: Clock, step: '01', title: 'We reply', description: 'Within 2 business hours.', tag: 'Response', metricValue: 2, metricSuffix: 'h', highlights: ['Direct engineer reply', 'Mon-Sat, 9 AM-6 PM'] },
  { icon: MessageCircle, step: '02', title: 'Discovery call', description: '30 minutes on video.', tag: 'Discovery', metricValue: 30, metricSuffix: 'm', highlights: ['Goals & constraints', 'Best-fit approach'] },
  { icon: ArrowRight, step: '03', title: 'Proposal', description: 'Scope and fixed estimate in 3 days.', tag: 'Proposal', metricValue: 3, metricSuffix: 'd', highlights: ['Clear scope', 'Fixed estimate'] },
  { icon: Phone, step: '04', title: 'Kick-off', description: 'The first sprint begins.', tag: 'Delivery', metricValue: 1, metricSuffix: 'st', highlights: ['Sprint plan', 'Live progress'] },
];

export function ContactHero() {
  return <PageHero breadcrumb="Contact" title="Let's build" accent={<span>something <span className="text-gradient-cyan">great</span></span>} description="Have a project in mind? Get in touch with our team. We'd love to hear from you." withLake />;
}

export function ContactMain() {
  return (
    <Section className="pb-10 sm:pb-14">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5"><Reveal><h2 className="text-display-md font-extrabold">Tell us what you are building</h2><p className="mt-2.5 text-text-secondary">A senior engineer replies within 2 business hours.</p>
          <div className="mt-7 space-y-3.5">{CHANNELS.map((item) => { const Icon = item.icon; return <a key={item.label} href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined} className="group flex items-center justify-between rounded-2xl border border-border-subtle bg-bg-card p-4 shadow-sm"><div className="flex items-center gap-4"><div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-cyan/60 bg-brand-primary/10 text-brand-accessible"><Icon className="h-5 w-5" /></div><div><p className="text-xs text-text-muted">{item.label}</p><p className="mt-0.5 text-sm font-bold sm:text-base">{item.value}</p></div></div><ArrowRight className="h-4 w-4" /></a>; })}</div>
          <div className="mt-7 space-y-4 border-t border-border-subtle pt-6"><div className="flex items-center gap-2.5 text-sm font-medium"><span className="h-2 w-2 rounded-full bg-brand-primary" />{siteConfig.workingHours}</div><div className="flex items-center gap-3"><span className="text-xs text-text-muted">Follow us</span>{SOCIALS.map(({ label, url, icon: Icon }) => <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border"><Icon className="m-auto h-4 w-4" /></a>)}</div></div>
        </Reveal></div>
        <div className="lg:col-span-7"><Reveal delay={0.08}><div className="rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-card-elevated sm:p-8"><ContactForm compact showExtendedFields showBudgetRange={false} /></div></Reveal></div>
      </div>
    </Section>
  );
}

export function ContactSteps() {
  const [activeStep, setActiveStep] = useState(0);
  return <Section className="py-10 sm:py-14"><Reveal><span className="block h-1 w-8 rounded-full bg-brand-primary" /><h2 className="mt-3 text-display-md font-extrabold">What happens next</h2></Reveal><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{NEXT_STEPS.map((item, idx) => <Reveal key={item.step} delay={idx * 0.06} className="h-full"><PrincipleCard item={item} index={idx} numberStyle="outline" isActive={activeStep === idx} onSelect={() => setActiveStep(idx)} /></Reveal>)}</div></Section>;
}

export function ContactOffice() {
  return <Section className="py-10 sm:py-14"><div className="grid items-center gap-8 lg:grid-cols-12"><Reveal className="lg:col-span-5"><span className="block h-1 w-8 rounded-full bg-brand-primary" /><h2 className="mt-3 text-display-md font-extrabold">Where we are</h2><p className="mt-2.5 text-text-secondary">Reach out anytime from anywhere. We work with clients across India and abroad.</p><div className="mt-6 space-y-4"><div className="flex gap-3"><MapPin className="h-5 w-5 text-brand-accessible" /><div><p className="text-sm font-bold">Webzo Tech Lab</p><p className="text-xs text-text-secondary">{siteConfig.location}</p></div></div><div className="flex gap-3"><Clock className="h-5 w-5 text-brand-accessible" /><div><p className="text-sm font-bold">Working hours</p><p className="text-xs text-text-secondary">{siteConfig.workingHours}</p></div></div></div></Reveal><Reveal delay={0.08} className="lg:col-span-7"><div className="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary"><div className="absolute inset-0 bg-tech-grid opacity-80" /><div className="relative z-10 flex items-center gap-6"><div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border-cyan bg-brand-primary/15"><MapPin className="h-8 w-8 text-brand-accessible" /></div><div className="rounded-xl border bg-bg-card px-5 py-3.5"><p className="text-sm font-bold">Webzo Tech Lab</p><p className="text-xs text-text-secondary">{siteConfig.location}</p></div></div></div></Reveal></div></Section>;
}

export function ContactCta() {
  return <Section className="pt-4"><Reveal><div className="rounded-2xl border border-brand-primary/30 bg-[#0d1624] px-7 py-9 text-white sm:flex sm:items-center sm:justify-between sm:px-10"><div><p className="font-mono text-[11px] text-brand-soft">READY TO START?</p><h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Have a project <span className="text-brand-bright">in mind?</span></h2></div><Button to="/start-project" size="lg" className="mt-6 sm:mt-0">Start a Project<ArrowRight className="h-4 w-4" /></Button></div></Reveal></Section>;
}
