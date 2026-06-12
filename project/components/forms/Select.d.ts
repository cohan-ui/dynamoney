/**
 * Dynamoney Select — bordered native select with mono uppercase label and a
 * mono ▾ chevron. Same field anatomy as Input.
 */
export interface SelectProps {
  /** Mono uppercase label rendered above the field. */
  label?: string;
  /** Option list — strings or { value, label } pairs. */
  options?: Array<string | { value: string; label: string }>;
  value?: string;
  defaultValue?: string;
  id?: string;
  onChange?: (e: any) => void;
  className?: string;
}
