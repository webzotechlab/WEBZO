import { siteConfig } from '../../data/siteConfig';

export function LogoMark({ className = '', showMobileLogo = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="16"
          cy="16"
          r="12"
          stroke="var(--brand-accessible)"
          strokeWidth="2.5"
        />
        <circle cx="11.5" cy="11.5" r="3" fill="var(--brand-accessible)" />
      </svg>

      {siteConfig.logoUrl ? (
        showMobileLogo ? (
          <img
            src={siteConfig.logoUrl}
            alt={siteConfig.companyName}
            className="h-[14px] w-auto max-w-[96px] object-contain dark:brightness-0 dark:invert sm:h-[18px] sm:max-w-none"
          />
        ) : (
          <>
            <span className="text-base font-extrabold uppercase tracking-[0.14em] text-text-primary sm:hidden">
              {siteConfig.companyName}
            </span>
            <img
              src={siteConfig.logoUrl}
              alt={siteConfig.companyName}
              className="hidden h-[18px] w-auto object-contain dark:brightness-0 dark:invert sm:inline"
            />
          </>
        )
      ) : (
        <span className="text-base font-extrabold uppercase tracking-[0.14em] text-text-primary sm:text-lg">
          {siteConfig.companyName}
        </span>
      )}
    </span>
  );
}
