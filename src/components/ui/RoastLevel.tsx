import { cn } from "@/lib/utils";

export function RoastLevel({ level, label }: { level: number; label: string }) {
  return (
    <span className="flex items-center gap-2 text-sm text-muted">
      <span
        role="img"
        aria-label={`${label}, nível ${level} de 5`}
        className="flex gap-1"
      >
        {Array.from({ length: 5 }, (_, i) => (
          <i
            key={i}
            className={cn(
              "size-2.5 rounded-full border border-accent-dark",
              i < level && "bg-accent-dark",
            )}
          />
        ))}
      </span>
      {label}
    </span>
  );
}
