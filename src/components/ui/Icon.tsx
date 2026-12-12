import { memo, type ReactElement } from 'react';

/** Stroke icons used across the design (24×24 grid, currentColor). */
const ICONS = {
  arrowRight: <path d="M4 12h15M13 6l6 6-6 6" />,
  battery: (
    <>
      <rect x="2.5" y="7" width="17" height="10" rx="2" />
      <path d="M21.5 10.5v3" />
      <path d="M6.5 10v4M10 10v4M13.5 10v4" />
    </>
  ),
  pylon: <path d="M12 2.5 7.5 21.5M12 2.5l4.5 19M4 7h16M5.5 11.5h13M9 7l3 4.5L15 7M8.4 11.5l3.6 5 3.6-5M7.3 16.5h9.4" />,
  rupee: <path d="M7 4h11M7 8.5h11M9.5 4c3.7 0 5.5 1.6 5.5 4.3S13 12.8 9.5 12.8H7l8.5 7.7" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
    </>
  ),
  spark: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16.2 14.1c2.7.4 4.8 2.7 4.8 5.9" />
    </>
  ),
  userPlus: (
    <>
      <circle cx="9" cy="8" r="3.8" />
      <path d="M2.5 20.5c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
      <path d="M19 8v6M16 11h6" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 20c0-9 5-14.5 15-16-1 10.5-6.5 15.5-15 16Z" />
      <path d="M5 20 13.5 11.5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5Z" />
      <path d="m3 12.5 9 5 9-5" />
      <path d="m3 16.5 9 5 9-5" />
    </>
  ),
  office: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M11 21v-3h2v3" />
    </>
  ),
  document: (
    <>
      <path d="M6 2.5h8.5L19 7v14.5H6Z" />
      <path d="M14 2.5V7h5M9 12h7M9 16h7" />
    </>
  ),
  shieldCheck: (
    <>
      <path d="M12 2.5 4.5 5.5v6c0 5 3.3 8.5 7.5 10 4.2-1.5 7.5-5 7.5-10v-6Z" />
      <path d="m8.7 12 2.4 2.4 4.3-4.7" />
    </>
  ),
  plug: (
    <>
      <path d="M9 2.5V7M15 2.5V7M6.5 7h11v3.5a5.5 5.5 0 0 1-11 0Z" />
      <path d="M12 16v5.5" />
    </>
  ),
  phone: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />,
  gauge: (
    <>
      <path d="M3.5 18a8.5 8.5 0 1 1 17 0" />
      <path d="m12 18 4.5-6.5" />
      <path d="M6.5 13.5h.01M12 9h.01M17.5 13.5h.01" />
    </>
  ),
  drop: (
    <>
      <path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3Z" />
      <path d="M9 15a3 3 0 0 0 3 3" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 21v-8" />
      <path d="M12 13c0-4-3-6.5-7.5-6.5 0 4.2 3 6.5 7.5 6.5Z" />
      <path d="M12 11c0-4.5 3-7.5 7.5-7.5 0 4.5-3 7.5-7.5 7.5Z" />
    </>
  ),
  factory: (
    <>
      <path d="M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17Z" />
      <path d="M7 17.5h2M11 17.5h2M15 17.5h2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.5s7-6.3 7-12a7 7 0 0 0-14 0c0 5.7 7 12 7 12Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  solarPanel: (
    <>
      <path d="M4 4h16l-2 10H2Z" />
      <path d="M3 9h16M8.5 4l-1.5 10M14.5 4 13 14M10 14v6M6 20h8" />
    </>
  ),
  growth: (
    <>
      <path d="M3 21h18" />
      <path d="M6 17v-4M11 17V9M16 17v-6" />
      <path d="m4 9 5-4 4 3 7-5" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m20 20-4.8-4.8" />
    </>
  ),
  helmet: (
    <>
      <path d="M2.5 18.5h19M5 18.5v-3a7 7 0 0 1 14 0v3" />
      <path d="M10 8.7V5h4v3.7" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4.5" />
      <path d="m11.2 11.8 9-9M17 6l3 3M14.5 8.5l2 2" />
    </>
  ),
  thermometer: (
    <>
      <path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0Z" />
      <path d="M12 9v7" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.6 5.6 3.6 9s-1.1 6.4-3.6 9c-2.5-2.6-3.6-5.6-3.6-9S9.5 5.6 12 3Z" />
    </>
  ),
  arrowsVertical: <path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4" />,
  flask: (
    <>
      <path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.3 21.5h11.4a2 2 0 0 0 1.8-3L14 9V3" />
      <path d="M7 15h10" />
    </>
  ),
  home: (
    <>
      <path d="m3 11 9-7.5 9 7.5" />
      <path d="M5.5 9.5V20.5h13V9.5" />
      <path d="M10 20.5v-5.5h4v5.5" />
    </>
  ),
  bolt: <path d="M13.5 2 4.5 13.5h7L10.5 22l9-11.5h-7Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
  history: (
    <>
      <path d="M20 12a8 8 0 1 1-2.4-5.7" />
      <path d="M20 4v4.5h-4.5" />
      <path d="M12 8v4l2.5 1.5" />
    </>
  ),
  server: (
    <>
      <rect x="4" y="3" width="16" height="7" rx="1.5" />
      <rect x="4" y="14" width="16" height="7" rx="1.5" />
      <path d="M8 6.5h.01M8 17.5h.01M12 6.5h4M12 17.5h4" />
    </>
  ),
  plusSquare: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  snowflake: <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 2 3-2M9 20.5l3-2 3 2" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 14-1.5 7.5 5-2.8 5 2.8-1.5-7.5" />
    </>
  ),
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.2 2.8 2.8 5.2-6" />
    </>
  ),
} satisfies Record<string, ReactElement>;

export type IconName = keyof typeof ICONS;

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export const Icon = memo(function Icon({ name, size = 24, strokeWidth, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth ?? (name === 'arrowRight' ? 2.2 : 1.8)}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ display: 'block', flex: 'none' }}
    >
      {ICONS[name]}
    </svg>
  );
});
