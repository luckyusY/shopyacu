import type { LookId } from "@/lib/moments";
import { Bag } from "./Bag";
import { LOOKS, type Look } from "./looks";
import { INK, LEAF, LEAF_SHAPE, LOGO_BOX, ORANGE, SHOP_LETTERS, SWOOSH, WHEELS, YACU_LETTERS } from "./shapes";

const paint = (color: Look["shop"], fallback: string, index: number) =>
  typeof color === "string" ? color : (color?.[index] ?? fallback);

/** The wordmark, dressed for a day. Without a look it is the original logo. */
export function LogoArt({ look, className = "", light = false }: { look?: LookId | null; className?: string; light?: boolean }) {
  const dress: Look = (look && LOOKS[look]) || {};
  const leaf = dress.leaf === undefined ? LEAF : dress.leaf;

  return (
    <svg viewBox={LOGO_BOX} role="img" aria-label="Shopyacu" className={`overflow-visible ${className}`}>
      {SHOP_LETTERS.map((d, index) => <path key={d} d={d} fillRule="evenodd" fill={paint(dress.shop, ORANGE, index)} />)}
      {YACU_LETTERS.map((d, index) => <path key={d} d={d} fill={light ? "#fff" : paint(dress.yacu, INK, index)} />)}
      <path d={SWOOSH} fill={dress.swoosh ?? ORANGE} />
      {WHEELS.map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>{dress.wheel ?? <circle r="21.1" fill={ORANGE} />}</g>
      ))}
      {dress.sky ? <g className="logo-sky">{dress.sky}</g> : null}
      {typeof leaf === "string" ? <path d={LEAF_SHAPE} fill={leaf} /> : <g transform="translate(905 126)"><g className="bag-pop">{leaf}</g></g>}
      <Bag look={dress} />
    </svg>
  );
}
