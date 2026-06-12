/**
 * Dynamoney Checkbox — square 2px-bordered box (fully sharp), navy fill with a
 * white mono ✓ when checked. Label set in Haffer Body S.
 */
export interface CheckboxProps {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (e: any) => void;
  className?: string;
}
