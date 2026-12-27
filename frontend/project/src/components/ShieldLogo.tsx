interface ShieldLogoProps {
  className?: string;
}

export function ShieldLogo({ className = 'h-9 w-9' }: ShieldLogoProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="ScamShield logo">
      <path
        d="M32 4 L54 12 V31 C54 46 44.5 55.5 32 60.5 C19.5 55.5 10 46 10 31 V12 Z"
        fill="#090D10"
        stroke="#E6BD35"
        strokeWidth="2.5"
      />
      <path
        d="M32 10 L48 16 V31 C48 42.5 40.8 50.2 32 54.5 C23.2 50.2 16 42.5 16 31 V16 Z"
        fill="none"
        stroke="#1B242E"
        strokeWidth="1"
      />
      <circle cx="30" cy="30" r="8" fill="none" stroke="#12BFC0" strokeWidth="2.5" />
      <circle cx="27" cy="27" r="2" fill="#12BFC0" opacity="0.7" />
      <line x1="35.5" y1="35.5" x2="44" y2="44" stroke="#12BFC0" strokeWidth="3" strokeLinecap="round" />
      <line x1="18" y1="21" x2="22" y2="21" stroke="#E6BD35" strokeWidth="1.6" />
      <line x1="18" y1="39" x2="21" y2="39" stroke="#E6BD35" strokeWidth="1.6" />
      <line x1="43" y1="21" x2="46" y2="21" stroke="#E6BD35" strokeWidth="1.6" />
      <circle cx="30" cy="47" r="1.4" fill="#12BFC0" />
      <circle cx="36" cy="49" r="1.4" fill="#E6BD35" />
      <path d="M30 47 L36 49" stroke="#1B242E" strokeWidth="1" />
    </svg>
  );
}
