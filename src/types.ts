export interface Coffee {
  slug: string;
  name: string;
  line: string;
  origin: string;
  notes: string[];
  /** 1 (clara) a 5 (escura) */
  roast: 1 | 2 | 3 | 4 | 5;
  roastLabel: string;
  image: string;
  imageAlt: string;
}
