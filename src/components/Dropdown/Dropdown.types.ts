import type { SelectHTMLAttributes } from 'react';

export interface DropdownOption {
  label: string;
  value: string;
}

export interface DropdownProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label?: string;
  options: DropdownOption[];
  placeholder?: string;
}
