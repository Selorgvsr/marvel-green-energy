export interface Credential {
  label: string;
  /** Standards codes are set in the mono face. */
  code: boolean;
  text: string;
}

export const CREDENTIALS: Credential[] = [
  { label: 'ISO 9001', code: true, text: 'Quality management across engineering and delivery.' },
  { label: 'ISO 14001', code: true, text: 'Environmental management systems standard.' },
  { label: 'Safety-first culture', code: false, text: 'Compliance and safety built into every project stage.' },
];
