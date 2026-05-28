export default function CatMascot({ size = 120, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="bodyGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFF0F6" />
        </radialGradient>
        <radialGradient id="cheekGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFB6C8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFB6C8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="earGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9C5D1" />
          <stop offset="100%" stopColor="#E8A0C0" />
        </linearGradient>
        <linearGradient id="bowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C9A8E8" />
          <stop offset="100%" stopColor="#B08BD4" />
        </linearGradient>
        <filter id="softShadow">
          <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#C9A8E8" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Body shadow */}
      <ellipse cx="100" cy="178" rx="42" ry="8" fill="#C9A8E8" opacity="0.15" />

      {/* Body */}
      <ellipse cx="100" cy="148" rx="42" ry="38" fill="url(#bodyGrad)" filter="url(#softShadow)" />

      {/* Left ear */}
      <path d="M62 82 L50 48 L84 75 Z" fill="url(#earGrad)" />
      <path d="M64 80 L54 55 L80 74 Z" fill="#F4A0B8" opacity="0.6" />

      {/* Right ear */}
      <path d="M138 82 L150 48 L116 75 Z" fill="url(#earGrad)" />
      <path d="M136 80 L146 55 L120 74 Z" fill="#F4A0B8" opacity="0.6" />

      {/* Head */}
      <circle cx="100" cy="95" r="44" fill="url(#bodyGrad)" filter="url(#softShadow)" />

      {/* Inner ear blush */}
      <path d="M64 80 L54 57 L80 74 Z" fill="#F9C5D1" opacity="0.5" />
      <path d="M136 80 L146 57 L120 74 Z" fill="#F9C5D1" opacity="0.5" />

      {/* Cheeks */}
      <ellipse cx="74" cy="106" rx="14" ry="10" fill="url(#cheekGrad)" />
      <ellipse cx="126" cy="106" rx="14" ry="10" fill="url(#cheekGrad)" />

      {/* Eyes */}
      <ellipse cx="86" cy="91" rx="8" ry="9" fill="#3D2545" />
      <ellipse cx="114" cy="91" rx="8" ry="9" fill="#3D2545" />
      {/* Eye shine */}
      <circle cx="89" cy="87" r="3" fill="white" />
      <circle cx="117" cy="87" r="3" fill="white" />
      <circle cx="91" cy="90" r="1.5" fill="white" opacity="0.7" />
      <circle cx="119" cy="90" r="1.5" fill="white" opacity="0.7" />

      {/* Nose */}
      <path d="M97 104 L100 107 L103 104 Q100 101 97 104 Z" fill="#F4A0B8" />
      {/* Mouth */}
      <path d="M100 107 Q95 113 90 111" stroke="#C9A8E8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M100 107 Q105 113 110 111" stroke="#C9A8E8" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Whiskers left */}
      <line x1="60" y1="103" x2="86" y2="105" stroke="#C9A8E8" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="60" y1="108" x2="86" y2="108" stroke="#C9A8E8" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="62" y1="113" x2="86" y2="111" stroke="#C9A8E8" strokeWidth="1.2" strokeLinecap="round" />
      {/* Whiskers right */}
      <line x1="140" y1="103" x2="114" y2="105" stroke="#C9A8E8" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="140" y1="108" x2="114" y2="108" stroke="#C9A8E8" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="138" y1="113" x2="114" y2="111" stroke="#C9A8E8" strokeWidth="1.2" strokeLinecap="round" />

      {/* Bow tie on head */}
      <g transform="translate(100, 56)">
        {/* Bow left wing */}
        <path d="M-16 0 Q-8 -8 0 0 Q-8 8 -16 0 Z" fill="url(#bowGrad)" opacity="0.9" />
        {/* Bow right wing */}
        <path d="M16 0 Q8 -8 0 0 Q8 8 16 0 Z" fill="url(#bowGrad)" opacity="0.9" />
        {/* Bow center */}
        <circle cx="0" cy="0" r="4" fill="#D4AF7A" />
        <circle cx="0" cy="0" r="2" fill="#F0D090" />
      </g>

      {/* Paws */}
      <ellipse cx="72" cy="182" rx="16" ry="10" fill="url(#bodyGrad)" />
      <ellipse cx="128" cy="182" rx="16" ry="10" fill="url(#bodyGrad)" />
      {/* Paw toes */}
      <ellipse cx="64" cy="184" rx="4.5" ry="3" fill="#F9C5D1" opacity="0.6" />
      <ellipse cx="72" cy="186" rx="4.5" ry="3" fill="#F9C5D1" opacity="0.6" />
      <ellipse cx="80" cy="184" rx="4.5" ry="3" fill="#F9C5D1" opacity="0.6" />
      <ellipse cx="120" cy="184" rx="4.5" ry="3" fill="#F9C5D1" opacity="0.6" />
      <ellipse cx="128" cy="186" rx="4.5" ry="3" fill="#F9C5D1" opacity="0.6" />
      <ellipse cx="136" cy="184" rx="4.5" ry="3" fill="#F9C5D1" opacity="0.6" />

      {/* Tail */}
      <path
        d="M142 160 Q170 145 168 128 Q166 115 155 120 Q148 124 150 132 Q152 140 145 148"
        stroke="url(#bodyGrad)"
        strokeWidth="12"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M142 160 Q170 145 168 128 Q166 115 155 120 Q148 124 150 132 Q152 140 145 148"
        stroke="#F9C5D1"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* Sparkle stars around */}
      <g opacity="0.8">
        <path d="M30 40 L32 34 L34 40 L40 42 L34 44 L32 50 L30 44 L24 42 Z" fill="#D4AF7A" />
        <path d="M168 35 L170 30 L172 35 L177 37 L172 39 L170 44 L168 39 L163 37 Z" fill="#C9A8E8" />
        <path d="M18 130 L19.5 126 L21 130 L25 131.5 L21 133 L19.5 137 L18 133 L14 131.5 Z" fill="#F9C5D1" />
      </g>
    </svg>
  )
}
