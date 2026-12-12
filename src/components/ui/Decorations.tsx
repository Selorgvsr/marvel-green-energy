import { memo } from 'react';
import styles from './Decorations.module.css';

const RAYS = [
  '111.0,46.6 120.0,4.0 129.0,46.6',
  '148.9,51.9 178.0,19.5 164.5,60.9',
  '179.1,75.5 220.5,62.0 188.1,91.1',
  '193.4,111.0 236.0,120.0 193.4,129.0',
  '188.1,148.9 220.5,178.0 179.1,164.5',
  '164.5,179.1 178.0,220.5 148.9,188.1',
  '129.0,193.4 120.0,236.0 111.0,193.4',
  '91.1,188.1 62.0,220.5 75.5,179.1',
  '60.9,164.5 19.5,178.0 51.9,148.9',
  '46.6,129.0 4.0,120.0 46.6,111.0',
  '51.9,91.1 19.5,62.0 60.9,75.5',
  '75.5,60.9 62.0,19.5 91.1,51.9',
];

interface SunburstProps {
  /** `peach` sits in the corner of peach sections; `light` sits behind the CTA band. */
  variant: 'peach' | 'light';
}

/** The sun mark used as a background flourish. */
export const Sunburst = memo(function Sunburst({ variant }: SunburstProps) {
  const isPeach = variant === 'peach';
  const ray = isPeach ? '#FFCF8C' : '#FFFFFF';
  return (
    <svg aria-hidden="true" viewBox="0 0 240 240" className={isPeach ? styles.sunburstCorner : styles.sunburstCta}>
      {RAYS.map((points) => (
        <polygon key={points} points={points} fill={ray} />
      ))}
      <circle cx="120" cy="120" r="60" fill="none" stroke={isPeach ? '#FFC36E' : '#FFFFFF'} strokeWidth="12" />
      <circle cx="120" cy="120" r="42" fill={isPeach ? '#BFE8CB' : '#FFFFFF'} />
    </svg>
  );
});

/** Concentric rings placed in the corner of mint sections. */
export const Rings = memo(function Rings() {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 240" className={styles.rings}>
      <circle cx="120" cy="120" r="44" fill="none" stroke="#08A635" strokeWidth="10" />
      <circle cx="120" cy="120" r="70" fill="none" stroke="#08A635" strokeWidth="3" />
      <circle cx="120" cy="120" r="92" fill="none" stroke="#08A635" strokeWidth="2" />
      <circle cx="120" cy="120" r="112" fill="none" stroke="#08A635" strokeWidth="1.5" />
    </svg>
  );
});
