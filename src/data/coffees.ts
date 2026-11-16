import type { Coffee } from "@/types";
import classicoImage from "../assets/images/classico.jpg";
import descafeinadoImage from "../assets/images/descafeinado.jpg";
import intensoImage from "../assets/images/intenso.jpg";
import melImage from "../assets/images/mel.jpg";
import frutadoImage from "../assets/images/frutado.jpg";
import floralImage from "../assets/images/floral.jpg";
import exoticoImage from "../assets/images/exotico.jpg";
import reservaImage from "../assets/images/reserva.jpg";

export const coffees: Coffee[] = [
  {
    slug: "classico",
    name: "Clássico",
    line: "Linha tradicional",
    origin: "Cerrado Mineiro",
    notes: ["Chocolate", "Caramelo", "Castanhas"],
    roast: 3,
    roastLabel: "Torra média",
    image: classicoImage,
    imageAlt: "Embalagem kraft do café Clássico, do Cerrado Mineiro",
  },
  {
    slug: "intenso",
    name: "Intenso",
    line: "Linha intensa",
    origin: "Sul de Minas",
    notes: ["Chocolate amargo", "Cacau", "Nozes"],
    roast: 4,
    roastLabel: "Torra média-escura",
    image: intensoImage,
    imageAlt: "Embalagem marrom do café Intenso, do Sul de Minas",
  },
  {
    slug: "honey",
    name: "Honey",
    line: "Processo Honey",
    origin: "Mogiana Paulista",
    notes: ["Mel", "Pêssego", "Açúcar mascavo"],
    roast: 3,
    roastLabel: "Torra média",
    image: melImage,
    imageAlt: "Embalagem dourada do café Honey, da Mogiana Paulista",
  },
  {
    slug: "frutado",
    name: "Frutado",
    line: "Linha frutada",
    origin: "Mantiqueira de Minas",
    notes: ["Frutas vermelhas", "Mel"],
    roast: 2,
    roastLabel: "Torra clara",
    image: frutadoImage,
    imageAlt:
      "Embalagem cor de terracota do café Frutado, da Mantiqueira de Minas",
  },
  {
    slug: "floral",
    name: "Floral",
    line: "Linha floral",
    origin: "Chapada Diamantina",
    notes: ["Jasmim", "Bergamota", "Chá"],
    roast: 2,
    roastLabel: "Torra clara",
    image: floralImage,
    imageAlt: "Embalagem verde-oliva do café Floral, da Chapada Diamantina",
  },
  {
    slug: "exotico",
    name: "Exótico",
    line: "Linha exótica",
    origin: "Matas de Minas",
    notes: ["Frutas maduras", "Especiarias", "Uva"],
    roast: 2,
    roastLabel: "Torra clara",
    image: exoticoImage,
    imageAlt: "Embalagem vinho do café Exótico, das Matas de Minas",
  },
  {
    slug: "reserva",
    name: "Reserva",
    line: "Linha Reserva",
    origin: "Mantiqueira de Minas",
    notes: ["Frutas amarelas", "Mel", "Flor de laranjeira"],
    roast: 2,
    roastLabel: "Torra clara",
    image: reservaImage,
    imageAlt:
      "Embalagem lilás e creme do café Reserva, da Mantiqueira de Minas",
  },
  {
    slug: "descafeinado",
    name: "Descafeinado",
    line: "Linha descafeinada",
    origin: "Sul de Minas",
    notes: ["Chocolate", "Avelã", "Caramelo"],
    roast: 3,
    roastLabel: "Torra média",
    image: descafeinadoImage,
    imageAlt:
      "Embalagem azul-acinzentada do café Descafeinado, do Sul de Minas",
  },
];

const featuredSlugs = ["classico", "frutado", "floral"];

export const featuredCoffees = featuredSlugs
  .map((slug) => coffees.find((coffee) => coffee.slug === slug))
  .filter((coffee): coffee is Coffee => coffee !== undefined);
