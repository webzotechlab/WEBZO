import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { CountUp } from '../animations/CountUp';

function ProjectIllustration({ type }) {
  if (type === 'ecommerce') {
    return (
      <svg viewBox="0 0 360 240" className="h-full w-full" aria-hidden="true">
        <rect width="360" height="240" fill="var(--bg-secondary)" />
        <rect x="28" y="24" width="304" height="192" rx="12" fill="var(--bg-card)" stroke="var(--border-subtle)" />
        <rect x="48" y="46" width="120" height="148" rx="8" fill="var(--bg-elevated)" />
        <circle cx="108" cy="108" r="28" fill="var(--brand-primary)" fillOpacity="0.18" stroke="var(--brand-accessible)" strokeWidth="2" />
        <rect x="188" y="54" width="120" height="16" rx="4" fill="var(--brand-accessible)" fillOpacity="0.25" />
        <rect x="188" y="84" width="90" height="10" rx="4" fill="var(--border-subtle)" />
        <rect x="188" y="104" width="110" height="10" rx="4" fill="var(--border-subtle)" />
        <rect x="188" y="146" width="116" height="36" rx="8" fill="var(--brand-primary)" />
      </svg>
    );
  }

  if (type === 'saas') {
    return (
      <svg viewBox="0 0 360 240" className="h-full w-full" aria-hidden="true">
        <rect width="360" height="240" fill="var(--bg-secondary)" />
        <rect x="24" y="24" width="312" height="192" rx="12" fill="var(--bg-card)" stroke="var(--border-subtle)" />
        <path d="M52 162 L116 124 L178 138 L242 86 L306 66" fill="none" stroke="var(--brand-accessible)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="116" cy="124" r="5" fill="var(--brand-primary)" />
        <circle cx="178" cy="138" r="5" fill="var(--brand-primary)" />
        <circle cx="242" cy="86" r="5" fill="var(--brand-primary)" />
        <circle cx="306" cy="66" r="6" fill="var(--brand-bright)" />
        <rect x="48" y="44" width="90" height="12" rx="4" fill="var(--border-subtle)" />
        <rect x="48" y="182" width="264" height="14" rx="4" fill="var(--bg-elevated)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 240" className="h-full w-full" aria-hidden="true">
      <rect width="360" height="240" fill="var(--bg-secondary)" />
      <rect x="32" y="28" width="140" height="184" rx="10" fill="var(--bg-card)" stroke="var(--border-subtle)" />
      <rect x="50" y="50" width="104" height="12" rx="4" fill="var(--border-subtle)" />
      <rect x="50" y="74" width="82" height="10" rx="4" fill="var(--border-subtle)" />
      <rect x="50" y="96" width="96" height="10" rx="4" fill="var(--border-subtle)" />
      <rect x="50" y="138" width="104" height="44" rx="6" fill="var(--brand-primary)" fillOpacity="0.15" stroke="var(--brand-accessible)" />
      <path d="M180 120 H212" stroke="var(--brand-accessible)" strokeWidth="2.5" strokeDasharray="4 4" />
      <rect x="218" y="54" width="110" height="132" rx="10" fill="var(--bg-elevated)" stroke="var(--border-cyan)" />
      <circle cx="273" cy="100" r="18" fill="var(--brand-primary)" fillOpacity="0.2" stroke="var(--brand-accessible)" strokeWidth="2" />
      <rect x="238" y="138" width="70" height="10" rx="4" fill="var(--brand-accessible)" fillOpacity="0.4" />
      <rect x="248" y="156" width="50" height="8" rx="4" fill="var(--border-subtle)" />
    </svg>
  );
}

export function ProjectCard({ project, index = 0 }) {
  return (
    <Card
      enableTilt
      className="group flex h-full flex-col overflow-hidden hover:border-border-cyan hover:shadow-card-elevated"
    >
      {/* 3:2 Preview Visual */}
      <div className="relative aspect-[3/2] w-full overflow-hidden border-b border-border-subtle bg-bg-secondary">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <ProjectIllustration type={project.previewType} />
        </div>
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {project.isConcept && <Badge variant="concept">Concept Project</Badge>}
          <Badge>{project.category}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="text-xl font-bold text-text-primary">{project.title}</h3>

          <div className="mt-4 space-y-3 text-sm">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                Problem
              </p>
              <p className="mt-1 leading-relaxed text-text-secondary">{project.problem}</p>
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                Approach
              </p>
              <p className="mt-1 leading-relaxed text-text-secondary">{project.approach}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-border-subtle pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
              {project.targetLabel}
            </span>
            <span className="font-mono text-base font-bold text-brand-accessible">
              <CountUp
                end={project.targetNumber}
                decimals={project.targetDecimals}
                delay={200 + index * 160}
                prefix={project.targetPrefix}
                suffix={project.targetSuffix}
              />
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border-subtle bg-bg-secondary px-2 py-0.5 font-mono text-[11px] text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
