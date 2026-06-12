/**
 * Dynamoney Button — the system's primary interactive block.
 * Primary = Electric Blue fill, WHITE label only (navy-on-accent fails contrast),
 * hard offset shadow; pressing translates +4,+4 into the shadow (key-press).
 * Secondary = paper fill, ink border, flat. Tertiary = label only, underline on hover.
 * @startingPoint section="Components" subtitle="Primary / secondary / tertiary brutalist buttons" viewport="700x260"
 */
export interface ButtonProps {
  /** Visual variant. Default 'primary'. */
  variant?: 'primary' | 'secondary' | 'tertiary';
  /** Size. Default 'md' (44px min target). */
  size?: 'sm' | 'md' | 'lg';
  /** Render as <a> when set. */
  href?: string;
  /** Override the rendered element. */
  as?: any;
  disabled?: boolean;
  className?: string;
  children?: any;
}
