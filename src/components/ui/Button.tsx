import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { SmartLink } from '@/components/common/SmartLink';
import { cn } from '@/utils/cn';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'accent' | 'light' | 'outlineLight' | 'dark';
/** sm 44px · base 48px · md 52px · lg 52px with wider padding */
export type ButtonSize = 'sm' | 'base' | 'md' | 'lg';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

/** Call-to-action rendered as a link (all buttons in the design navigate). */
export function ButtonLink({ to, children, variant = 'primary', size = 'md', fullWidth, className }: ButtonLinkProps) {
  return (
    <SmartLink to={to} className={cn(styles.button, styles[variant], styles[size], fullWidth && styles.full, className)}>
      {children}
    </SmartLink>
  );
}

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/** Native button with the same looks as ButtonLink (forms and in-page actions). */
export function Button({ variant = 'primary', size = 'md', type = 'button', className, ...rest }: ButtonProps) {
  return <button type={type} className={cn(styles.button, styles[variant], styles[size], className)} {...rest} />;
}
