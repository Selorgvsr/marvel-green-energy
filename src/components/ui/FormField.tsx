import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import styles from './FormField.module.css';

interface FormFieldProps {
  label: ReactNode;
  required?: boolean;
  /** Validation message; shown in red under the control. */
  error?: string;
  /** Neutral note under the control (e.g. a preset hint). */
  hint?: ReactNode;
  /** id of the control, used to tie the error message to it. */
  htmlFor: string;
  fullWidth?: boolean;
  children: ReactNode;
}

export const errorId = (id: string) => `${id}-error`;

/** Label + control + hint/error, stacked. Wraps the control so clicking the label focuses it. */
export function FormField({ label, required, error, hint, htmlFor, fullWidth, children }: FormFieldProps) {
  return (
    <label htmlFor={htmlFor} className={cn(styles.field, fullWidth && styles.full)}>
      <span className={styles.label}>
        {label}
        {required && (
          <>
            {' '}
            <span aria-hidden="true" className={styles.required}>
              *
            </span>
          </>
        )}
      </span>
      {children}
      {hint && <span className={styles.hint}>{hint}</span>}
      {error && (
        <span id={errorId(htmlFor)} className={styles.error}>
          {error}
        </span>
      )}
    </label>
  );
}

type Invalid = { invalid?: boolean };

const a11y = (id: string | undefined, invalid?: boolean) =>
  invalid && id ? { 'aria-invalid': true as const, 'aria-describedby': errorId(id) } : {};

export function TextInput({ invalid, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & Invalid) {
  return <input className={cn(styles.control, className)} {...a11y(rest.id, invalid)} {...rest} />;
}

export function SelectInput({ invalid, className, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & Invalid) {
  return <select className={cn(styles.control, styles.select, className)} {...a11y(rest.id, invalid)} {...rest} />;
}

export function TextArea({ invalid, className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & Invalid) {
  return <textarea className={cn(styles.control, styles.textarea, className)} {...a11y(rest.id, invalid)} {...rest} />;
}

interface CheckboxFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  id: string;
  label: ReactNode;
  required?: boolean;
  error?: string;
}

/** Checkbox with a wrapping text label and its own error line. */
export function CheckboxField({ id, label, required, error, ...rest }: CheckboxFieldProps) {
  return (
    <div className={cn(styles.checkboxField, styles.full)}>
      <label htmlFor={id} className={styles.checkboxLabel}>
        <input id={id} type="checkbox" className={styles.checkbox} {...a11y(id, !!error)} {...rest} />
        <span className={styles.checkboxText}>
          {label}
          {required && (
            <>
              {' '}
              <span aria-hidden="true" className={styles.required}>
                *
              </span>
            </>
          )}
        </span>
      </label>
      {error && (
        <span id={errorId(id)} className={cn(styles.error, styles.checkboxError)}>
          {error}
        </span>
      )}
    </div>
  );
}
