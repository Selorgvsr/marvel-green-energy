import { memo } from 'react';

/** Illustration: panels raised on posts above farmland, crops in partial shade, less water lost from the soil. */
export const AgrivoltaicDiagram = memo(function AgrivoltaicDiagram({ className }: { className?: string }) {
  return (
      <svg viewBox="0 0 640 480" role="img" aria-label="Diagram: solar panels raised on posts above farmland, with crops growing in their partial shade and less water lost from the soil" preserveAspectRatio="xMidYMid slice" className={className}>
      <defs>
      <linearGradient id="mgeSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFF1DC" />
      <stop offset="1" stopColor="#F6FBF7" />
      </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#mgeSky)" />
      <polygon points="106.4,52.4 112.0,26.0 117.6,52.4" fill="#FF9404" />
      <polygon points="127.0,54.9 145.0,34.8 136.6,60.5" fill="#FF9404" />
      <polygon points="143.5,67.4 169.2,59.0 149.1,77.0" fill="#FF9404" />
      <polygon points="151.6,86.4 178.0,92.0 151.6,97.6" fill="#FF9404" />
      <polygon points="149.1,107.0 169.2,125.0 143.5,116.6" fill="#FF9404" />
      <polygon points="136.6,123.5 145.0,149.2 127.0,129.1" fill="#FF9404" />
      <polygon points="117.6,131.6 112.0,158.0 106.4,131.6" fill="#FF9404" />
      <polygon points="97.0,129.1 79.0,149.2 87.4,123.5" fill="#FF9404" />
      <polygon points="80.5,116.6 54.8,125.0 74.9,107.0" fill="#FF9404" />
      <polygon points="72.4,97.6 46.0,92.0 72.4,86.4" fill="#FF9404" />
      <polygon points="74.9,77.0 54.8,59.0 80.5,67.4" fill="#FF9404" />
      <polygon points="87.4,60.5 79.0,34.8 97.0,54.9" fill="#FF9404" />
      <circle cx="112" cy="92" r="34" fill="none" stroke="#FF9404" strokeWidth="9" />
      <circle cx="112" cy="92" r="24" fill="#08A635" />
      <line x1="160" y1="130" x2="250" y2="214" stroke="#FFB24D" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
      <line x1="180" y1="116" x2="470" y2="196" stroke="#FFB24D" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
      <line x1="148" y1="150" x2="150" y2="330" stroke="#FFB24D" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
      <rect y="372" width="640" height="108" fill="#D9B88E" />
      <rect y="372" width="640" height="10" fill="#C9A273" />
      <ellipse cx="172" cy="374" rx="128" ry="12" fill="#0B2E18" opacity=".12" />
      <rect x="78" y="236" width="8" height="136" rx="2" fill="#2A3A30" />
      <rect x="256" y="196" width="8" height="176" rx="2" fill="#2A3A30" />
      <polygon points="54,236 274,190 292,206 72,252" fill="#0B2E18" />
      <line x1="76.0" y1="231.4" x2="94.0" y2="247.4" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="98.0" y1="226.8" x2="116.0" y2="242.8" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="120.0" y1="222.2" x2="138.0" y2="238.2" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="142.0" y1="217.6" x2="160.0" y2="233.6" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="164.0" y1="213.0" x2="182.0" y2="229.0" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="186.0" y1="208.4" x2="204.0" y2="224.4" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="208.0" y1="203.8" x2="226.0" y2="219.8" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="230.0" y1="199.2" x2="248.0" y2="215.2" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="252.0" y1="194.6" x2="270.0" y2="210.6" stroke="#4E7A5C" strokeWidth="1.5" />
      <ellipse cx="432" cy="374" rx="128" ry="12" fill="#0B2E18" opacity=".12" />
      <rect x="338" y="236" width="8" height="136" rx="2" fill="#2A3A30" />
      <rect x="516" y="196" width="8" height="176" rx="2" fill="#2A3A30" />
      <polygon points="314,236 534,190 552,206 332,252" fill="#0B2E18" />
      <line x1="336.0" y1="231.4" x2="354.0" y2="247.4" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="358.0" y1="226.8" x2="376.0" y2="242.8" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="380.0" y1="222.2" x2="398.0" y2="238.2" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="402.0" y1="217.6" x2="420.0" y2="233.6" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="424.0" y1="213.0" x2="442.0" y2="229.0" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="446.0" y1="208.4" x2="464.0" y2="224.4" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="468.0" y1="203.8" x2="486.0" y2="219.8" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="490.0" y1="199.2" x2="508.0" y2="215.2" stroke="#4E7A5C" strokeWidth="1.5" />
      <line x1="512.0" y1="194.6" x2="530.0" y2="210.6" stroke="#4E7A5C" strokeWidth="1.5" />
      <g transform="translate(36 372) scale(0.85)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(74 372) scale(1.00)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(112 372) scale(0.85)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(150 372) scale(1.00)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(188 372) scale(0.85)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(226 372) scale(1.00)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(264 372) scale(0.85)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(302 372) scale(1.00)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(340 372) scale(0.85)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(378 372) scale(1.00)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(416 372) scale(0.85)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(454 372) scale(1.00)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(492 372) scale(0.85)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(530 372) scale(1.00)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(568 372) scale(0.85)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <g transform="translate(606 372) scale(1.00)">
      <path d="M0 0V-30" stroke="#067A27" strokeWidth="3" strokeLinecap="round" />
      <path d="M0-14C-14-16-20-26-20-34C-8-32 0-24 0-14Z" fill="#08A635" />
      <path d="M0-20C14-22 20-32 20-40C8-38 0-30 0-20Z" fill="#2FBF55" />
      </g>
      <path d="M196 404 c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13Z" fill="#3B8FD9" opacity=".8" />
      <path d="M436 414 c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13Z" fill="#3B8FD9" opacity=".8" />
      <path d="M318 430 c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13Z" fill="#3B8FD9" opacity=".8" />
      <path d="M600 196V368" stroke="#A85800" strokeWidth="2" />
      <path d="M593 206l7-10 7 10M593 358l7 10 7-10" fill="none" stroke="#A85800" strokeWidth="2" />
      <text x="588" y="290" fontSize="15" fontWeight="600" fill="#A85800" textAnchor="end" fontFamily="Instrument Sans, system-ui, sans-serif">3–5 m</text>
      <g>
      <circle cx="300" cy="168" r="15" fill="#FFFFFF" stroke="#A85800" strokeWidth="2.5" />
      <text x="300" y="174" fontSize="16" fontWeight="700" fill="#A85800" textAnchor="middle" fontFamily="Instrument Sans, system-ui, sans-serif">1</text>
      </g>
      <g>
      <circle cx="120" cy="322" r="15" fill="#FFFFFF" stroke="#A85800" strokeWidth="2.5" />
      <text x="120" y="328" fontSize="16" fontWeight="700" fill="#A85800" textAnchor="middle" fontFamily="Instrument Sans, system-ui, sans-serif">2</text>
      </g>
      <g>
      <circle cx="360" cy="446" r="15" fill="#FFFFFF" stroke="#A85800" strokeWidth="2.5" />
      <text x="360" y="452" fontSize="16" fontWeight="700" fill="#A85800" textAnchor="middle" fontFamily="Instrument Sans, system-ui, sans-serif">3</text>
      </g>
      </svg>
  );
});
