import type { LinkProps as NextLinkProps } from 'next/link';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

export interface CustomLinkProps
  extends NextLinkProps, AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  href: string;
  target?: string;
}
