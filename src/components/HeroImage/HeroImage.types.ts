import type { HTMLAttributes } from 'react';

export interface HeroImageProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  title?: string;
  height?: string;
  disabled?: boolean;
}
