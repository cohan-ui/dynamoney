/**
 * Dynamoney SiteHeader — crisp white sticky header with a 2px ink bottom border
 * (always visible). Logo left, mono uppercase nav, right cluster: Broker login +
 * the single Electric Blue Apply CTA. No blur, no glass.
 */
export interface SiteHeaderProps {
  /** Path to Dynamoney_Logo.svg relative to the consuming page. */
  logoSrc?: string;
  /** Primary nav labels. */
  links?: string[];
  /** Currently-active nav label. */
  active?: string;
  /** Accent CTA label (default "Apply"); null to hide. */
  ctaLabel?: string | null;
  /** Tertiary action label (default "Broker login"); null to hide. */
  secondaryLabel?: string | null;
  onCta?: () => void;
  onSecondary?: () => void;
  /** Called with the clicked nav label (or "Home" for the logo). */
  onNavigate?: (label: string) => void;
  className?: string;
}
