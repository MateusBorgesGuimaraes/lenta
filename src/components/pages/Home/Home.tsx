import { FeaturedCoffees } from "./FeaturedCoffees";
import { Hero } from "./Hero";
import { Process } from "./Process";
import { Quote } from "./Quote";
import { Subscription } from "./Subscription";
import { Values } from "./Values";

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
