export function IsometricPosScene() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-[680px] aspect-[680/480] select-none pointer-events-none"
    >
      <svg
        viewBox="0 0 680 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Ambient radial glow under central POS platform */}
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e9f6f0" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#a3d1bc" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#169d71" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="pillarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a3d1bc" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#03523d" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient id="platformTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a3d1bc" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#33ab7f" stopOpacity="0.65" />
          </linearGradient>

          <linearGradient id="screenGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#d1ded7" stopOpacity="0.92" />
          </linearGradient>

          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e9f6f0" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#e9f6f0" stopOpacity="0.14" />
          </linearGradient>

          <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a3d1bc" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#a3d1bc" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Background Isometric 3D Floating Pillars */}
        <g opacity="0.82">
          {/* Top-left tall pillar */}
          <polygon points="180,44 202,32 224,44 202,56" fill="#e9f6f0" fillOpacity="0.35" />
          <polygon points="180,44 202,56 202,160 180,148" fill="url(#pillarGrad)" />
          <polygon points="224,44 202,56 202,160 224,148" fill="#03523d" fillOpacity="0.35" />

          {/* Far-left bottom pillar */}
          <polygon points="50,248 76,233 102,248 76,263" fill="#e9f6f0" fillOpacity="0.32" />
          <polygon points="50,248 76,263 76,396 50,381" fill="url(#pillarGrad)" />
          <polygon points="102,248 76,263 76,396 102,381" fill="#03523d" fillOpacity="0.4" />

          {/* Top-right background pillar */}
          <polygon points="552,28 576,15 600,28 576,41" fill="#e9f6f0" fillOpacity="0.28" />
          <polygon points="552,28 576,41 576,142 552,129" fill="url(#pillarGrad)" />
          <polygon points="600,28 576,41 576,142 600,129" fill="#03523d" fillOpacity="0.32" />

          {/* Bottom-center foreground pillar */}
          <polygon points="444,344 472,328 500,344 472,360" fill="#e9f6f0" fillOpacity="0.32" />
          <polygon points="444,344 472,360 472,462 444,446" fill="url(#pillarGrad)" />
          <polygon points="500,344 472,360 472,462 500,446" fill="#03523d" fillOpacity="0.38" />
        </g>

        {/* Data Circuit Connectors from Hub to Satellite Platforms */}
        <g strokeLinecap="round">
          <path d="M 272 230 L 176 175" stroke="#03523d" strokeWidth="2.5" strokeOpacity="0.45" />
          <path d="M 262 238 L 166 183" stroke="#e9f6f0" strokeWidth="1.6" strokeDasharray="5 5" />
          <path d="M 388 228 L 484 173" stroke="#03523d" strokeWidth="2.5" strokeOpacity="0.45" />
          <path d="M 398 236 L 494 181" stroke="#e9f6f0" strokeWidth="1.6" strokeDasharray="5 5" />
          <path d="M 268 308 L 188 354" stroke="#03523d" strokeWidth="2.5" strokeOpacity="0.45" />
          <path d="M 278 316 L 198 362" stroke="#e9f6f0" strokeWidth="1.6" strokeDasharray="5 5" />
        </g>

        {/* Central Hub Glow */}
        <ellipse cx="330" cy="272" rx="180" ry="110" fill="url(#hubGlow)" />

        {/* Central Isometric Circular Platform Rings */}
        <g transform="translate(330, 272)">
          <ellipse cx="0" cy="14" rx="134" ry="74" fill="#03523d" fillOpacity="0.65" stroke="#a3d1bc" strokeOpacity="0.55" strokeWidth="1.5" />
          <ellipse cx="0" cy="6" rx="122" ry="66" fill="#0b7857" fillOpacity="0.82" stroke="#d1ded7" strokeOpacity="0.65" strokeWidth="1.5" />
          <ellipse cx="0" cy="0" rx="102" ry="54" fill="#169d71" fillOpacity="0.78" stroke="#e9f6f0" strokeOpacity="0.8" strokeWidth="1.5" />
          <ellipse
            cx="0"
            cy="6"
            rx="112"
            ry="60"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeDasharray="4 10"
          />
          <ellipse cx="0" cy="-3" rx="72" ry="38" fill="#54b890" fillOpacity="0.55" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1" />
        </g>

        {/* Central Isometric Dual-Screen Store POS Terminal */}
        <g transform="translate(330, 240)">
          <polygon points="-44,12 0,-12 44,12 0,36" fill="#e9f6f0" fillOpacity="0.92" />
          <polygon points="-44,12 0,36 0,52 -44,28" fill="#54b890" />
          <polygon points="44,12 0,36 0,52 44,28" fill="#0b7857" />

          {/* Receipt Paper Strip */}
          <polygon points="-24,18 -10,26 -10,40 -24,32" fill="#ffffff" />
          <line x1="-21" y1="24" x2="-13" y2="28" stroke="#9eb8a8" strokeWidth="1.5" />
          <line x1="-21" y1="28" x2="-13" y2="32" stroke="#9eb8a8" strokeWidth="1.5" />

          {/* Main Tilted Isometric POS Screen */}
          <polygon points="-50,-16 8,-48 16,-44 -42,-12" fill="#d1ded7" />
          <polygon points="-50,-16 -42,-12 -42,16 -50,12" fill="#33ab7f" />
          <polygon points="-42,-12 16,-44 16,-4 -42,28" fill="#03523d" stroke="#a3d1bc" strokeWidth="1.5" />
          <polygon points="-37,-9 11,-36 11,-8 -37,19" fill="url(#screenGlow)" />
          <line x1="-30" y1="-4" x2="-6" y2="-17" stroke="#0b7857" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-30" y1="3" x2="-12" y2="-7" stroke="#54b890" strokeWidth="2" strokeLinecap="round" />
          <line x1="-30" y1="10" x2="-8" y2="-2" stroke="#54b890" strokeWidth="2" strokeLinecap="round" />
          <polygon points="-2,-10 7,-15 7,-9 -2,-4" fill="#169d71" />

          {/* Customer Secondary QR Scan Screen */}
          <polygon points="12,-14 48,-34 54,-30 18,-10" fill="#d1ded7" />
          <polygon points="18,-10 54,-30 54,-2 18,18" fill="#0b7857" stroke="#a3d1bc" strokeWidth="1.2" />
          <polygon points="22,-7 50,-22 50,-5 22,10" fill="#ffffff" fillOpacity="0.92" />
          <rect x="30" y="-12" width="12" height="12" transform="skewY(-28)" fill="#03523d" fillOpacity="0.85" />
        </g>

        {/* Translucent Curved Holographic HUD Arcs around POS Terminal */}
        <g transform="translate(330, 224)">
          <path
            d="M -105 8 C -105 -42, -55 -74, -8 -78 L -8 -44 C -45 -40, -82 -18, -82 22 Z"
            fill="url(#arcGrad)"
            stroke="#a3d1bc"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <path
            d="M 105 8 C 105 -42, 55 -74, 12 -78 L 12 -44 C 48 -40, 82 -18, 82 22 Z"
            fill="url(#arcGrad)"
            stroke="#a3d1bc"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <line x1="-76" y1="-28" x2="-46" y2="-40" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-76" y1="-19" x2="-54" y2="-28" stroke="#e9f6f0" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="-40" x2="76" y2="-28" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="54" y1="-28" x2="76" y2="-19" stroke="#e9f6f0" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Satellite 1 (Top-Left): Isometric Store Revenue Analytics Pad */}
        <g transform="translate(148, 152)">
          <polygon points="-58,0 0,-34 58,0 0,34" fill="url(#platformTop)" stroke="#a3d1bc" strokeOpacity="0.6" strokeWidth="1.2" />
          <polygon points="-58,0 0,34 0,43 -58,9" fill="#0b7857" fillOpacity="0.7" />
          <polygon points="58,0 0,34 0,43 58,9" fill="#03523d" fillOpacity="0.75" />
          <g transform="translate(-18, 4)">
            <polygon points="-8,0 0,-5 8,0 0,5" fill="#e9f6f0" />
            <polygon points="-8,0 0,5 0,20 -8,15" fill="#7ac4a4" />
            <polygon points="8,0 0,5 0,20 8,15" fill="#33ab7f" />
          </g>
          <g transform="translate(0, -14)">
            <polygon points="-8,0 0,-5 8,0 0,5" fill="#ffffff" />
            <polygon points="-8,0 0,5 0,34 -8,29" fill="#a3d1bc" />
            <polygon points="8,0 0,5 0,34 8,29" fill="#169d71" />
          </g>
          <g transform="translate(18, -4)">
            <polygon points="-8,0 0,-5 8,0 0,5" fill="#e9f6f0" />
            <polygon points="-8,0 0,5 0,22 -8,17" fill="#7ac4a4" />
            <polygon points="8,0 0,5 0,22 8,17" fill="#33ab7f" />
          </g>
        </g>

        {/* Satellite 2 (Top-Right): Isometric Store Cloud Console / Laptop */}
        <g transform="translate(520, 150)">
          <polygon points="-56,0 0,-32 56,0 0,32" fill="url(#platformTop)" stroke="#a3d1bc" strokeOpacity="0.6" strokeWidth="1.2" />
          <polygon points="-56,0 0,32 0,41 -56,9" fill="#0b7857" fillOpacity="0.7" />
          <polygon points="56,0 0,32 0,41 56,9" fill="#03523d" fillOpacity="0.75" />
          <polygon points="-32,2 2,-18 32,-1 -2,19" fill="#e9f6f0" fillOpacity="0.9" />
          <polygon points="-24,-40 16,-62 16,-24 -24,-2" fill="#a3d1bc" fillOpacity="0.45" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1" />
          <polygon points="-14,-32 28,-55 28,-16 -14,7" fill="#e9f6f0" fillOpacity="0.25" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1" />
          <line x1="-6" y1="-26" x2="18" y2="-39" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <line x1="-6" y1="-19" x2="12" y2="-29" stroke="#e9f6f0" strokeOpacity="0.75" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Satellite 3 (Bottom-Left): Isometric Omni-Payment Cube */}
        <g transform="translate(154, 372)">
          <polygon points="-64,0 0,-36 64,0 0,36" fill="url(#platformTop)" stroke="#a3d1bc" strokeOpacity="0.6" strokeWidth="1.2" />
          <polygon points="-64,0 0,36 0,46 -64,10" fill="#0b7857" fillOpacity="0.7" />
          <polygon points="64,0 0,36 0,46 64,10" fill="#03523d" fillOpacity="0.75" />
          <polygon points="-24,-22 0,-36 24,-22 0,-8" fill="#e9f6f0" fillOpacity="0.85" stroke="#ffffff" strokeWidth="1" />
          <polygon points="-24,-22 0,-8 0,20 -24,6" fill="#54b890" fillOpacity="0.8" stroke="#a3d1bc" strokeWidth="1" />
          <polygon points="24,-22 0,-8 0,20 24,6" fill="#169d71" fillOpacity="0.9" stroke="#a3d1bc" strokeWidth="1" />
          <circle cx="-12" cy="0" r="5" fill="#ffffff" fillOpacity="0.85" />
          <rect x="7" y="-8" width="10" height="10" rx="2" transform="skewY(-28)" fill="#e9f6f0" fillOpacity="0.9" />
        </g>
      </svg>
    </div>
  );
}
