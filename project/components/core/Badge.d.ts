/**
 * Dynamoney status Badge — rectangular (fully sharp), flat status colour, navy
 * text, ALWAYS paired with a glyph so status is never colour-only.
 * Approved=success(Mint) · Pending=warning(Yellow) · Declined=error(Red) · info(Blue).
 */
export interface BadgeProps {
  /** Status colour + glyph. Default 'neutral'. */
  status?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  className?: string;
  /** The status label, e.g. "Approved". */
  children?: any;
}
