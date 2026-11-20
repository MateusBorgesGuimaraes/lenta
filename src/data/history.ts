import type { Milestones, Team, Values } from "@/types";
import tiagoPhoto from "@/assets/images/tiago.jpg";
import alinePhoto from "@/assets/images/aline.jpg";
import pedroPhoto from "@/assets/images/pedro.jpg";

export const milestones: Milestones[] = [
  {
    year: "2018",
    title: "Primeira torra na garagem",
    text: "Um torrador de 5 kg e a primeira fornada, para amigos e vizinhos.",
  },
  {
    year: "2019",
    title: "Primeira parceria com produtor",
    text: "A Fazenda Santa Clara vira a nossa primeira fornecedora fixa.",
  },
  {
    year: "2021",
    title: "Espaço de degustação",
    text: "Abrimos as portas para quem quer provar o café na hora.",
  },
  {
    year: "2023",
    title: "Lançamento da assinatura",
    text: "Café fresco todo mês na porta de casa, no ritmo de cada um.",
  },
  {
    year: "2025",
    title: "Pontuação 85+ em todos os lotes",
    text: "Todo lote passa pela mesa de degustação e só sai acima de 85 pontos.",
  },
];

export const team: Team[] = [
  {
    name: "Tiago Resende",
    role: "Torrador e fundador",
    bio: "Filho e neto de produtores. Conduz cada torra à mão, desde a primeira.",
    photo: tiagoPhoto,
    alt: "Tiago Resende ao lado do torrador, com uma pá de grãos torrados na mão",
  },
  {
    name: "Aline Moura",
    role: "Qualidade e degustação",
    bio: "Prova todos os lotes antes de irem para o pacote e decide o que sai.",
    photo: alinePhoto,
    alt: "Aline Moura na sala de degustação, com uma colher de prova sobre as xícaras",
  },
  {
    name: "Pedro Sales",
    role: "Atendimento e logística",
    bio: "Cuida dos pedidos e dos envios. Saiu da torra, ele sabe onde o café está.",
    photo: pedroPhoto,
    alt: "Pedro Sales com uma caixa de papel kraft na área de embalagem",
  },
];

export const values: Values[] = [
  {
    title: "Tempo",
    text: "Não aceleramos o que precisa de calma. A colheita, a secagem e a torra levam o tempo que levam.",
  },
  {
    title: "Verdade",
    text: "Mostramos de onde o café vem e como foi feito. Fazenda, altitude e produtor estão em cada pacote.",
  },
  {
    title: "Parceria",
    text: "Crescemos junto com quem planta. Quando o produtor vai bem, o café fica melhor para todo mundo.",
  },
];
