/**
 * Dynamoney Tag / chip — bordered mono label with optional flat secondary-palette
 * fill (category colour-coding for DATA, never décor). Navy text always.
 * Filter chips: pass onClick; selected state inverts to navy fill / white label.
 */
export interface TagProps {
  /** Flat category fill from the secondary palette. Omit for paper. */
  tone?: 'lilac' | 'red' | 'orange' | 'yellow' | 'mint' | 'blue' | 'ice';
  /** Filter-chip selected state (navy fill, white label). */
  selected?: boolean;
  /** Makes the tag a button (filter chip). */
  onClick?: () => void;
  className?: string;
  children?: any;
}
