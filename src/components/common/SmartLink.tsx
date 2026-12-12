import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

const EXTERNAL = /^(https?:|mailto:|tel:)/;

interface SmartLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  children: ReactNode;
}

/** Router link for in-app paths; a plain anchor for external, mail and phone links. */
export function SmartLink({ to, children, ...rest }: SmartLinkProps) {
  if (EXTERNAL.test(to) || to.startsWith('#')) {
    const isWeb = /^https?:/.test(to);
    return (
      <a href={to} {...(isWeb ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} {...rest}>
      {children}
    </Link>
  );
}
