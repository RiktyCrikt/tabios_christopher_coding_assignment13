import type { TableHTMLAttributes } from 'react';

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  headers: string[];
  rows: (string | number)[][];
  footer?: (string | number)[];
  disabled?: boolean;
}
