interface ShopBridgeLogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export default function ShopBridgeLogo({ className = '', size = 'md' }: ShopBridgeLogoProps) {
  const dim = size === 'sm' ? 34 : 40;

  return (
    <span
      className={`group inline-flex items-center justify-center shrink-0 ${className}`}
    >
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="sbLuxuryBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1A2B4B" />
            <stop offset="100%" stopColor="#080E1B" />
          </linearGradient>
          <linearGradient id="sbLuxuryGold" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F6E2A8" />
            <stop offset="50%" stopColor="#D6B36A" />
            <stop offset="100%" stopColor="#9B752E" />
          </linearGradient>
        </defs>

        {/* Outer Luxury Beveled Crest */}
        <rect width="64" height="64" rx="16" fill="url(#sbLuxuryBg)" />
        <rect
          x="1.5"
          y="1.5"
          width="61"
          height="61"
          rx="14.5"
          stroke="url(#sbLuxuryGold)"
          strokeOpacity="0.6"
          strokeWidth="1.75"
        />

        {/* Inner Architectural Hexagon */}
        <path
          d="M32 10L51 21V43L32 54L13 43V21L32 10Z"
          stroke="url(#sbLuxuryGold)"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />

        {/* Sculptural H / Bridge Monogram */}
        <path
          d="M22 22V42M42 22V42M22 32H42"
          stroke="url(#sbLuxuryGold)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 18V25.5M32 38.5V46"
          stroke="#F8FAFC"
          strokeOpacity="0.92"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle
          cx="32"
          cy="32"
          r="3.2"
          fill="#080E1B"
          stroke="url(#sbLuxuryGold)"
          strokeWidth="2"
        />
      </svg>
    </span>
  );
}
