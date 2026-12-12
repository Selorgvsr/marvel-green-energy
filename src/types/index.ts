import type { ReactNode } from 'react';
import type { IconName } from '@/components/ui/Icon';

/** Section of the header navigation a page belongs to. */
export type NavKey = 'buy' | 'sell' | 'solar' | 'battery' | 'carbon' | 'projects';

export interface NavItem {
  key: NavKey | 'rooftop';
  label: string;
  /** Missing `to` renders a non-navigating button, as "Rooftop" does in the design. */
  to?: string;
}

export interface LinkItem {
  label: string;
  to: string;
}

export interface FeatureItem {
  /** Without an icon the card shows only its number. */
  icon?: IconName;
  title: string;
  text: ReactNode;
  /** Optional link rendered at the bottom of the card. */
  to?: string;
}

export interface FaqItem {
  question: string;
  answer: ReactNode;
}

export interface Project {
  heading: string;
  image: string;
  category: string;
  location: string;
  capacity: string;
  output: string;
  note?: string;
  href?: string;
}

export type SectionTone = 'white' | 'plain' | 'peach' | 'mint' | 'soft' | 'dark' | 'gradient';
