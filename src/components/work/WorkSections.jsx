import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, ChevronsDown, ChevronsUp, Pause, Play } from 'lucide-react';
import { projectCategories, projects } from '../../data/projects';
import { PageHero } from '../common/PageHero';
import { Section } from '../ui/Section';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function WorkHero() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <PageHero breadcrumb="Work" title="Concept Work." accent="Real Impact." description="We are a new studio, so we show our engineering thinking instead of borrowed logos." withLake>
      <div className="mt-7 flex flex-wrap gap-2">
        {projects.map((project, idx) => (
          <a key={project.id} href={`#${project.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-border-cyan/50 bg-bg-card/75 px-3 py-1.5 text-xs text-text-secondary">
            <span className="font-mono font-bold text-brand-accessible">0{idx + 1}</span>
            <span>{project.category}</span>
          </a>
        ))}
      </div>
      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card/80 px-3.5 py-1.5 text-xs text-text-muted">
        <span className="h-2 w-2 rounded-full bg-brand-primary" aria-hidden="true" />
        These are concepts, not past client work.
      </div>
    </PageHero>
  );
}

export function WorkShowcase() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeId, setActiveId] = useState(projects[0]?.id);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const filtered = useMemo(() => selectedCategory === 'All' ? projects : projects.filter((p) => p.category === selectedCategory), [selectedCategory]);
  const activeProject = filtered.find((p) => p.id === activeId) ?? filtered[0] ?? projects[0];

  useEffect(() => {
    if (prefersReducedMotion || isAutoplayPaused || isHoverPaused || filtered.length < 2) return undefined;
    const intervalId = window.setInterval(() => {
      setActiveId((currentId) => {
        const currentIndex = filtered.findIndex((project) => project.id === currentId);
        return filtered[(currentIndex + 1 + filtered.length) % filtered.length].id;
      });
    }, 5000);
    return () => window.clearInterval(intervalId);
  }, [filtered, prefersReducedMotion, isAutoplayPaused, isHoverPaused]);

  const moveProject = (direction) => {
    if (filtered.length < 2) return;
    const currentIndex = filtered.findIndex((project) => project.id === activeProject.id);
    setActiveId(filtered[(currentIndex + direction + filtered.length) % filtered.length].id);
  };

  const changeCategory = (category) => {
    setSelectedCategory(category);
    const next = category === 'All' ? projects : projects.filter((p) => p.category === category);
    if (!next.some((p) => p.id === activeId)) setActiveId(next[0]?.id);
  };

  return (
    <Section id="work-showcase">
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects by category">
        {projectCategories.map((category) => (
          <button key={category} type="button" aria-pressed={selectedCategory === category} onClick={() => changeCategory(category)}
            className={`min-h-[40px] rounded-lg border px-4 py-1.5 text-sm font-medium ${selectedCategory === category ? 'border-border-cyan bg-brand-primary/15 text-brand-accessible' : 'border-border-subtle bg-bg-card text-text-secondary'}`}>
            {category}
          </button>
        ))}
      </div>
      <div className="mx-auto max-w-5xl" role="region" aria-roledescription="carousel" aria-label="Concept projects" onMouseEnter={() => setIsHoverPaused(true)} onMouseLeave={() => setIsHoverPaused(false)}>
        <div className="mb-5 flex items-center justify-between">
          <p className="font-mono text-xs uppercase text-text-muted">Project {filtered.findIndex((p) => p.id === activeProject.id) + 1} / {filtered.length}</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => moveProject(-1)} aria-label="Previous project" className="h-10 w-10 rounded-full border border-border-subtle"><ArrowLeft className="mx-auto h-4 w-4" /></button>
            {!prefersReducedMotion && <button type="button" onClick={() => setIsAutoplayPaused((paused) => !paused)} aria-label={isAutoplayPaused ? 'Resume project rotation' : 'Pause project rotation'} className="h-10 w-10 rounded-full border border-border-subtle">{isAutoplayPaused ? <Play className="mx-auto h-4 w-4" /> : <Pause className="mx-auto h-4 w-4" />}</button>}
            <button type="button" onClick={() => moveProject(1)} aria-label="Next project" className="h-10 w-10 rounded-full border border-border-subtle"><ArrowRight className="mx-auto h-4 w-4" /></button>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.article key={activeProject.id} initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-card shadow-card-elevated">
            <div className="grid divide-y divide-border-subtle border-b border-border-subtle bg-bg-elevated/60 md:grid-cols-3 md:divide-x md:divide-y-0">
              {activeProject.metrics.map((metric) => {
                const TrendIcon = metric.trend === 'down' ? ChevronsDown : ChevronsUp;
                return <div key={metric.label} className="px-6 py-5"><div className="flex items-center gap-1"><span className="text-2xl font-bold">{metric.value}</span><TrendIcon className="h-4 w-4 text-brand-accessible" /></div><p className="mt-1 text-xs text-text-muted">{metric.label}</p></div>;
              })}
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex gap-2"><Badge variant="concept">Concept Project</Badge><Badge>{activeProject.category}</Badge></div>
              <h2 className="mt-3 text-xl font-bold text-text-primary sm:text-2xl">{activeProject.title}</h2>
              <p className="mt-1.5 text-sm text-text-secondary">{activeProject.subtitle}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-border-subtle bg-bg-secondary p-5"><div className="flex items-center gap-2 text-sm font-bold"><AlertCircle className="h-4 w-4" />Problem</div><p className="mt-3 text-sm text-text-secondary">{activeProject.problem}</p><span className="mt-6 inline-block rounded-md border px-2 py-1 text-[10px]">{activeProject.problemTag}</span></div>
                <div className="rounded-xl border border-brand-primary/30 bg-[#1c2a44] p-5 text-white"><div className="flex items-center gap-2 text-sm font-bold"><CheckCircle2 className="h-4 w-4 text-brand-bright" />Solution</div><p className="mt-3 text-sm text-slate-200">{activeProject.approach}</p><span className="mt-6 inline-block rounded-md border border-white/15 bg-white/10 px-2 py-1 text-[10px] text-brand-soft">{activeProject.solutionTag}</span></div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-5"><span className="text-[11px] text-text-muted">Stack:</span>{activeProject.technologies.map((tech) => <span key={tech} className="rounded-md border px-2.5 py-1 font-mono text-[11px]">{tech}</span>)}</div>
            </div>
          </motion.article>
        </AnimatePresence>
        <blockquote className="mt-5 border-t border-border-subtle pt-5"><p className="text-sm font-medium text-text-primary">{activeProject.quote}</p><footer className="mt-2 font-mono text-xs text-text-muted">{activeProject.category} Architecture Target</footer></blockquote>
      </div>
      <div className="mt-16 rounded-2xl border border-border-subtle bg-bg-secondary p-8 sm:flex sm:items-center sm:justify-between">
        <div><h2 className="text-xl font-bold sm:text-2xl">Become our first featured case study</h2><p className="mt-1.5 text-sm text-text-secondary">Early clients get our full engineering attention.</p></div>
        <Button to="/start-project" size="lg" className="mt-6 sm:mt-0">Let&apos;s talk<ArrowRight className="h-4 w-4" /></Button>
      </div>
    </Section>
  );
}
