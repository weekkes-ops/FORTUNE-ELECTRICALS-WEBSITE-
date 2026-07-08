import React from 'react';

export const Logo = ({ className = "w-12 h-12", color = "#2563EB" }: { className?: string, color?: string }) => {
  return (
    <svg 
      viewBox="0 0 500 700" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Hand-drawn style: using slightly irregular, "sketchy" paths */}
      
      {/* Top flag/rectangle accessory */}
      <path 
        d="M210 30 L260 35 L255 100 L205 95 Z" 
        stroke={color} 
        strokeWidth="8" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <path d="M232 100 L230 160" stroke={color} strokeWidth="8" strokeLinecap="round" />

      {/* Main Pole Center Detail (Series of Insulators) */}
      <g fill={color}>
        <rect x="205" y="280" width="55" height="12" rx="2" transform="rotate(-2 232.5 286)" />
        <rect x="208" y="325" width="55" height="12" rx="2" transform="rotate(1 235.5 331)" />
        <rect x="202" y="370" width="55" height="12" rx="2" transform="rotate(-1 229.5 376)" />
      </g>

      {/* Left Wing (Slanted Arm with 3 Insulators) */}
      <g stroke={color} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
        <path d="M210 200 L110 130" />
        <path d="M130 120 L135 165" strokeWidth="8" />
        <path d="M160 142 L165 187" strokeWidth="8" />
        <path d="M190 165 L195 210" strokeWidth="8" />
      </g>
      
      {/* Right Wing (Slanted Arm with 3 Insulators) */}
      <g stroke={color} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
        <path d="M255 200 L355 150" />
        <path d="M280 185 L275 230" strokeWidth="8" />
        <path d="M310 165 L305 210" strokeWidth="8" />
        <path d="M340 145 L335 190" strokeWidth="8" />
      </g>
      
      {/* Main Vertical Pole */}
      <path d="M232 160 L238 600" stroke={color} strokeWidth="14" strokeLinecap="round" />

      {/* Stylized 'M' (Slanted, sketchy) */}
      <path 
        d="M60 580 L85 360 L180 520 L270 360 L285 580" 
        stroke={color} 
        strokeWidth="28" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      
      {/* Stylized 'B' (Blocky, with overlapping sketch elements) */}
      <g stroke={color} strokeWidth="28" strokeLinecap="round" strokeLinejoin="round">
        {/* Main stem of B */}
        <path d="M330 620 L315 370" />
        {/* Top curve */}
        <path d="M315 370 H400 C430 370 445 390 445 420 L435 450 C425 480 390 485 350 485 H320" />
        {/* Bottom curve */}
        <path d="M320 485 H390 C420 485 440 500 445 540 L440 580 C435 620 400 630 350 620 L270 600" />
        
        {/* Overlapping small sketchy box on the 'B' */}
        <path d="M360 380 H450 V460 H360 Z" strokeWidth="8" fill="white" strokeDasharray="3,3" />
      </g>
    </svg>
  );
};
