export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`mb-10 sm:mb-12 ${
        isCentered
          ? 'mx-auto max-w-2xl text-center'
          : 'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'
      } ${className}`}
    >
      <div className={isCentered ? '' : 'max-w-2xl'}>
        {eyebrow && (
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-brand-accessible">
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className="text-display-md font-bold tracking-tight text-text-primary"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base leading-relaxed text-text-secondary sm:text-lg">
            {description}
          </p>
        )}
      </div>
      {action && !isCentered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
