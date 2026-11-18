import { cn } from "@/lib/utils";
import machineImage from "../../../assets/images/machine.jpg";
import coffeImage from "../../../assets/images/coffe.jpg";
import farmerImage from "../../../assets/images/farmer.jpg";

const values = [
  {
    image: machineImage,
    label: "Torra",
    title: "Torra sob demanda",
    text: "Cada lote é torrado na semana do envio. Café fresco de verdade.",
  },
  {
    image: coffeImage,
    label: "Origem",
    title: "Origem rastreável",
    text: "Você sabe a fazenda, a altitude e o produtor de cada pacote.",
  },
  {
    image: farmerImage,
    label: "Preço",
    title: "Preço justo",
    text: "Pagamos acima do mercado para quem planta bem.",
  },
];

const corners = [
  "-left-1.5 -top-1.5 border-l-2 border-t-2",
  "-right-1.5 -top-1.5 border-r-2 border-t-2",
  "-bottom-1.5 -left-1.5 border-b-2 border-l-2",
  "-bottom-1.5 -right-1.5 border-b-2 border-r-2",
];

function FramedImage({ src, label }: { src: string; label: string }) {
  return (
    <div className="relative mb-9">
      <span className="label absolute -top-2.5 left-1/2 z-10 -translate-x-1/2 bg-bg px-3 transition-colors duration-300 group-hover:text-accent-dark">
        {label}
      </span>

      <div className="border border-line p-2 transition-colors duration-300 group-hover:border-accent">
        <div className="border border-line bg-surface p-5 transition-colors duration-300 group-hover:border-accent/60">
          <img
            src={src}
            alt=""
            loading="lazy"
            className="size-52 object-contain transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
        </div>
      </div>

      {corners.map((position) => (
        <span
          key={position}
          aria-hidden="true"
          className={cn(
            "absolute size-3 border-accent-dark opacity-0 transition-[width,height,opacity] duration-300 ease-out",
            "group-hover:size-6 group-hover:opacity-100 motion-reduce:transition-none",
            position,
          )}
        />
      ))}
    </div>
  );
}

export const Values = () => {
  return (
    <section className="border-y border-line">
      <ul className="wrapper grid grid-cols-1 md:grid-cols-3">
        {values.map(({ image, title, text, label }) => (
          <li
            key={title}
            className={cn(
              "group flex flex-col items-center px-8 py-14 text-center",
              "border-b border-line last:border-b-0",
              "md:border-b-0 md:border-r md:last:border-r-0",
            )}
          >
            <FramedImage src={image} label={label} />
            <h3 className="text-2xl">{title}</h3>
            <p className="mt-3 max-w-[28ch] text-pretty text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};
