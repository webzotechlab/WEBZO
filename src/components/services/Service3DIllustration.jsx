import { useReducedMotion } from 'framer-motion';

function FloatingOrbs({ prefersReducedMotion }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-3 top-4 h-3 w-3 rounded-full bg-gradient-to-br from-brand-bright to-brand-dark shadow-[0_2px_6px_rgba(9,202,219,0.28)] ${
          prefersReducedMotion ? '' : 'animate-float-gpu-slow'
        }`}
      />
      <span
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { animationDelay: '0.6s' }}
        className={`pointer-events-none absolute bottom-5 right-3 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-brand-soft to-brand-primary opacity-80 shadow-[0_2px_6px_rgba(50,229,242,0.24)] ${
          prefersReducedMotion ? '' : 'animate-float-gpu-slow'
        }`}
      />
    </>
  );
}

/**
 * Layered 3D-styled SVG illustrations for the 6 service cards.
 */
export function Service3DIllustration({ type }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex h-44 w-full items-center justify-center sm:h-48">
      {/* Soft radial cyan glow behind 3D object (pure gradient, zero blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(9, 202, 219, 0.2) 0%, rgba(9, 202, 219, 0) 68%)',
        }}
      />

      <FloatingOrbs prefersReducedMotion={prefersReducedMotion} />

      <div
        className={`relative z-10 h-full w-full max-w-[200px] ${
          prefersReducedMotion ? '' : 'animate-float-gpu'
        }`}
      >
        {type === 'web' && (
          <svg viewBox="0 0 220 190" className="h-full w-full drop-shadow-[0_6px_10px_rgba(8,127,140,0.10)]" aria-hidden="true">
            <defs>
              <linearGradient id="laptop-screen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f2537" />
                <stop offset="100%" stopColor="#091521" />
              </linearGradient>
              <linearGradient id="laptop-bezel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#087f8c" />
              </linearGradient>
              <linearGradient id="laptop-base" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
              <linearGradient id="cloud-mini" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#75f0f5" />
                <stop offset="100%" stopColor="#09cadb" />
              </linearGradient>
            </defs>
            {/* Base shadow */}
            <ellipse cx="110" cy="162" rx="68" ry="11" fill="#09cadb" fillOpacity="0.18" />
            {/* Laptop screen */}
            <rect x="46" y="34" width="128" height="84" rx="10" fill="url(#laptop-bezel)" />
            <rect x="51" y="39" width="118" height="74" rx="7" fill="url(#laptop-screen)" />
            {/* Code symbol */}
            <text
              x="110"
              y="84"
              textAnchor="middle"
              fill="#32e5f2"
              fontSize="26"
              fontWeight="700"
              fontFamily="monospace"
            >
              {'</>'}
            </text>
            {/* Laptop keyboard deck */}
            <polygon points="46,118 174,118 194,148 26,148" fill="url(#laptop-base)" />
            <polygon points="56,123 164,123 174,137 46,137" fill="#1e293b" fillOpacity="0.22" />
            <rect x="26" y="148" width="168" height="6" rx="3" fill="#64748b" />
            {/* Floating cloud badge */}
            <path
              d="M156 132h28a10 10 0 0 0 1-20 14 14 0 0 0-27-3 11 11 0 0 0-2 23z"
              fill="url(#cloud-mini)"
            />
          </svg>
        )}

        {type === 'mobile' && (
          <svg viewBox="0 0 220 190" className="h-full w-full drop-shadow-[0_6px_10px_rgba(8,127,140,0.10)]" aria-hidden="true">
            <defs>
              <linearGradient id="phone-body-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="phone-screen-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#087f8c" />
              </linearGradient>
              <linearGradient id="phone-screen-2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#111827" />
                <stop offset="100%" stopColor="#134e4a" />
              </linearGradient>
            </defs>
            <ellipse cx="110" cy="166" rx="64" ry="10" fill="#09cadb" fillOpacity="0.18" />
            {/* Back phone */}
            <g transform="rotate(-8 84 96)">
              <rect x="46" y="30" width="68" height="122" rx="14" fill="url(#phone-body-1)" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.5" />
              <rect x="52" y="38" width="56" height="106" rx="10" fill="url(#phone-screen-1)" />
              <rect x="70" y="42" width="20" height="4" rx="2" fill="#0f172a" fillOpacity="0.5" />
              <circle cx="80" cy="82" r="14" fill="#ffffff" fillOpacity="0.22" />
              <rect x="62" y="106" width="36" height="6" rx="3" fill="#ffffff" fillOpacity="0.55" />
              <rect x="68" y="118" width="24" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.35" />
            </g>
            {/* Front phone */}
            <g transform="rotate(7 136 102)">
              <rect x="104" y="38" width="70" height="124" rx="14" fill="url(#phone-body-1)" stroke="#32e5f2" strokeOpacity="0.65" strokeWidth="1.5" />
              <rect x="110" y="46" width="58" height="108" rx="10" fill="url(#phone-screen-2)" />
              <rect x="129" y="50" width="20" height="4" rx="2" fill="#32e5f2" fillOpacity="0.5" />
              <rect x="120" y="68" width="38" height="24" rx="6" fill="#09cadb" fillOpacity="0.35" stroke="#32e5f2" strokeWidth="1" />
              <rect x="120" y="102" width="38" height="8" rx="4" fill="#22c55e" fillOpacity="0.8" />
              <rect x="120" y="118" width="26" height="6" rx="3" fill="#94a3b8" fillOpacity="0.45" />
            </g>
          </svg>
        )}

        {type === 'ai' && (
          <svg viewBox="0 0 220 190" className="h-full w-full drop-shadow-[0_6px_10px_rgba(8,127,140,0.10)]" aria-hidden="true">
            <defs>
              <linearGradient id="robot-shell" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="65%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
              <linearGradient id="robot-visor" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#082f49" />
              </linearGradient>
              <linearGradient id="robot-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#32e5f2" />
                <stop offset="100%" stopColor="#09cadb" />
              </linearGradient>
            </defs>
            <ellipse cx="115" cy="166" rx="56" ry="9" fill="#09cadb" fillOpacity="0.2" />
            {/* Antenna */}
            <line x1="115" y1="26" x2="115" y2="42" stroke="#087f8c" strokeWidth="4" strokeLinecap="round" />
            <circle cx="115" cy="22" r="7" fill="url(#robot-glow)" />
            {/* Head */}
            <rect x="73" y="42" width="84" height="62" rx="26" fill="url(#robot-shell)" />
            {/* Side ears */}
            <rect x="64" y="62" width="11" height="22" rx="5" fill="#09cadb" />
            <rect x="155" y="62" width="11" height="22" rx="5" fill="#09cadb" />
            {/* Visor */}
            <rect x="84" y="54" width="62" height="36" rx="14" fill="url(#robot-visor)" />
            {/* Glowing eyes */}
            <circle cx="102" cy="72" r="6" fill="#32e5f2" />
            <circle cx="128" cy="72" r="6" fill="#32e5f2" />
            <circle cx="104" cy="70" r="2" fill="#ffffff" />
            <circle cx="130" cy="70" r="2" fill="#ffffff" />
            {/* Torso */}
            <rect x="82" y="110" width="66" height="44" rx="18" fill="url(#robot-shell)" />
            <rect x="98" y="122" width="34" height="16" rx="8" fill="url(#robot-glow)" fillOpacity="0.85" />
            {/* Floating AI chip */}
            <rect x="30" y="88" width="32" height="26" rx="8" fill="#0f172a" stroke="#32e5f2" strokeWidth="1.5" />
            <text x="46" y="106" textAnchor="middle" fill="#32e5f2" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              AI
            </text>
          </svg>
        )}

        {type === 'cloud' && (
          <svg viewBox="0 0 220 190" className="h-full w-full drop-shadow-[0_6px_10px_rgba(8,127,140,0.10)]" aria-hidden="true">
            <defs>
              <linearGradient id="cloud-3d" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#75f0f5" />
                <stop offset="55%" stopColor="#09cadb" />
                <stop offset="100%" stopColor="#087f8c" />
              </linearGradient>
              <linearGradient id="server-3d" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0f2537" />
                <stop offset="100%" stopColor="#1e3a5f" />
              </linearGradient>
            </defs>
            <ellipse cx="110" cy="166" rx="64" ry="10" fill="#09cadb" fillOpacity="0.2" />
            {/* 3D Cloud */}
            <path
              d="M66 104h88a22 22 0 0 0 3-44 32 32 0 0 0-61-8 24 24 0 0 0-30 52z"
              fill="url(#cloud-3d)"
            />
            {/* Upward sync arrows */}
            <path d="M96 86 V64 M96 64 L88 72 M96 64 L104 72" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M124 86 V64 M124 64 L116 72 M124 64 L132 72" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            {/* Stacked server racks */}
            <rect x="58" y="114" width="104" height="18" rx="6" fill="url(#server-3d)" stroke="#32e5f2" strokeOpacity="0.45" />
            <rect x="58" y="137" width="104" height="18" rx="6" fill="url(#server-3d)" stroke="#32e5f2" strokeOpacity="0.35" />
            <circle cx="72" cy="123" r="3" fill="#22c55e" />
            <circle cx="82" cy="123" r="3" fill="#32e5f2" />
            <circle cx="72" cy="146" r="3" fill="#22c55e" />
            <circle cx="82" cy="146" r="3" fill="#32e5f2" />
            <rect x="122" y="121" width="28" height="4" rx="2" fill="#38bdf8" fillOpacity="0.5" />
            <rect x="122" y="144" width="28" height="4" rx="2" fill="#38bdf8" fillOpacity="0.5" />
          </svg>
        )}

        {type === 'design' && (
          <svg viewBox="0 0 220 190" className="h-full w-full drop-shadow-[0_6px_10px_rgba(8,127,140,0.10)]" aria-hidden="true">
            <defs>
              <linearGradient id="canvas-3d" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#dbeafe" />
              </linearGradient>
              <linearGradient id="stylus-3d" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#087f8c" />
              </linearGradient>
            </defs>
            <ellipse cx="110" cy="164" rx="62" ry="10" fill="#09cadb" fillOpacity="0.18" />
            {/* Tilted UI canvas */}
            <g transform="rotate(-6 106 94)">
              <rect x="44" y="34" width="124" height="106" rx="14" fill="url(#canvas-3d)" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.5" />
              <rect x="44" y="34" width="124" height="22" rx="14" fill="#09cadb" fillOpacity="0.22" />
              <circle cx="58" cy="45" r="3.5" fill="#087f8c" />
              <circle cx="70" cy="45" r="3.5" fill="#09cadb" />
              <circle cx="82" cy="45" r="3.5" fill="#75f0f5" />
              <rect x="58" y="68" width="46" height="42" rx="8" fill="#09cadb" fillOpacity="0.25" stroke="#09cadb" strokeOpacity="0.5" />
              <rect x="112" y="68" width="42" height="12" rx="4" fill="#0f172a" fillOpacity="0.25" />
              <rect x="112" y="88" width="34" height="8" rx="4" fill="#0f172a" fillOpacity="0.16" />
              <rect x="112" y="106" width="42" height="18" rx="6" fill="#09cadb" />
            </g>
            {/* Floating stylus pen */}
            <g transform="rotate(34 152 106)">
              <rect x="142" y="64" width="14" height="68" rx="7" fill="url(#stylus-3d)" />
              <polygon points="142,132 156,132 149,146" fill="#32e5f2" />
            </g>
          </svg>
        )}

        {type === 'security' && (
          <svg viewBox="0 0 220 190" className="h-full w-full drop-shadow-[0_6px_10px_rgba(8,127,140,0.10)]" aria-hidden="true">
            <defs>
              <linearGradient id="shield-3d" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#75f0f5" />
                <stop offset="45%" stopColor="#09cadb" />
                <stop offset="100%" stopColor="#087f8c" />
              </linearGradient>
              <linearGradient id="shield-inner" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0f2537" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#087f8c" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            <ellipse cx="110" cy="166" rx="56" ry="9" fill="#09cadb" fillOpacity="0.2" />
            {/* Orbital ring */}
            <ellipse cx="110" cy="146" rx="52" ry="12" fill="none" stroke="#32e5f2" strokeOpacity="0.4" strokeWidth="2" />
            {/* Shield */}
            <path
              d="M110 24 L164 46 V92 C164 128 140 150 110 160 C80 150 56 128 56 92 V46 L110 24 Z"
              fill="url(#shield-3d)"
            />
            <path
              d="M110 34 L154 52 V92 C154 122 134 140 110 149 C86 140 66 122 66 92 V52 L110 34 Z"
              fill="url(#shield-inner)"
            />
            {/* Padlock */}
            <path
              d="M97 82 V72 A13 13 0 0 1 123 72 V82"
              fill="none"
              stroke="#ffffff"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <rect x="90" y="82" width="40" height="32" rx="8" fill="#ffffff" />
            <circle cx="110" cy="96" r="4" fill="#087f8c" />
            <rect x="108.5" y="98" width="3" height="8" rx="1.5" fill="#087f8c" />
          </svg>
        )}
      </div>
    </div>
  );
}
