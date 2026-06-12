/**
 * Dynamoney StatBlock — the signature marketing object: an oversized mono
 * tabular numeral as the hero, mono label beneath, 2px border. Shadow only when
 * the block is interactive/primary (shadow = a signal, not décor).
 * @startingPoint section="Components" subtitle="Oversized mono numeral in a bordered block" viewport="700x300"
 */
export interface StatBlockProps {
  /** The hero figure, e.g. "4 hrs", "$500K", "1.2%". */
  value: string;
  /** Mono uppercase label, e.g. "Avg decision time". */
  label?: string;
  /** Quiet caption line, e.g. "Across all products, FY25". */
  sublabel?: string;
  /** Numeral size: sm 36px / md 56px / lg 88px. */
  size?: 'sm' | 'md' | 'lg';
  /** Ground: paper (default), inverted navy band, or the single accent moment. */
  tone?: 'paper' | 'inverted' | 'accent';
  /** Hard offset shadow — only for primary/interactive blocks. */
  shadow?: boolean;
  className?: string;
}
