export interface Coffee {
  slug: string;
  name: string;
  line: string;
  origin: string;
  altitude?: string;
  notes: string[];
  /** 1 (clara) a 5 (escura) */
  roast: 1 | 2 | 3 | 4 | 5;
  roastLabel: string;
  decaf?: boolean;
  weight: string;
  image: string;
  hoverImage: string;
  imageAlt: string;
}

export interface CoffeeDetails {
  description: string;
  farm: string;
  producer: string;
  variety: string;
  process: string;
  harvest: string;
  /** Pontuação de 80 a 100 */
  score: number;
  /** Cada item de 1 a 5 */
  sensory: {
    sweetness: number;
    acidity: number;
    body: number;
    bitterness: number;
    aroma: number;
  };
}
