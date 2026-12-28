import { Container } from './Container';

export function TopProgressBar() {
  return (
    <div
      className="fixed left-0 right-0 top-0 z-50 h-0.5 overflow-hidden bg-bg-secondary"
      role="progressbar"
      aria-label="Loading page"
      aria-valuetext="Loading"
    >
      <div className="h-full w-1/2 animate-pulse bg-gradient-to-r from-brand-primary via-brand-bright to-brand-primary" />
    </div>
  );
}

export function ServiceCardSkeleton() {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-card p-6">
      <div>
        <div className="h-11 w-11 animate-pulse rounded-xl bg-bg-elevated" />
        <div className="mt-5 h-6 w-2/3 animate-pulse rounded bg-bg-elevated" />
        <div className="mt-3 space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-bg-elevated" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-bg-elevated" />
        </div>
      </div>
      <div className="mt-6 h-5 w-28 animate-pulse rounded bg-bg-elevated" />
    </div>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-card">
      <div className="aspect-[3/2] w-full animate-pulse bg-bg-elevated" />
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex gap-2">
            <div className="h-5 w-24 animate-pulse rounded-full bg-bg-elevated" />
            <div className="h-5 w-16 animate-pulse rounded-full bg-bg-elevated" />
          </div>
          <div className="mt-4 h-6 w-3/4 animate-pulse rounded bg-bg-elevated" />
          <div className="mt-3 space-y-2">
            <div className="h-4 w-full animate-pulse rounded bg-bg-elevated" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-bg-elevated" />
          </div>
        </div>
        <div className="mt-6 h-8 w-1/2 animate-pulse rounded bg-bg-elevated" />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <>
      <TopProgressBar />
      <div className="py-24">
        <Container>
          <div className="max-w-2xl space-y-4">
            <div className="h-4 w-32 animate-pulse rounded bg-bg-elevated" />
            <div className="h-12 w-3/4 animate-pulse rounded bg-bg-elevated" />
            <div className="h-5 w-full animate-pulse rounded bg-bg-elevated" />
            <div className="h-5 w-2/3 animate-pulse rounded bg-bg-elevated" />
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ServiceCardSkeleton />
            <ServiceCardSkeleton />
            <ServiceCardSkeleton />
          </div>
        </Container>
      </div>
    </>
  );
}
