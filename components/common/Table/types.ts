import { JSX } from 'react';

export type ColumnDef<TData> = {
  accessorKey: string;
  columnClassName?: string;
  header: (() => JSX.Element) | string;
  cell?: (row: TData, cellClassName: string) => JSX.Element | string;
  onTap?: (row: TData) => void;
};
