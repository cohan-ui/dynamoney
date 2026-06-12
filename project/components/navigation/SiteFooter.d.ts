/**
 * Dynamoney SiteFooter — navy-inverted band with the REVERSED white logo,
 * sitemap columns, and regulatory credit-licence text. Closes every marketing page.
 */
export interface SiteFooterProps {
  /** Path to Dynamoney_Logo_Reversed.svg (white lockup) relative to the page. */
  logoSrc?: string;
  tagline?: string;
  /** Sitemap columns. */
  columns?: Array<{ heading: string; links: string[] }>;
  /** Regulatory / credit-licence line. */
  legal?: string;
  className?: string;
}
