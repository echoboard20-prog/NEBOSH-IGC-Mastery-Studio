import type { SafetySignItem } from '../types';

export function SafetySignGraphic({
  category,
  className = 'h-20 w-20',
}: {
  category: SafetySignItem['category'];
  className?: string;
}) {
  if (category === 'Prohibition') {
    return (
      <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Prohibition safety sign: red circle with diagonal bar">
        <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke="#DC2626" strokeWidth="10" />
        {/* Flame / smoke simple pictogram */}
        <path
          d="M54 34 C58 41, 61 46, 61 52 C61 60, 55 66, 48 66 C41 66, 36 61, 36 53 C36 47, 40 42, 43 38 C43 44, 46 46, 48 44 C49 40, 51 36, 54 34 Z"
          fill="#0F172A"
        />
        <line x1="21" y1="21" x2="79" y2="79" stroke="#DC2626" strokeWidth="9" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === 'Mandatory') {
    return (
      <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Mandatory safety sign: solid blue circle">
        <circle cx="50" cy="50" r="46" fill="#0284C7" />
        {/* Safety helmet pictogram */}
        <path
          d="M27 56 C27 40, 37 31, 50 31 C63 31, 73 40, 73 56 Z"
          fill="#FFFFFF"
        />
        <rect x="46" y="28" width="8" height="14" rx="2" fill="#FFFFFF" />
        <rect x="22" y="55" width="56" height="6" rx="3" fill="#FFFFFF" />
        <path d="M35 61 C35 70, 42 75, 50 75 C58 75, 65 70, 65 61" fill="none" stroke="#FFFFFF" strokeWidth="4" />
      </svg>
    );
  }

  if (category === 'Warning') {
    return (
      <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Warning safety sign: yellow equilateral triangle">
        <polygon
          points="50,10 92,86 8,86"
          fill="#FACC15"
          stroke="#0F172A"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <rect x="46" y="34" width="8" height="28" rx="4" fill="#0F172A" />
        <circle cx="50" cy="72" r="5" fill="#0F172A" />
      </svg>
    );
  }

  if (category === 'Safe Condition') {
    return (
      <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Safe condition safety sign: green square with white cross">
        <rect x="8" y="8" width="84" height="84" rx="8" fill="#16A34A" />
        <rect x="41" y="22" width="18" height="56" rx="2" fill="#FFFFFF" />
        <rect x="22" y="41" width="56" height="18" rx="2" fill="#FFFFFF" />
      </svg>
    );
  }

  // Fire Equipment
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Fire equipment safety sign: red square with flame pictogram">
      <rect x="8" y="8" width="84" height="84" rx="8" fill="#DC2626" />
      <rect x="38" y="36" width="24" height="40" rx="5" fill="#FFFFFF" />
      <rect x="45" y="25" width="10" height="11" rx="2" fill="#FFFFFF" />
      <path d="M55 27 L72 22" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 26 L30 34" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <path d="M42 50 H58" stroke="#DC2626" strokeWidth="4" />
    </svg>
  );
}
