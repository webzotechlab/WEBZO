const BRAND_COLORS = {
  React: '#61DAFB',
  'Next.js': '#A6B2BD',
  TypeScript: '#3178C6',
  'Node.js': '#5FA04E',
  Python: '#3776AB',
  FastAPI: '#009688',
  MongoDB: '#47A248',
  Redis: '#FF4438',
  GraphQL: '#E10098',
  AWS: '#FF9900',
  Docker: '#2496ED',
  Kubernetes: '#326CE5',
  Terraform: '#844FBA',
  'GitHub Actions': '#2088FF',
  Flutter: '#54C5F8',
  'React Native': '#61DAFB',
};

export function getTechBrandColor(name) {
  return BRAND_COLORS[name] || '#09cadb';
}

export function TechLogo({ name, className = 'h-7 w-7' }) {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="#61DAFB" strokeWidth="1.7" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            stroke="#61DAFB"
            strokeWidth="1.7"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            stroke="#61DAFB"
            strokeWidth="1.7"
            transform="rotate(120 16 16)"
          />
        </svg>
      );

    case 'Next.js':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="currentColor" className="text-text-primary" />
          <path
            d="M11.2 21.5V10.5L22.2 24.4"
            stroke="var(--bg-main)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.8 10.5V18"
            stroke="var(--bg-main)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'TypeScript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
          <path
            d="M8.5 15.2H15.5M12 15.2V24.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M23.5 16.5C22.8 15.6 21.6 15.1 20.3 15.1C18.5 15.1 17.3 16 17.3 17.4C17.3 18.8 18.4 19.4 20.5 19.9C22.5 20.4 23.8 21 23.8 22.6C23.8 24.2 22.3 25 20.3 25C18.7 25 17.4 24.4 16.6 23.3"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Node.js':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3L27.5 9.6V22.4L16 29L4.5 22.4V9.6L16 3Z"
            fill="#5FA04E"
            fillOpacity="0.16"
            stroke="#5FA04E"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 19.5V12.5L19.5 19.5V12.5"
            stroke="#5FA04E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.8 4C11.2 4 11.5 6 11.5 6V8.5H16V9.5H9.6C9.6 9.5 6 9.1 6 14.2C6 19.3 9.1 19.1 9.1 19.1H11V16.6C11 16.6 10.9 13.5 14 13.5H18.5C18.5 13.5 21 13.5 21 11V6.8C21 6.8 21.4 4 15.8 4Z"
            fill="#3776AB"
          />
          <circle cx="13.5" cy="6.6" r="1" fill="#FFFFFF" />
          <path
            d="M16.2 28C20.8 28 20.5 26 20.5 26V23.5H16V22.5H22.4C22.4 22.5 26 22.9 26 17.8C26 12.7 22.9 12.9 22.9 12.9H21V15.4C21 15.4 21.1 18.5 18 18.5H13.5C13.5 18.5 11 18.5 11 21V25.2C11 25.2 10.6 28 16.2 28Z"
            fill="#FFD43B"
          />
          <circle cx="18.5" cy="25.4" r="1" fill="#111419" />
        </svg>
      );

    case 'FastAPI':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#009688" />
          <path
            d="M17.5 7.5L10.5 17.5H15.8L14.5 24.5L21.5 14.5H16.2L17.5 7.5Z"
            fill="#FFFFFF"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'MongoDB':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3.5C16 3.5 22.8 10.2 22.8 17.4C22.8 22.5 19.2 25.8 16 27.2C12.8 25.8 9.2 22.5 9.2 17.4C9.2 10.2 16 3.5 16 3.5Z"
            fill="#47A248"
          />
          <path d="M16 7V29" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.85" />
        </svg>
      );

    case 'Redis':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 5L27 10L16 15L5 10L16 5Z" fill="#FF4438" />
          <path d="M5 15.5L16 20.5L27 15.5" stroke="#FF4438" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 21L16 26L27 21" stroke="#D82C20" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'GraphQL':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon
            points="16,4.5 26,10.2 26,21.8 16,27.5 6,21.8 6,10.2"
            stroke="#E10098"
            strokeWidth="1.8"
            fill="none"
          />
          <polygon
            points="16,4.5 26,21.8 6,21.8"
            stroke="#E10098"
            strokeWidth="1.6"
            fill="none"
          />
          <circle cx="16" cy="4.5" r="2.2" fill="#E10098" />
          <circle cx="26" cy="10.2" r="2.2" fill="#E10098" />
          <circle cx="26" cy="21.8" r="2.2" fill="#E10098" />
          <circle cx="16" cy="27.5" r="2.2" fill="#E10098" />
          <circle cx="6" cy="21.8" r="2.2" fill="#E10098" />
          <circle cx="6" cy="10.2" r="2.2" fill="#E10098" />
        </svg>
      );

    case 'AWS':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 18.5C6.5 18.5 5 17 5 15.1C5 13.4 6.2 12 7.8 11.7C8.4 8.7 11 6.5 14.2 6.5C17.4 6.5 20.1 8.8 20.6 11.9C20.9 11.8 21.3 11.8 21.6 11.8C24.3 11.8 26.5 14 26.5 16.7C26.5 17.4 26.3 18 26 18.5"
            stroke="currentColor"
            className="text-text-primary"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M7 22.5C11.8 25.8 19.6 26 25.5 22"
            stroke="#FF9900"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M23 21.2L26.2 21.6L25 24.7"
            stroke="#FF9900"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Docker':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="13" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="11.5" y="13" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="16" y="13" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="11.5" y="9" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="16" y="9" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <path
            d="M4.5 18C4.5 18 5.2 24.5 14.5 24.5C22.2 24.5 25.8 19.8 26.8 17.5C27.8 17.5 29.2 17 29.8 15.5C28.8 14.8 27.2 14.8 26.4 15.2C26.2 13.8 25 12.8 24.5 12.5C23.8 13.6 23.6 15.2 24 16.5C22.6 17.4 20.5 17.6 19.5 17.6H4.5V18Z"
            fill="#2496ED"
          />
        </svg>
      );

    case 'Kubernetes':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon
            points="16,3.5 25.8,8.2 28.2,18.8 21.4,27.3 10.6,27.3 3.8,18.8 6.2,8.2"
            fill="#326CE5"
          />
          <circle cx="16" cy="16" r="4.5" stroke="#FFFFFF" strokeWidth="1.8" />
          <path
            d="M16 7.5V11.5M16 20.5V24.5M8.8 12L12.2 14M19.8 18L23.2 20M23.2 12L19.8 14M12.2 18L8.8 20"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Terraform':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="5,5 12.5,9.3 12.5,17.8 5,13.5" fill="#844FBA" />
          <polygon points="14,9.8 21.5,14.1 21.5,22.6 14,18.3" fill="#844FBA" />
          <polygon points="14,19.8 21.5,24.1 21.5,29 14,24.7" fill="#844FBA" fillOpacity="0.75" />
          <polygon points="23,14.1 30.5,9.8 30.5,18.3 23,22.6" fill="#5C4EE5" />
        </svg>
      );

    case 'GitHub Actions':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="#2088FF" strokeWidth="2" fill="#2088FF" fillOpacity="0.12" />
          <polygon points="13.5,11 22,16 13.5,21" fill="#2088FF" />
        </svg>
      );

    case 'Flutter':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="18,4 7,15 10.5,18.5 25,4" fill="#54C5F8" />
          <polygon points="18,14.5 12,20.5 15.5,24 25,14.5" fill="#54C5F8" />
          <polygon points="12,20.5 15.5,24 19.5,28 25,28 19,22" fill="#02569B" />
        </svg>
      );

    case 'React Native':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="9.5" y="4" width="13" height="24" rx="2.5" stroke="#61DAFB" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="2" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="7.5" ry="3.2" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(35 16 16)" />
          <ellipse cx="16" cy="16" rx="7.5" ry="3.2" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(-35 16 16)" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="10" stroke="#09cadb" strokeWidth="2" />
        </svg>
      );
  }
}
