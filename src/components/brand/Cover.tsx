import type { LookId } from "@/lib/moments";
import { MascotArt, MASCOT_BOX } from "./Mascot";
import { INK } from "./shapes";
import { THINGS, type ThingId } from "./things";

const HOUR = {
  morning: { sky: "#ffe7b0", glow: "#fff6df", far: "#d9d08a", near: "#9cc463", ground: "#7fb04c", limb: INK, wall: "#fff" },
  day: { sky: "#c3e4f5", glow: "#e6f5fc", far: "#b4d79b", near: "#8cc063", ground: "#6fa947", limb: INK, wall: "#fff" },
  field: { sky: "#dff0cd", glow: "#f3fae9", far: "#b9da98", near: "#92c668", ground: "#73ac46", limb: INK, wall: "#fff" },
  pink: { sky: "#fbd3de", glow: "#ffedf2", far: "#e9b3a6", near: "#a9c878", ground: "#86b354", limb: INK, wall: "#fff" },
  night: { sky: "#2c3668", glow: "#46539a", far: "#27305e", near: "#1f284f", ground: "#182040", limb: "#c9d1f2", wall: "#ffd97a" },
  quiet: { sky: "#d5d8dd", glow: "#dfe2e6", far: "#b9bdc4", near: "#a2a7af", ground: "#8a8f98", limb: INK, wall: "#eceef0" },
};

export type CoverArt = {
  /** What the bag wears. Any look from the logo's wardrobe. */
  look: LookId;
  /** What stands next to it. */
  thing: ThingId;
  /** The light over the hills. */
  time: keyof typeof HOUR;
};

const HOMES = [[588, 452, 1.1], [632, 446, 0.9], [676, 452, 1], [1062, 470, 1.15], [1112, 462, 0.95], [1158, 470, 1.1], [40, 470, 1.1], [92, 458, 0.9]];

/** Kigali's hills with the bag standing in front, 1200 wide. Without a look, only the hills. */
export function Scene({ look, time, height = 675 }: { look: LookId | null; time: CoverArt["time"]; height?: number }) {
  const light = HOUR[time];
  const drop = height - 675;
  const [x, y, w, h] = MASCOT_BOX.split(" ").map(Number);
  const scale = 1.14;

  return (
    <>
      <path d={`M0 0H1200V${height}H0Z`} fill={light.sky} />
      <circle cx="352" cy={330 + drop} r="262" fill={light.glow} />
      {time === "night" ? <g fill="#fff"><circle cx="620" cy="70" r="4" /><circle cx="1110" cy="60" r="5" /><circle cx="560" cy="180" r="3" /><circle cx="70" cy="90" r="4" /><circle cx="860" cy="40" r="3" /></g> : null}
      <g transform={`translate(0 ${drop})`}>
        <path d="M0 440C160 372 300 386 440 432C590 384 760 380 900 430C1010 392 1110 392 1200 420V675H0Z" fill={light.far} />
        <path d="M0 506C190 440 380 448 580 500C760 452 980 450 1200 498V675H0Z" fill={light.near} />
        {HOMES.map(([hx, hy, s]) => (
          <g key={hx} transform={`translate(${hx} ${hy}) scale(${s})`}><path d="M-14 0h28v17h-28z" fill={light.wall} /><path d="M-19 1L-10 -10H10L19 1Z" fill="#b9552e" /></g>
        ))}
        <path d="M0 572C300 540 820 540 1200 566V675H0Z" fill={light.ground} />
        {look ? (
          <>
            <ellipse cx="352" cy="592" rx="150" ry="17" fill="#000" opacity=".14" />
            <svg x={352 - 193 * scale} y={594 - 438 * scale} width={w * scale} height={h * scale} viewBox={`${x} ${y} ${w} ${h}`} overflow="visible"><MascotArt look={look} limb={light.limb} /></svg>
          </>
        ) : null}
      </g>
    </>
  );
}

/** The picture on top of an answer. */
export function Cover({ look, thing, time }: CoverArt) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
      <Scene look={look} time={time} />
      <ellipse cx="846" cy="594" rx="238" ry="18" fill="#000" opacity=".14" />
      <g transform="translate(846 372) scale(1.3)">{THINGS[thing]}</g>
    </svg>
  );
}
