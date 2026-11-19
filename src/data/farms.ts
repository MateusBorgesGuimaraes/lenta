import santaClaraPhoto from "../assets/images/santa-clara.jpg";
import boaVistaPhoto from "../assets/images/boa-vista.jpg";
import pedraFinaPhoto from "../assets/images/pedra-fina.jpg";
import caparaoPhoto from "../assets/images/caparao.jpg";
import type { Farm } from "@/types";

export const farms: Farm[] = [
  {
    id: "santa-clara",
    name: "Fazenda Santa Clara",
    city: "Carmo de Minas",
    uf: "MG",
    stateId: "mg",
    pin: { x: 0.53, y: 0.91 },
    producer: "Dona Marlene Alves",
    region: "Sul de Minas",
    altitude: "1.250 m",
    quote:
      "Três gerações cuidando do mesmo cafezal. Colhe à mão, seca em terreiro e não tem pressa.",
    story: [
      "A Fazenda Santa Clara está há três gerações na mesma família. Dona Marlene herdou o cafezal do pai e manteve o jeito antigo: colher à mão, só os frutos maduros, e passar o dia revirando o café no terreiro.",
      "A 1.250 metros de altitude, em Carmo de Minas, o amadurecimento é lento e a doçura aparece. Foi o primeiro lote que provamos e o primeiro que compramos, e a parceria dura desde 2019.",
    ],
    photo: santaClaraPhoto,
    photoAlt: "Terreiro de secagem de café na Fazenda Santa Clara",
    coffeeSlugs: ["intenso", "descafeinado"],
  },
  {
    id: "boa-vista",
    name: "Sítio Boa Vista",
    city: "Patrocínio",
    uf: "MG",
    stateId: "mg",
    pin: { x: 0.36, y: 0.54 },
    producer: "Seu Orlando Prado",
    region: "Cerrado Mineiro",
    altitude: "1.050 m",
    quote: "Café de cerrado: sol firme, chuva na hora certa e muita paciência.",
    story: [
      "O Sítio Boa Vista fica no coração do Cerrado Mineiro, onde o sol é firme e a chuva chega na hora certa. Seu Orlando planta café há mais de trinta anos e conhece cada talhão de cor.",
      "A secagem natural, em terreiro suspenso, dá ao café doçura de chocolate e caramelo. É a base do nosso Clássico, o lote que, para nós, define o que um café de todo dia deve ser.",
    ],
    photo: boaVistaPhoto,
    photoAlt: "Cafezal no planalto do Cerrado Mineiro, no Sítio Boa Vista",
    coffeeSlugs: ["classico"],
  },
  {
    id: "pedra-fina",
    name: "Fazenda Pedra Fina",
    city: "Santo Antônio do Pinhal",
    uf: "SP",
    stateId: "sp",
    pin: { x: 0.84, y: 0.55 },
    producer: "Família Lacerda",
    region: "Serra da Mantiqueira",
    altitude: "1.400 m",
    quote:
      "No alto da serra, o café amadurece devagar e guarda tudo o que a neblina deixa.",
    story: [
      "No alto da Serra da Mantiqueira, a Fazenda Pedra Fina tem noites frias e manhãs de neblina, condições que deixam o grão se desenvolver devagar. A família Lacerda cuida da terra há quase quarenta anos, hoje com a segunda geração à frente da colheita.",
      "O resultado são cafés de acidez viva e aroma intenso, com frutas vermelhas e mel. É de lá que vêm o Frutado e o Reserva.",
    ],
    photo: pedraFinaPhoto,
    photoAlt: "Cafezal entre montanhas com neblina na Fazenda Pedra Fina",
    coffeeSlugs: ["frutado", "reserva"],
  },
  {
    id: "caparao",
    name: "Sítio Caparaó",
    city: "Dores do Rio Preto",
    uf: "ES",
    stateId: "es",
    pin: { x: 0.12, y: 0.7 },
    producer: "Joana e Caio",
    region: "Caparaó",
    altitude: "1.300 m",
    quote:
      "Eles trocaram a cidade pelo sítio e hoje colhem entre as montanhas.",
    story: [
      "Joana e Caio deixaram a cidade para recuperar o sítio da família, aos pés do Pico da Bandeira. Replantaram à sombra, cuidam do solo e produzem pouco, de propósito.",
      "Em lotes pequenos, com fermentação cuidadosa, nascem cafés de frutas maduras e especiarias. É de lá que vem o nosso Exótico.",
    ],
    photo: caparaoPhoto,
    photoAlt: "Colheita de café entre as montanhas do Caparaó",
    coffeeSlugs: ["exotico"],
  },
];
