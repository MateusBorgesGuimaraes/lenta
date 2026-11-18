import { cn } from "@/lib/utils";
import type { CoffeeDetails } from "@/types";

const rows: { key: keyof CoffeeDetails["sensory"]; label: string }[] = [
  { key: "sweetness", label: "Doçura" },
  { key: "acidity", label: "Acidez" },
  { key: "body", label: "Corpo" },
  { key: "bitterness", label: "Amargor" },
  { key: "aroma", label: "Aroma" },
];

export function SensoryProfile({
  sensory,
}: {
  sensory: CoffeeDetails["sensory"];
}) {
  return (
    <ul className="grid gap-5">
      {rows.map(({ key, label }) => {
        const value = sensory[key];
        return (
          <li
            key={key}
            className="grid grid-cols-[6rem_1fr] items-center gap-4"
          >
            <span className="font-medium">{label}</span>
            <span
              role="img"
              aria-label={`${label}: ${value} de 5`}
              className="grid grid-cols-5 gap-1.5"
            >
              {Array.from({ length: 5 }, (_, i) => (
                <i
                  key={i}
                  className={cn(
                    "h-3 border border-accent-dark",
                    i < value && "bg-accent-dark",
                  )}
                />
              ))}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
