import type { Coffee } from "@/types";
import classicoImage from "../assets/images/classico.jpg";
import descafeinadoImage from "../assets/images/descafeinado.jpg";
import intensoImage from "../assets/images/intenso.jpg";
import melImage from "../assets/images/mel.jpg";
import frutadoImage from "../assets/images/frutado.jpg";
import floralImage from "../assets/images/floral.jpg";
import exoticoImage from "../assets/images/exotico.jpg";
import reservaImage from "../assets/images/reserva.jpg";
import classicoHover from "../assets/images/classico-hover.jpg";
import intensoHover from "../assets/images/intenso-hover.jpg";
import melHover from "../assets/images/mel-hover.jpg";
import frutadoHover from "../assets/images/frutado-hover.jpg";
import floralHover from "../assets/images/floral-hover.jpg";
import exoticoHover from "../assets/images/exotico-hover.jpg";
import reservaHover from "../assets/images/reserva-hover.jpg";
import descafeinadoHover from "../assets/images/descafeinado-hover.jpg";

export const coffees: Coffee[] = [
  {
    slug: "classico",
    name: "Clássico",
    line: "Linha tradicional",
    origin: "Cerrado Mineiro",
    altitude: "1.050 m",
    notes: ["Chocolate", "Caramelo", "Castanhas"],
    roast: 3,
    roastLabel: "Torra média",
    weight: "250 g",
    image: classicoImage,
    hoverImage: classicoHover,
    imageAlt: "Embalagem kraft do café Clássico, do Cerrado Mineiro",
  },
  {
    slug: "intenso",
    name: "Intenso",
    line: "Linha intensa",
    origin: "Sul de Minas",
    altitude: "1.100 m",
    notes: ["Chocolate amargo", "Cacau", "Nozes"],
    roast: 4,
    roastLabel: "Torra média-escura",
    weight: "250 g",
    image: intensoImage,
    hoverImage: intensoHover,
    imageAlt: "Embalagem marrom do café Intenso, do Sul de Minas",
  },
  {
    slug: "honey",
    name: "Honey",
    line: "Processo Honey",
    origin: "Mogiana Paulista",
    altitude: "950 m",
    notes: ["Mel", "Pêssego", "Açúcar mascavo"],
    roast: 3,
    roastLabel: "Torra média",
    weight: "250 g",
    image: melImage,
    hoverImage: melHover,
    imageAlt: "Embalagem dourada do café Honey, da Mogiana Paulista",
  },
  {
    slug: "frutado",
    name: "Frutado",
    line: "Linha frutada",
    origin: "Mantiqueira de Minas",
    altitude: "1.400 m",
    notes: ["Frutas vermelhas", "Mel"],
    roast: 2,
    roastLabel: "Torra clara",
    weight: "250 g",
    image: frutadoImage,
    hoverImage: frutadoHover,
    imageAlt:
      "Embalagem cor de terracota do café Frutado, da Mantiqueira de Minas",
  },
  {
    slug: "floral",
    name: "Floral",
    line: "Linha floral",
    origin: "Chapada Diamantina",
    altitude: "1.200 m",
    notes: ["Jasmim", "Bergamota", "Chá"],
    roast: 2,
    roastLabel: "Torra clara",
    weight: "250 g",
    image: floralImage,
    hoverImage: floralHover,
    imageAlt: "Embalagem verde-oliva do café Floral, da Chapada Diamantina",
  },
  {
    slug: "exotico",
    name: "Exótico",
    line: "Linha exótica",
    origin: "Matas de Minas",
    altitude: "1.000 m",
    notes: ["Frutas maduras", "Especiarias", "Uva"],
    roast: 2,
    roastLabel: "Torra clara",
    weight: "250 g",
    image: exoticoImage,
    hoverImage: exoticoHover,
    imageAlt: "Embalagem vinho do café Exótico, das Matas de Minas",
  },
  {
    slug: "reserva",
    name: "Reserva",
    line: "Linha Reserva",
    origin: "Mantiqueira de Minas",
    altitude: "1.450 m",
    notes: ["Frutas amarelas", "Mel", "Flor de laranjeira"],
    roast: 2,
    roastLabel: "Torra clara",
    weight: "250 g",
    image: reservaImage,
    hoverImage: reservaHover,
    imageAlt:
      "Embalagem lilás e creme do café Reserva, da Mantiqueira de Minas",
  },
  {
    slug: "descafeinado",
    name: "Descafeinado",
    line: "Linha descafeinada",
    origin: "Sul de Minas",
    altitude: "1.100 m",
    notes: ["Chocolate", "Avelã", "Caramelo"],
    roast: 3,
    roastLabel: "Torra média",
    decaf: true,
    weight: "250 g",
    image: descafeinadoImage,
    hoverImage: descafeinadoHover,
    imageAlt:
      "Embalagem azul-acinzentada do café Descafeinado, do Sul de Minas",
  },
];

const featuredSlugs = ["classico", "frutado", "floral"];

export const featuredCoffees = featuredSlugs
  .map((slug) => coffees.find((coffee) => coffee.slug === slug))
  .filter((coffee): coffee is Coffee => coffee !== undefined);
