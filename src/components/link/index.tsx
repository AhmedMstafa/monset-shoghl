'use client';

import NextLink from 'next/link';
import {
  type FC,
  type HTMLAttributes,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { CustomLinkProps } from '@/types/link';

const Link: FC<CustomLinkProps> = ({ children, href, ...rest }) => {
  const [prefetching, setPrefetching] = useState(false);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const setPrefetchListener = () => {
    setPrefetching(true);
  };
  const removePrefetchListener = () => {
    setPrefetching(false);
  };
  useEffect(() => {
    const linkElement = linkRef.current;
    linkElement?.addEventListener('mouseover', setPrefetchListener);
    linkElement?.addEventListener('mouseleave', removePrefetchListener);
    return () => {
      linkElement?.removeEventListener('mouseover', setPrefetchListener);
      linkElement?.removeEventListener('mouseleave', removePrefetchListener);
    };
  }, [prefetching]);
  return (
    <NextLink href={href} ref={linkRef} prefetch={prefetching} {...rest}>
      {children}
    </NextLink>
  );
};

export default Link;
