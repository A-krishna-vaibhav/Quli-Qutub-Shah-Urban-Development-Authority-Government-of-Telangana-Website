// Marketing stats for the StatBand — Design Plan §5.2, §8.2.
// TRUTHFULNESS MANDATORY: every figure must be TRUE and verified with QQSUDA
// before publishing. All four figures are drawn from the deck's defensible set.
export interface Stat {
  value: number | null; // null → unverified placeholder (renders a dash, no count-up)
  prefix?: string; // e.g. "Since ", "₹"
  suffix?: string; // e.g. "+", " Cr"
  label: string; // Archivo caption beneath the figure
  note?: string; // small footnote (e.g. a verification caveat)
}

export const stats: Stat[] = [
  {
    value: 1591,
    prefix: 'Since ',
    label: 'Four centuries of Hyderabad’s heritage safeguarded',
  },
  {
    value: 40,
    suffix: '+',
    label: 'Heritage structures under conservation & development',
  },
  {
    value: 5,
    label: 'Musi riverfront landmarks with the World Monuments Fund',
  },
  {
    // 12 monuments documented with the Deccan Heritage Foundation (§8.2).
    value: 12,
    label: 'Monuments with the Deccan Heritage Foundation',
  },
];
