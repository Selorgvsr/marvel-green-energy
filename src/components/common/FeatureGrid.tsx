import type { FeatureItem } from '@/types';
import { CardGrid } from './CardGrid';
import { FeatureCard, type FeatureSurface } from './FeatureCard';

interface FeatureGridProps {
  items: FeatureItem[];
  min?: number;
  /** Number the cards 01, 02… (on by default, as in the design). */
  numbered?: boolean;
  surface?: FeatureSurface;
  size?: 'md' | 'sm';
}

/** Responsive grid of numbered feature cards. */
export function FeatureGrid({ items, min = 260, numbered = true, surface, size }: FeatureGridProps) {
  return (
    <CardGrid min={min}>
      {items.map((item, i) => (
        <FeatureCard
          key={item.title}
          icon={item.icon}
          index={numbered ? i + 1 : undefined}
          title={item.title}
          surface={surface}
          size={size}
        >
          {item.text}
        </FeatureCard>
      ))}
    </CardGrid>
  );
}
