import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-r from-brand-primary to-brand-bright text-[#111419] font-semibold shadow-sm hover:shadow-cyan-glow focus-visible:shadow-cyan-focus',
  secondary:
    'border border-border-subtle bg-bg-card text-text-primary hover:border-brand-accessible hover:bg-bg-elevated',
  outline:
    'border border-border-cyan bg-transparent text-brand-accessible hover:bg-brand-primary/10',
  ghost:
    'bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-elevated/60',
};

const SIZE_CLASSES = {
  sm: 'min-h-[44px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-base',
  lg: 'min-h-[48px] px-6 py-3 text-base max-sm:min-h-[44px] max-sm:px-4 max-sm:py-2.5 max-sm:text-sm',
};

export const Button = forwardRef(function Button(
  {
    children,
    to,
    href,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    className = '',
    type = 'button',
    ...props
  },
  ref
) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60';
  const classes = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`;

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={classes}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
});
