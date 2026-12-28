import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, CalendarCheck, Check, ChevronDown, Code2, Compass, FileText, Layers, MessageSquareMore, Play, RefreshCw, Rocket } from 'lucide-react';
import { processFaqs, processSteps, sprintCadence } from '../../data/process';
import { PageHero } from '../common/PageHero';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { EditorialCard } from '../common/EditorialCard';

const STAGE_ICONS = [Compass, Layers, Code2, Rocket];
const SPRINT_ICONS = [CalendarCheck, RefreshCw, FileText, Play];

export function ProcessHero() {
  const [activeIndex, setActiveIndex] = useState(3);
  const prefersReducedMotion = useReducedMotion();
  const scrollToStepper = (idx) => {
    setActiveIndex(idx);
    document.getElementById('process-stepper')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
  };
  return (
    <PageHero breadcrumb="Process" title="From idea to" accent="production" description="Four stages. You sign off each one before we move on." withLake>
      <div className="mt-7 flex flex-wrap gap-2">{processSteps.map((stage, idx) => <button key={stage.step} type="button" onClick={() => scrollToStepper(idx)} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs ${idx === activeIndex ? 'border-brand-primary bg-brand-primary/15 text-brand-accessible' : 'border-border-cyan/50 bg-bg-card/75 text-text-secondary'}`}><span className="font-mono text-[11px] font-bold text-brand-accessible">{stage.step}</span>{stage.title}</button>)}</div>
    </PageHero>
  );
}

export function ProcessStepper() {
  const [activeIndex, setActiveIndex] = useState(3);
  const prefersReducedMotion = useReducedMotion();
  const stepsListRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: stepsListRef, offset: ['start 65%', 'end 78%'] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 240, damping: 32, mass: 0.25, restDelta: 0.001 });
  return (
    <section id="process-stepper" className="relative py-16 sm:py-24"><Container>
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28"><span className="inline-flex rounded-full border border-border-cyan/60 px-3.5 py-1 font-mono text-[11px] text-brand-accessible">04 • Process</span><h2 className="mt-4 text-display-md font-extrabold">Four stages.<span className="block text-gradient-cyan">Clear sign-off.</span></h2><p className="mt-3 max-w-md text-text-secondary">You see progress every sprint on a live preview link, and sign off each stage before we move on.</p></div>
        <div ref={stepsListRef} role="tablist" aria-label="Process stages" className="relative space-y-6 pl-8 lg:col-span-7">
          <div className="pointer-events-none absolute bottom-10 left-3 top-6 w-0.5 overflow-hidden bg-border-subtle"><motion.div className="h-full origin-top bg-brand-primary" style={{ scaleY: prefersReducedMotion ? 1 : smoothProgress }} /></div>
          {processSteps.map((stage, idx) => { const isActive = idx === activeIndex; const StageIcon = STAGE_ICONS[idx] || Compass; return (
            <motion.button key={stage.step} type="button" role="tab" aria-selected={isActive} onClick={() => setActiveIndex(idx)} whileInView={{ opacity: 1, y: 0 }} initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }} onViewportEnter={() => !prefersReducedMotion && setActiveIndex(idx)} className="group relative block w-full text-left">
              <span className="absolute -left-[25px] top-8 h-4 w-4 rounded-full border-2 border-brand-primary bg-bg-card" />
              <div className={`relative overflow-hidden rounded-3xl border p-6 sm:p-7 ${isActive ? 'border-border-cyan/80 bg-bg-card shadow-card-elevated' : 'border-border-subtle bg-bg-card/75'}`}>
                <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-cyan/40 text-brand-accessible"><StageIcon className="h-5 w-5" /></span><span className="font-mono text-xs text-brand-accessible">{stage.step} • {stage.durationTag}</span></div>
                <h3 className="mt-4 text-xl font-bold sm:text-2xl">{stage.title}</h3><p className="mt-2 text-text-secondary">{stage.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">{stage.receives.map((item) => <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle px-3 py-1 text-xs text-text-secondary"><Check className="h-3 w-3 text-brand-accessible" />{item}</span>)}</div>
              </div>
            </motion.button>
          ); })}
        </div>
      </div>
    </Container></section>
  );
}

export function ProcessSprint() {
  return <section className="border-t border-border-subtle bg-bg-secondary/60 py-14 sm:py-20"><Container><Reveal><p className="font-mono text-xs uppercase tracking-widest text-brand-accessible">Sprint Cadence</p><h2 className="mt-2 text-display-md font-bold">A typical sprint</h2></Reveal><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{sprintCadence.map((item, idx) => <Reveal key={item.day} delay={idx * 0.06}><EditorialCard item={{ ...item, tag: item.day, icon: SPRINT_ICONS[idx] || CalendarCheck }} index={idx} numberStyle="gradient" compact /></Reveal>)}</div></Container></section>;
}

export function ProcessFaq() {
  const [openFaqId, setOpenFaqId] = useState(processFaqs[0]?.id || 'cost');
  const prefersReducedMotion = useReducedMotion();
  return <section className="border-t border-border-subtle py-14 sm:py-20"><Container><div className="grid gap-10 lg:grid-cols-12"><div className="lg:col-span-4"><Reveal><h2 className="text-display-md font-bold">Common questions</h2><p className="mt-4 text-text-secondary">Everything you need to know about pricing, timelines, ownership, and collaboration.</p><Link to="/contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accessible">Ask a specific question<ArrowRight className="h-4 w-4" /></Link></Reveal></div><div className="space-y-3 lg:col-span-8">{processFaqs.map((faq) => { const isOpen = openFaqId === faq.id; const btnId = `process-faq-btn-${faq.id}`; return <div key={faq.id} className={`rounded-2xl border ${isOpen ? 'border-border-cyan/80 bg-bg-card/85' : 'border-border-subtle/80'}`}><h3><button id={btnId} type="button" aria-expanded={isOpen} onClick={() => setOpenFaqId(isOpen ? null : faq.id)} className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold"><span>{faq.question}</span><ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} /></button></h3><AnimatePresence initial={false}>{isOpen && <motion.div initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="px-5 pb-5 text-sm text-text-secondary">{faq.answer}</p></motion.div>}</AnimatePresence></div>; })}</div></div></Container></section>;
}

export function ProcessCta() {
  return <section className="border-t border-border-subtle bg-bg-secondary/60 py-14"><Container><Reveal><div className="flex flex-col justify-between gap-6 rounded-3xl border border-border-cyan/60 bg-gradient-to-r from-brand-primary/15 via-bg-card/85 to-brand-bright/20 p-7 sm:flex-row sm:items-center sm:p-10"><div><h2 className="text-xl font-bold sm:text-2xl">Have a product in mind?</h2><p className="mt-1 text-text-secondary">We reply within 2 business hours.</p></div><Button to="/start-project" size="lg">Let&apos;s talk<ArrowRight className="h-4 w-4" /></Button></div></Reveal></Container></section>;
}
