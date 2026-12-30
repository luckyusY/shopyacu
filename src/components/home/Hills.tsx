import { Bag } from "@/components/brand/Bag";
import { INK, LEAF } from "@/components/brand/shapes";

const ROOFS = ["#c4622d", "#a8472a", "#5b7fa3", "#c97b3b", "#7d8790"];
/** Homes on the slopes: where, how big and which roof. */
const HOUSES = [
  [36, 372, 0.9, 0], [92, 352, 0.8, 2], [150, 344, 0.95, 1], [214, 346, 0.8, 3], [276, 352, 1, 0], [338, 366, 0.85, 4], [398, 384, 1, 1],
  [478, 372, 0.9, 0], [532, 354, 0.85, 3], [586, 344, 1, 1], [866, 382, 0.9, 0], [916, 364, 1, 2], [972, 350, 0.85, 1], [1034, 342, 1, 3],
  [1098, 342, 0.9, 0], [1160, 350, 1, 4], [1222, 366, 0.85, 1], [1290, 360, 1, 0], [1352, 352, 0.9, 2], [1410, 354, 1, 3],
  [120, 418, 1.25, 1], [262, 408, 1.2, 0], [392, 424, 1.3, 2], [604, 432, 1.25, 0], [702, 420, 1.2, 3], [842, 416, 1.3, 1], [1074, 430, 1.25, 0], [1196, 416, 1.3, 2], [1330, 414, 1.2, 1],
];

const Tree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0v-26" stroke="#5a3d28" strokeWidth="6" strokeLinecap="round" />
    <path d="M-24 -26a18 18 0 0 1 8 -30a20 20 0 0 1 36 2a16 16 0 0 1 4 28Z" fill="var(--tree)" />
  </g>
);

const Banana = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="var(--tree)" strokeLinecap="round">
    <path d="M0 0v-24" strokeWidth="7" />
    <path d="M0 -22q-10 -28 -38 -16M0 -22q-2 -32 -24 -40M0 -22q6 -32 28 -36M0 -22q14 -22 40 -8" strokeWidth="9" />
  </g>
);

/** Kigali's hills, with the dome of the Convention Centre on the ridge. Colours follow the sky. */
export function Hills() {
  return (
    <svg viewBox="0 230 1440 330" preserveAspectRatio="xMidYMax slice" aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[max(19rem,23.5vw)] w-full">
      <path d="M0 330C120 262 240 262 360 316C470 250 610 236 740 300C860 246 1010 232 1130 292C1240 250 1350 256 1440 300V560H0Z" fill="var(--hill-1)" />
      <path d="M0 392C160 318 300 330 430 388C560 322 720 316 850 376C980 330 1120 318 1240 372C1320 344 1390 344 1440 360V560H0Z" fill="var(--hill-2)" />
      <g transform="translate(62 -6)">
        <path d="M640 346C638 290 664 262 700 262S762 290 760 346Z" fill="var(--dome)" />
        <g fill="none" strokeWidth="6">
          <path d="M643 330Q700 344 757 330" stroke="var(--dome-1)" />
          <path d="M646 311Q700 325 754 311" stroke="var(--dome-2)" />
          <path d="M653 293Q700 306 747 293" stroke="var(--dome-3)" />
          <path d="M666 276Q700 286 734 276" stroke="var(--dome-1)" />
        </g>
        <path d="M764 316h70v36h-70z" fill="var(--dome)" />
        <path d="M770 324h58M770 334h58" stroke="var(--window)" strokeWidth="4" strokeDasharray="8 5" />
      </g>
      <path d="M0 450C180 380 330 392 500 446C680 396 860 386 1010 440C1150 396 1300 392 1440 428V560H0Z" fill="var(--hill-3)" />
      {HOUSES.map(([x, y, s, roof]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-13 0h26v15h-26z" fill="var(--wall)" />
          <path d="M-17 1L-9 -9H9L17 1Z" fill={ROOFS[roof]} />
          <path d="M-8 5h5v5h-5zM4 5h5v5H4z" fill="var(--window)" />
        </g>
      ))}
      {/* Terraced fields */}
      <g fill="none" stroke="var(--terrace)" strokeWidth="3" strokeLinecap="round">
        <path d="M40 462C170 414 300 416 420 448M20 482C160 434 310 436 452 470M700 452C810 420 930 420 990 446M664 474C790 440 930 438 1010 466M1130 442C1240 418 1340 416 1424 436M1100 464C1230 436 1350 436 1430 456" />
      </g>
      <path d="M0 516C260 470 520 478 760 500C1000 468 1240 462 1440 484V560H0Z" fill="var(--hill-4)" />
      <Tree x={70} y={512} s={1.1} /><Tree x={118} y={506} s={0.8} /><Banana x={210} y={498} s={0.9} /><Banana x={452} y={494} />
      <Tree x={520} y={496} s={0.95} /><Tree x={1020} y={486} s={0.9} /><Banana x={944} y={490} s={0.95} /><Tree x={1392} y={492} s={1.2} />
      <path d="M0 538H1440V560H0Z" fill="var(--road)" />
      <path d="M0 549H1440" stroke="var(--road-line)" strokeWidth="2.5" strokeDasharray="26 22" />
    </svg>
  );
}

/** A delivery on its way, with our bag on the back seat. */
export function Moto() {
  return (
    <svg viewBox="0 0 168 116" aria-hidden className="moto absolute bottom-1.5 left-0 w-24 md:w-32">
      <g transform="translate(-1 6) scale(.25) translate(-352 -42)"><Bag /></g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 94L58 74H98" stroke={INK} strokeWidth="6" />
        <path d="M119 44L134 94" stroke={INK} strokeWidth="6" />
      </g>
      <path d="M42 70C52 62 70 65 84 66C92 52 108 49 120 55L113 78C96 85 62 85 48 80Z" fill="#d6202b" />
      <path d="M75 66L95 82L88 96" fill="none" stroke="#38507e" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M66 67C62 45 70 30 82 30C95 31 97 48 91 67Z" fill={LEAF} />
      <path d="M83 41L104 52L118 43" fill="none" stroke={LEAF} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="87" cy="17" r="14" fill="#2f8557" />
      <path d="M90 10h11v11H90q-3 -5 0 -11Z" fill={INK} />
      {[36, 134].map((x) => (
        <g key={x} transform={`translate(${x} 95)`}>
          <circle r="16.5" fill="none" stroke={INK} strokeWidth="7" />
          <path className="moto-wheel" d="M0 -13V13M-13 0H13" stroke="#a9aeb5" strokeWidth="2.5" />
        </g>
      ))}
    </svg>
  );
}
