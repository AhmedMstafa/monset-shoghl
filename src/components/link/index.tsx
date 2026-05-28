'use client';

import NextLink from 'next/link';
import { useRouter } from 'next/navigation';
import { type FC, useRef } from 'react';
import type { CustomLinkProps } from '@/types/link';

const Link: FC<CustomLinkProps> = ({ children, href, ...rest }) => {
  const router = useRouter();
  const prefetched = useRef(false);

  const handleMouseEnter = () => {
    if (prefetched.current) return;
    router.prefetch(href as string);
    prefetched.current = true;
  };

  return (
    <NextLink
      href={href}
      onMouseEnter={handleMouseEnter}
      prefetch={false}
      {...rest}
    >
      {children}
    </NextLink>
  );
};

export default Link;
