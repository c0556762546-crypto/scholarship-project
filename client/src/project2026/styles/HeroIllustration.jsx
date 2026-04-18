import React from "react";

const HeroIllustration = () => (
  <svg
    viewBox="0 0 480 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-lg"
  >
    <defs>
      <linearGradient id="bgGrad" x1="0" y1="0" x2="480" y2="420" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e8f0fe" />
        <stop offset="100%" stopColor="#dbeafe" />
      </linearGradient>
      <linearGradient id="docGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#f1f5f9" />
      </linearGradient>
      <linearGradient id="navyGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1e3a5f" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#1e3a5f" floodOpacity="0.15" />
      </filter>
      <filter id="shadowSm" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1e3a5f" floodOpacity="0.12" />
      </filter>
    </defs>

    {/* רקע עיגול */}
    <ellipse cx="240" cy="210" rx="200" ry="190" fill="url(#bgGrad)" opacity="0.6" />

    {/* נקודות עיטור */}
    <circle cx="60"  cy="80"  r="6" fill="#2563eb" opacity="0.3" />
    <circle cx="420" cy="120" r="4" fill="#1e3a5f" opacity="0.25" />
    <circle cx="400" cy="340" r="8" fill="#2563eb" opacity="0.2" />
    <circle cx="80"  cy="340" r="5" fill="#1e3a5f" opacity="0.2" />
    <text x="60" y="150" fontSize="16" fill="#2563eb" opacity="0.35">✦</text>

    {/* מסמך ראשי */}
    <g filter="url(#shadow)" style={{ animation: "floatSlow 4s ease-in-out infinite" }}>
      {/* גוף הכרטיס */}
      <rect x="130" y="120" width="220" height="200" rx="16" fill="url(#docGrad)" />
      <rect x="130" y="120" width="220" height="200" rx="16" stroke="#e2e8f0" strokeWidth="1.5" />

      {/* הדר Navy */}
      <rect x="130" y="120" width="220" height="44" rx="16" fill="url(#navyGrad)" />
      <rect x="130" y="148" width="220" height="16" fill="url(#navyGrad)" />

      {/* נקודות לוגו בהדר */}
      <circle cx="155" cy="142" r="7" fill="white" opacity="0.9" />
      <circle cx="175" cy="142" r="7" fill="white" opacity="0.55" />
      <circle cx="195" cy="142" r="7" fill="white" opacity="0.25" />

      {/* שורות טקסט */}
      <rect x="152" y="182" width="140" height="8"  rx="4" fill="#cbd5e1" />
      <rect x="152" y="198" width="100" height="8"  rx="4" fill="#e2e8f0" />
      <rect x="152" y="218" width="120" height="6"  rx="3" fill="#e2e8f0" />
      <rect x="152" y="232" width="80"  height="6"  rx="3" fill="#e2e8f0" />
      <rect x="152" y="252" width="110" height="6"  rx="3" fill="#e2e8f0" />
      <rect x="152" y="268" width="90"  height="6"  rx="3" fill="#e2e8f0" />

      {/* Progress bar */}
      <rect x="152" y="288" width="176" height="10" rx="5" fill="#f1f5f9" />
      <rect x="152" y="288" width="130" height="10" rx="5" fill="#2563eb" opacity="0.85" />
    </g>

    {/* כובע בוגרים */}
    <g filter="url(#shadowSm)" style={{ animation: "floatMed 3.5s ease-in-out infinite 0.5s" }}>
      <rect x="310" y="70" width="64" height="64" rx="14" fill="#1e3a5f" />
      <polygon points="342,88 374,99 342,110 310,99" fill="white" opacity="0.95" />
      <rect x="339" y="84" width="6" height="6" rx="1" fill="white" opacity="0.95" />
      <line x1="374" y1="99" x2="378" y2="115" stroke="white" strokeWidth="2" opacity="0.8" />
      <circle cx="378" cy="118" r="3" fill="#fbbf24" opacity="0.95" />
    </g>

    {/* Badge אישור ירוק */}
    <g filter="url(#shadowSm)" style={{ animation: "floatFast 3s ease-in-out infinite 1s" }}>
      <circle cx="98" cy="200" r="36" fill="white" />
      <circle cx="98" cy="200" r="36" stroke="#22c55e" strokeWidth="2.5" />
      <circle cx="98" cy="200" r="26" fill="#f0fdf4" />
      <path
        d="M85 200 L95 210 L113 190"
        stroke="#16a34a"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>

    {/* מטבע 1 */}
    <g style={{ animation: "floatMed 3.8s ease-in-out infinite 0.3s" }}>
      <ellipse cx="380" cy="270" rx="22" ry="22" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" filter="url(#shadowSm)" />
      <text x="380" y="276" textAnchor="middle" fontSize="14" fill="#d97706" fontWeight="bold">₪</text>
    </g>

    {/* מטבע 2 */}
    <g style={{ animation: "floatSlow 4.2s ease-in-out infinite 1.5s" }}>
      <ellipse cx="355" cy="350" rx="16" ry="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" filter="url(#shadowSm)" />
      <text x="355" y="355" textAnchor="middle" fontSize="10" fill="#d97706" fontWeight="bold">₪</text>
    </g>

    {/* כוכב */}
    <g style={{ animation: "floatFast 2.8s ease-in-out infinite 0.8s" }}>
      <text x="428" y="242" fontSize="22" fill="#fbbf24" opacity="0.75">★</text>
    </g>
  </svg>
);

export default HeroIllustration;
