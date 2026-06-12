/**
 * Dynamoney Input — 2px ink border, single soft top-left corner, mono uppercase
 * label ABOVE, Haffer 17px value. Focus = 3px Electric Blue ring. Error = red
 * border + mono message with × glyph (colour + structure, never colour alone).
 */
export interface InputProps {
  /** Mono uppercase label rendered above the field. */
  label?: string;
  /** Error message — switches the field into the error state. */
  error?: string;
  /** Hint shown below when there is no error. */
  hint?: string;
  /** Mono tabular value (amounts, ABNs, references). */
  mono?: boolean;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  type?: string;
  id?: string;
  onChange?: (e: any) => void;
  className?: string;
}
