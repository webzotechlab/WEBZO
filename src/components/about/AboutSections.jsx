import { useState } from 'react';
import { ArrowRight, Building2, Calculator, Clock, Code2, Eye, Mail, MapPin, MessageSquareMore, Zap } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { PageHero } from '../common/PageHero';
import { Section } from '../ui/Section';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { PrincipleCard } from './PrinciplesStoryCard';

const PRINCIPLES = [
  { icon: Calculator, title: 'Honest estimates', description: 'What it really takes, nothing hidden.', tag: 'Clarity', highlights: ['Fixed-scope milestones', 'Zero hidden fees'] },
  { icon: Code2, title: 'Code you can own', description: 'Tested, documented and fully yours.', tag: 'Ownership', highlights: ['Full Git history', 'Clean handoff docs'] },
  { icon: Eye, title: 'Radical transparency', description: 'Weekly reports and live demos.', tag: 'Cadence', highlights: ['Weekly live demos', 'Direct engineer access'] },
  { icon: Zap, title: 'Speed by default', description: 'Fast pages, builds and replies.', tag: 'Performance', highlights: ['Sub-second loads', 'Lean bundle budget'] },
];

const GLANCE_ITEMS = [
  { icon: Building2, label: 'Legal name', value: 'Webzo Tech Lab' },
  { icon: MapPin, label: 'Based in', value: siteConfig.location },
  { icon: Clock, label: 'Working hours', value: 'Monday to Saturday, 9 AM to 6 PM IST' },
  { icon: MessageSquareMore, label: 'Reply time', value: 'Within 2 business hours' },
  { icon: Mail, label: 'Contact', value: 'contact@webzo.co.in', href: 'mailto:contact@webzo.co.in' },
];

export function AboutHero() {
  return (
    <PageHero breadcrumb="About" title="A software" accent={<span>studio from <span className="text-gradient-cyan">India</span></span>} description="Senior-level engineering, without the agency overhead." withLake>
      <div className="mt-7 flex flex-wrap gap-3">
        <Button to="/start-project" size="lg">Start a Project<ArrowRight className="h-4 w-4" /></Button>
        <Button to="/process" variant="secondary" size="lg">See Our Process</Button>
      </div>
    </PageHero>
  );
}

export function AboutStory() {
  return (
    <Section className="pb-8 sm:pb-12">
      <Reveal><div className="rounded-2xl border border-border-subtle bg-bg-card p-7 shadow-card-elevated sm:p-10"><div className="grid items-center gap-6 md:grid-cols-12">
        <div className="md:col-span-4"><span className="block h-1 w-8 rounded-full bg-brand-primary" /><h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Why we started WEBZO</h2></div>
        <div className="space-y-3 border-t border-border-subtle pt-5 text-base text-text-secondary md:col-span-8 md:border-l md:border-t-0 md:pl-10 md:pt-0"><p>Too much software is slow, fragile and impossible to hand over.</p><p>We do the opposite: <strong className="text-text-primary">clean code, clear estimates, weekly progress, and everything handed over to you.</strong></p></div>
      </div></div></Reveal>
    </Section>
  );
}

export function AboutPrinciples() {
  const [activePrinciple, setActivePrinciple] = useState(0);
  return (
    <Section className="py-10 sm:py-14">
      <Reveal><div className="max-w-xl"><span className="block h-1 w-8 rounded-full bg-brand-primary" /><h2 className="mt-3 text-display-md font-extrabold">What we stand for</h2><p className="mt-2 text-text-secondary">Four principles, every project.</p></div></Reveal>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{PRINCIPLES.map((item, idx) => <Reveal key={item.title} delay={idx * 0.06} className="h-full"><PrincipleCard item={item} index={idx} numberStyle="aqua" isActive={activePrinciple === idx} onSelect={() => setActivePrinciple(idx)} /></Reveal>)}</div>
    </Section>
  );
}

export function AboutGlance() {
  return (
    <Section className="py-10 sm:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5"><div className="rounded-2xl border border-border-cyan/40 bg-[#0d1624] p-8 text-white"><div className="flex justify-end"><span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/40 px-3 py-1 font-mono text-xs text-brand-soft"><Zap className="h-3.5 w-3.5" />Build Faster</span></div><div className="my-8 flex justify-center"><div className="flex h-36 w-36 items-center justify-center rounded-3xl border border-white/10 bg-white/5"><span className="text-5xl font-black text-brand-bright">W</span></div></div><div className="border-t border-white/10 pt-5 text-center"><p className="font-mono text-xs text-brand-soft">Webzo Tech Lab</p><p className="mt-1 text-sm text-slate-300">Engineering studio built for speed &amp; ownership.</p></div></div></Reveal>
        <Reveal delay={0.08} className="lg:col-span-7"><span className="block h-1 w-8 rounded-full bg-brand-primary" /><h2 className="mt-3 text-display-md font-extrabold">WEBZO at a glance</h2><dl className="mt-6 divide-y divide-border-subtle border-y">{GLANCE_ITEMS.map((item) => { const Icon = item.icon; return <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-12"><dt className="flex items-center gap-2 text-sm text-text-muted sm:col-span-5"><Icon className="h-4 w-4 text-brand-accessible" />{item.label}</dt><dd className="text-sm font-semibold sm:col-span-7">{item.href ? <a className="text-brand-accessible" href={item.href}>{item.value}</a> : item.value}</dd></div>; })}</dl></Reveal>
      </div>
    </Section>
  );
}

export function AboutCta() {
  return <Section className="pt-4"><Reveal><div className="rounded-2xl border border-brand-primary/30 bg-[#0d1624] px-7 py-9 text-white sm:flex sm:items-center sm:justify-between sm:px-10 sm:py-11"><div><h2 className="text-2xl font-extrabold sm:text-3xl">Have a product in mind?</h2><p className="mt-2 text-slate-300">We reply within 2 business hours.</p></div><Button to="/start-project" size="lg" className="mt-6 sm:mt-0">Let&apos;s talk<ArrowRight className="h-4 w-4" /></Button></div></Reveal></Section>;
}
