import type { LookId } from "@/lib/moments";
import { Bag } from "./Bag";
import { LOOKS, type Look } from "./looks";

type Props = {
  look?: LookId | null;
  /** How much empty space around the bag: 0.3 adds 30%. */
  room?: number;
  background?: string;
};

/** The bag alone, for the browser tab and the phone's home screen. */
export function AppIcon({ look, room = 0, background }: Props) {
  const dress: Look = (look && LOOKS[look]) || {};
  // Hats, umbrellas and flags stand higher than the handle.
  const tall = Boolean(dress.hat || dress.behind || dress.noHandle);
  const side = (tall ? 344 : 264) * (1 + room);
  const x = 449.5 - side / 2;
  const y = (tall ? 134 : 174) - side / 2;

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`${x} ${y} ${side} ${side}`} width="512" height="512">
      {background ? <path d={`M${x} ${y}h${side}v${side}h-${side}Z`} fill={background} /> : null}
      <Bag look={dress} size="character" />
    </svg>
  );
}
