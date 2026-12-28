import { Container } from './Container';

export function Section({
  id,
  children,
  className = '',
  containerClassName = '',
  variant = 'default',
  ariaLabelledBy,
}) {
  const bgClass =
    variant === 'secondary'
      ? 'bg-bg-secondary'
      : variant === 'transparent'
      ? 'bg-transparent'
      : 'bg-bg-main';

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`py-16 sm:py-20 lg:py-24 ${bgClass} ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
