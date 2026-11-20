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

export interface Farm {
  id: string;
  name: string;
  city: string;
  uf: string;
  /** id do estado no mapa (minúsculo) */
  stateId: "mg" | "sp" | "es";
  /** posição do pino dentro do estado, de 0 a 1 (x da esquerda, y de cima) */
  pin: { x: number; y: number };
  producer: string;
  region: string;
  altitude: string;
  quote: string;
  story: [string, string];
  photo: string;
  photoAlt: string;
  /** slugs dos cafés que vêm desta fazenda */
  coffeeSlugs: string[];
}

export interface Milestones {
  year: string;
  title: string;
  text: string;
}

export interface Team {
  name: string;
  role: string;
  bio: string;
  photo: string;
  alt: string;
}

export interface Values {
  title: string;
  text: string;
}
