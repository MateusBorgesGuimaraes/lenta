import Brazil from "@svg-maps/brazil";

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

const SVG_NS = "http://www.w3.org/2000/svg";
let cache: Record<string, Box> | null = null;

export function getStateBoxes(): Record<string, Box> | null {
  if (cache) return cache;
  if (typeof document === "undefined") return null;

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", Brazil.viewBox);
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText =
    "position:absolute;width:0;height:0;visibility:hidden;pointer-events:none";
  document.body.appendChild(svg);

  const boxes: Record<string, Box> = {};
  for (const location of Brazil.locations) {
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", location.path);
    svg.appendChild(path);
    const { x, y, width, height } = path.getBBox();
    boxes[location.id] = { x, y, width, height };
  }

  document.body.removeChild(svg);
  cache = boxes;
  return boxes;
}
