/**
 * Dynamoney Eyebrow / kicker — mono, uppercase, tracked label that sits above
 * headlines and carries category. The "code-like frame" texture of the system.
 */
export interface EyebrowProps {
  /** Colour voice. Default 'ink'. */
  tone?: 'ink' | 'muted' | 'accent';
  /** Wrap the label in its own 2px bordered box (corner-tab style). */
  framed?: boolean;
  /** Leading square category dot. */
  dot?: boolean;
  className?: string;
  children?: any;
}
