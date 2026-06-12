/**
 * Dynamoney DealCard — broker-portal deal/application row-card: mono reference,
 * applicant, product + updated meta, mono amount, status Badge. Whole card is
 * the click target; hover lifts the shadow, press translates into it.
 */
export interface DealCardProps {
  /** Mono deal reference, e.g. "DM-88412". */
  reference: string;
  /** Applicant / business name. */
  applicant: string;
  /** Product label, e.g. "Asset finance". */
  product?: string;
  /** Mono amount, e.g. "$240,000". */
  amount: string;
  /** Deal lifecycle status. Default 'draft'. */
  status?: 'draft' | 'submitted' | 'assessing' | 'approved' | 'settled' | 'declined';
  /** Last-updated string, e.g. "2 hrs ago". */
  updated?: string;
  onClick?: () => void;
  className?: string;
}
