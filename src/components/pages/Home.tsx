import { FeaturedCoffees } from "./sections/FeaturedCoffees";
import { Hero } from "./sections/Hero";
import { Process } from "./sections/Process";
import { Quote } from "./sections/Quote";
import { Subscription } from "./sections/Subscription";
import { Values } from "./sections/Values";

export default function Home() {
  return (
    <main>
      {/*HERO*/}
      <Hero />
      {/*VALORES*/}
      <Values />
      {/*CAFES EM DESTAQUE*/}
      <FeaturedCoffees />
      {/*PROCESSO*/}
      <Process />
      {/*CITAÇÃO*/}
      <Quote />
      {/*ASSINATURA*/}
      <Subscription />
    </main>
  );
}
