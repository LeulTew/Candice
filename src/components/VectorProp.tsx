interface VectorPropProps {
  variant: 'kpi-chart' | 'uno-card' | 'heart-pulse';
}

export function VectorProp({ variant }: VectorPropProps) {
  if (variant === 'heart-pulse') {
    return (
      <svg viewBox="0 0 260 160" className="w-56 sm:w-72 h-auto drop-shadow-xl" aria-hidden="true">
        <path
          d="M130 138 C130 138 38 86 38 44 C38 22 56 8 78 8 C96 8 112 18 130 36 C148 18 164 8 182 8 C204 8 222 22 222 44 C222 86 130 138 130 138 Z"
          fill="none"
          stroke="#fb7185"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <polyline
          points="16,82 78,82 94,54 110,108 128,40 144,96 158,82 244,82"
          fill="none"
          stroke="#fda4af"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 'uno-card') {
    return (
      <svg viewBox="0 0 200 280" className="w-40 sm:w-48 h-auto animate-float-slow drop-shadow-2xl" aria-hidden="true">
        <rect x="10" y="10" width="180" height="260" rx="22" fill="#0f0f14" stroke="#f43f5e" strokeWidth="5" />
        <ellipse cx="100" cy="140" rx="68" ry="102" transform="rotate(-22 100 140)" fill="#f43f5e" fillOpacity="0.18" stroke="#fb7185" strokeWidth="3" />
        <path
          d="M72 115 L128 115 L112 96 M128 165 L72 165 L88 184"
          fill="none"
          stroke="#ffffff"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 180" className="w-64 sm:w-80 h-auto drop-shadow-xl" aria-hidden="true">
      <rect x="16" y="16" width="288" height="148" rx="14" fill="#0b1220" fillOpacity="0.72" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="2" />
      <rect x="44" y="108" width="34" height="36" rx="4" fill="#38bdf8" fillOpacity="0.45" />
      <rect x="98" y="84" width="34" height="60" rx="4" fill="#38bdf8" fillOpacity="0.7" />
      <rect x="152" y="54" width="34" height="90" rx="4" fill="#38bdf8" />
      <rect x="206" y="36" width="34" height="108" rx="4" fill="#34d399" />
      <polyline
        points="61,98 115,74 169,46 223,28"
        fill="none"
        stroke="#f8fafc"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
