/**
 * Dynamoney ProductCard — bordered block for a loan product: framed mono
 * category tab (top-left), Haffer title, key terms as a mono data list
 * (right-aligned), Apply + Learn more actions. Hover lifts the offset shadow.
 * @startingPoint section="Components" subtitle="Loan product block with mono terms list" viewport="700x420"
 */
export interface ProductCardProps {
  /** Framed category label, e.g. "Business loan". */
  category?: string;
  title: string;
  description?: string;
  /** Key terms as label/value pairs — values render mono, tabular, right-aligned. */
  terms?: Array<{ label: string; value: string }>;
  /** Primary CTA label (default "Apply"); null to hide. */
  primaryAction?: string | null;
  /** Tertiary CTA label (default "Learn more"); null to hide. */
  secondaryAction?: string | null;
  onPrimary?: () => void;
  onSecondary?: () => void;
  className?: string;
}
