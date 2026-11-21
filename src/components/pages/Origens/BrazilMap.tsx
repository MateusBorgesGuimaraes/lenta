import { useMemo } from "react";
import Brazil from "@svg-maps/brazil";
import { getStateBoxes } from "@/lib/map";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import type { Farm } from "@/types";

interface BrazilMapProps {
  farms: Farm[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const ZOOM_TO_REGION = false;

export function BrazilMap({ farms, selectedId, onSelect }: BrazilMapProps) {
  const boxes = useMemo(() => getStateBoxes(), []);
  const compact = useMediaQuery("(max-width: 639px)");
  const zoom = ZOOM_TO_REGION || compact;

  const farmStates = new Set<string>(farms.map((f) => f.stateId));
  const selectedState = farms.find((f) => f.id === selectedId)?.stateId;

  const [vx, vy, vw, vh] = Brazil.viewBox.split(" ").map(Number);
  let view = { x: vx, y: vy, w: vw, h: vh };

  if (zoom && boxes) {
    const regionBoxes = [...farmStates].map((id) => boxes[id]).filter(Boolean);
    if (regionBoxes.length) {
      const minX = Math.min(...regionBoxes.map((b) => b.x));
      const minY = Math.min(...regionBoxes.map((b) => b.y));
      const maxX = Math.max(...regionBoxes.map((b) => b.x + b.width));
      const maxY = Math.max(...regionBoxes.map((b) => b.y + b.height));
      const pad = Math.max(maxX - minX, maxY - minY) * 0.45;
      view = {
        x: minX - pad,
        y: minY - pad,
        w: maxX - minX + pad * 2,
        h: maxY - minY + pad * 2,
      };
    }
  }

  const unit = view.w / 100;

  const pin = compact ? 1.4 : 1;

  return (
    <svg
      viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
      role="group"
      aria-label="Mapa do Brasil com as fazendas parceiras"
      className="h-auto w-full overflow-hidden"
    >
      <g aria-hidden="true">
        {Brazil.locations.map((location) => (
          <path
            key={location.id}
            d={location.path}
            vectorEffect="non-scaling-stroke"
            className={cn(
              "stroke-ink/20 stroke-1 transition-colors duration-300 motion-reduce:transition-none",
              location.id === selectedState
                ? "fill-accent/35"
                : farmStates.has(location.id)
                  ? "fill-accent/15"
                  : "fill-bg",
            )}
          />
        ))}
      </g>

      {boxes &&
        farms.map((farm) => {
          const box = boxes[farm.stateId];
          if (!box) return null;

          const cx = box.x + box.width * farm.pin.x;
          const cy = box.y + box.height * farm.pin.y;
          const selected = farm.id === selectedId;
          const labelOnLeft = farm.pin.x > 0.6;

          return (
            <g
              key={farm.id}
              role="button"
              tabIndex={0}
              aria-label={`${farm.name}, ${farm.city}`}
              aria-pressed={selected}
              onClick={() => onSelect(farm.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(farm.id);
                }
              }}
              className="group cursor-pointer outline-none"
            >
              <circle
                cx={cx}
                cy={cy}
                r={unit * 3.6 * pin}
                className="fill-transparent"
              />

              <circle
                cx={cx}
                cy={cy}
                r={unit * 2.9 * pin}
                strokeWidth={unit * 0.4}
                className="fill-none stroke-ink opacity-0 group-focus-visible:opacity-100"
              />

              {selected && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={unit * 2.6 * pin}
                  className="fill-accent/30"
                />
              )}

              <circle
                cx={cx}
                cy={cy}
                r={(selected ? unit * 1.7 : unit * 1.25) * pin}
                strokeWidth={unit * 0.4}
                className={cn(
                  "stroke-bg transition-all duration-300 motion-reduce:transition-none",
                  selected
                    ? "fill-accent-dark"
                    : "fill-accent group-hover:fill-accent-dark",
                )}
              />

              {selected && (
                <text
                  aria-hidden="true"
                  x={cx + (labelOnLeft ? -unit * 3.2 : unit * 3.2)}
                  y={cy + unit * 0.8}
                  textAnchor={labelOnLeft ? "end" : "start"}
                  fontSize={unit * 2.3}
                  strokeWidth={unit * 0.7}
                  paintOrder="stroke"
                  className="fill-ink stroke-bg font-medium max-sm:hidden"
                >
                  {farm.city}
                </text>
              )}
            </g>
          );
        })}
    </svg>
  );
}
