import type { CoffeeDetails } from "@/types";

export const coffeeDetails: Record<string, CoffeeDetails> = {
  classico: {
    description:
      "Um café para o dia a dia, redondo e sem arestas. Vem do Cerrado Mineiro, onde o clima seco favorece a secagem natural e entrega doçura de chocolate e caramelo, com um final de castanhas.",
    farm: "Fazenda Santa Helena",
    producer: "Família Alves",
    variety: "Catuaí Vermelho e Mundo Novo",
    process: "Natural",
    harvest: "Safra 2026",
    score: 84,
    sensory: { sweetness: 4, acidity: 2, body: 4, bitterness: 2, aroma: 3 },
  },
  intenso: {
    description:
      "Para quem gosta de corpo e presença. A torra média-escura traz chocolate amargo e cacau, com nozes no final e sem gosto de queimado. Funciona muito bem no espresso e com leite.",
    farm: "Sítio Pedra Alta",
    producer: "Orlando Prado",
    variety: "Catucaí Amarelo",
    process: "Natural",
    harvest: "Safra 2026",
    score: 83,
    sensory: { sweetness: 3, acidity: 1, body: 5, bitterness: 4, aroma: 4 },
  },
  honey: {
    description:
      "No processo honey, parte da mucilagem do fruto fica no grão durante a secagem, e isso aparece na xícara como doçura: mel, pêssego e açúcar mascavo. Um café macio e envolvente.",
    farm: "Fazenda Três Barras",
    producer: "Família Moraes",
    variety: "Bourbon Amarelo",
    process: "Honey (com a mucilagem preservada)",
    harvest: "Safra 2026",
    score: 85,
    sensory: { sweetness: 5, acidity: 3, body: 3, bitterness: 2, aroma: 4 },
  },
  frutado: {
    description:
      "Frutas vermelhas e mel em uma torra clara que respeita o grão. A altitude da Mantiqueira desacelera o amadurecimento e deixa a acidez viva, mas gentil. Ótimo no coador.",
    farm: "Fazenda Pedra Fina",
    producer: "Família Lacerda",
    variety: "Bourbon Amarelo",
    process: "Natural",
    harvest: "Safra 2026",
    score: 86,
    sensory: { sweetness: 4, acidity: 4, body: 2, bitterness: 1, aroma: 5 },
  },
  floral: {
    description:
      "Leve, aromático e delicado, com jasmim, bergamota e um final de chá. O processo lavado deixa a xícara limpa para as notas florais aparecerem. Peça para coador e tome sem pressa.",
    farm: "Sítio Serra Azul",
    producer: "Joana e Caio",
    variety: "Geisha",
    process: "Lavado",
    harvest: "Safra 2026",
    score: 87,
    sensory: { sweetness: 3, acidity: 4, body: 2, bitterness: 1, aroma: 5 },
  },
  exotico: {
    description:
      "A nossa linha mais curiosa. A fermentação controlada acentua notas de frutas maduras, especiarias e uva, e cada lote surpreende um pouco. Para quem quer provar algo diferente.",
    farm: "Sítio Cachoeira Alta",
    producer: "Família Nogueira",
    variety: "Catuaí Vermelho",
    process: "Fermentação anaeróbica",
    harvest: "Safra 2026",
    score: 86,
    sensory: { sweetness: 4, acidity: 4, body: 3, bitterness: 1, aroma: 5 },
  },
  reserva: {
    description:
      "Lote selecionado de uma única fazenda, colhido nos talhões mais altos e torrado em volumes pequenos. Frutas amarelas, mel e flor de laranjeira em uma xícara elegante e de final longo.",
    farm: "Fazenda Alto da Serra",
    producer: "Família Meirelles",
    variety: "Bourbon Amarelo",
    process: "Natural",
    harvest: "Lote limitado, safra 2026",
    score: 88,
    sensory: { sweetness: 5, acidity: 4, body: 3, bitterness: 1, aroma: 5 },
  },
  descafeinado: {
    description:
      "Para tomar a qualquer hora sem abrir mão do sabor. A descafeinação é feita só com água, o que preserva chocolate, avelã e caramelo. Uma xícara macia e fácil de gostar.",
    farm: "Fazenda Vale Verde",
    producer: "Família Cardoso",
    variety: "Catuaí Amarelo",
    process: "Natural, descafeinado com água",
    harvest: "Safra 2026",
    score: 83,
    sensory: { sweetness: 4, acidity: 2, body: 3, bitterness: 2, aroma: 3 },
  },
};
