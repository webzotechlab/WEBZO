export function Badge({ children, variant = 'default', className = '' }) {
  const styles =
    variant === 'cyan'
      ? 'border-border-cyan bg-brand-primary/10 text-brand-accessible'
      : variant === 'concept'
      ? 'border-border-cyan bg-bg-elevated text-brand-accessible'
      : 'border-border-subtle bg-bg-elevated text-text-secondary';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
