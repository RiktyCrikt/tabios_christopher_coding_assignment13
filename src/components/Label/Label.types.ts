import type { LabelHTMLAttributes } from 'react';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  text: string;
  size?: 'small' | 'medium' | 'large';
  required?: boolean;
  disabled?: boolean;
}
