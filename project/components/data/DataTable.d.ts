/**
 * Dynamoney DataTable — the product centrepiece. Visible 1px grid-line rules,
 * mono uppercase headers, mono tabular figures RIGHT-aligned, optional zebra via
 * the faintest Ice. Fully sharp (0 radius). Repayment schedules, deal pipelines,
 * transaction lists, rate tables all use this.
 */
export interface DataTableProps {
  /** Column defs. align:'right' makes the column mono + tabular + right-aligned — use for every figure. */
  columns: Array<{ key: string; label: string; align?: 'left' | 'right' }>;
  /** Row objects keyed by column key; cell values may be React nodes (e.g. a Badge). */
  rows: Array<Record<string, any>>;
  /** Zebra striping via faint Ice. */
  zebra?: boolean;
  /** Vertical grid rules between columns. */
  rules?: boolean;
  /** Makes rows clickable. */
  onRowClick?: (row: any, index: number) => void;
  className?: string;
}
