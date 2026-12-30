import type { ReactNode } from "react";
import type { LookId } from "@/lib/moments";
import { CRESCENT, HEART, INK, LEAF, ORANGE, STAR } from "./shapes";

/** "none" is for remembrance: a plain bag, without a face. */
export type Face = "happy" | "love" | "asleep" | "none";

/**
 * One outfit for the logo and for the shop's character. `hat`, `eyes` and
 * `behind` are drawn from the middle of the bag's top edge, `leaf` and `wheel`
 * around their own centre, `sky` over the whole logo, `hand` at the hand.
 */
export type Look = {
  shop?: string | readonly string[];
  yacu?: string | readonly string[];
  bag?: string;
  swoosh?: string;
  leaf?: string | ReactNode;
  wheel?: ReactNode;
  face?: Face;
  hat?: ReactNode;
  /** The hat sits where the handle is, so the handle is left out. */
  noHandle?: boolean;
  eyes?: ReactNode;
  mouth?: ReactNode;
  behind?: ReactNode;
  sky?: ReactNode;
  hand?: ReactNode;
};

const RED = "#d6202b";
const GOLD = "#ffc21a";
const PINK = "#f0598f";
const PURPLE = "#7c3aed";
const EDGE = "#cfd3d9";
const FLAG = { blue: "#00a1de", yellow: "#fad201", green: "#20603d" };

const Flower = ({ petal = PINK, heart = GOLD, r = 16 }: { petal?: string; heart?: string; r?: number }) => (
  <>
    {[0, 72, 144, 216, 288].map((turn) => (
      <circle key={turn} cx="0" cy={-r * 1.12} r={r} fill={petal} transform={`rotate(${turn})`} />
    ))}
    <circle r={r * 0.8} fill={heart} />
  </>
);

/** A strip of a waving flag, 90 wide. */
const strip = (y: number, height: number) => `M0 ${y}q22 -13 45 0t45 0v${height}q-22 13 -45 0t-45 0Z`;
const Flag = () => (
  <>
    <path d={strip(0, 60)} fill={FLAG.green} />
    <path d={strip(0, 46)} fill={FLAG.yellow} />
    <path d={strip(0, 31)} fill={FLAG.blue} />
    <circle cx="71" cy="17" r="8" fill={FLAG.yellow} />
  </>
);

const Sunglasses = ({ lens = INK }: { lens?: string }) => (
  <>
    <path d="M-18 8Q3 -2 24 8" fill="none" stroke={lens} strokeWidth="7" />
    <path d="M-71 -6H-12Q-10 28 -40 30Q-70 28 -71 -6ZM18 -6H79Q80 28 48 30Q18 28 18 -6Z" fill={lens} />
    <path d="M-60 2L-48 18M29 2L41 18" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
  </>
);

const Confetti = ({ colors }: { colors: string[] }) => (
  <>
    {[[330, 34, 20], [560, 62, -30], [640, 96, 40], [742, 78, 10], [820, 108, -40], [1010, 84, 30], [1100, 112, -15], [1190, 80, 50], [1300, 104, -35], [1410, 82, 15], [130, 98, -20], [196, 66, 35]].map(([x, y, turn], index) => (
      <rect key={x} x="-9" y="-6" width="18" height="12" rx="3" fill={colors[index % colors.length]} transform={`translate(${x} ${y}) rotate(${turn})`} />
    ))}
  </>
);

const Bunting = () => (
  <>
    <path d="M560 58Q1000 122 1452 58" fill="none" stroke={INK} strokeWidth="5" />
    {[600, 690, 780, 870, 960, 1050, 1140, 1230, 1320, 1410].map((x, index) => {
      const t = (x - 560) / 892;
      const y = 58 + 128 * t * (1 - t);
      return <path key={x} d={`M${x - 25} ${y}H${x + 25}L${x} ${y + 42}Z`} fill={[FLAG.blue, FLAG.yellow, FLAG.green][index % 3]} />;
    })}
  </>
);

const Lights = () => (
  <>
    <path d="M556 66Q700 128 850 78T1150 88T1452 66" fill="none" stroke={FLAG.green} strokeWidth="6" />
    {[[610, 86, RED], [700, 101, GOLD], [788, 92, "#2a9d5c"], [1000, 94, GOLD], [1088, 97, RED], [1180, 96, "#2a9d5c"], [1272, 98, GOLD], [1362, 90, RED]].map(([x, y, color]) => (
      <ellipse key={x} cx={x} cy={Number(y) + 13} rx="11" ry="15" fill={String(color)} />
    ))}
  </>
);

const Zzz = () => (
  <g fill="none" stroke="#5a6bc4" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M536 96h22l-22 26h22" />
    <path d="M578 52h30l-30 34h30" />
  </g>
);

const Drops = () => (
  <g fill="#3a9bd9">
    {[[322, 62], [352, 112], [576, 58], [606, 108], [760, 92], [1010, 84], [1130, 108], [1250, 82], [1390, 104], [150, 96], [196, 52]].map(([x, y]) => (
      <path key={x} d={`M${x} ${y}q10 15 0 22q-10 -7 0 -22Z`} />
    ))}
  </g>
);

const Gift = ({ box = RED, ribbon = GOLD }: { box?: string; ribbon?: string }) => (
  <g transform="translate(6 4)">
    <rect x="-32" y="-26" width="64" height="54" rx="6" fill={box} />
    <path d="M-7 -26h14v54h-14zM-32 -8h64v11h-64z" fill={ribbon} />
    <path d="M0 -26C-12 -52 -36 -46 -26 -28ZM0 -26C12 -52 36 -46 26 -28Z" fill={ribbon} />
  </g>
);

const Book = () => (
  <g transform="translate(8 0) rotate(8)">
    <path d="M0 -20C-14 -30 -34 -30 -42 -26V26C-34 22 -14 22 0 32C14 22 34 22 42 26V-26C34 -30 14 -30 0 -20Z" fill="#3a9bd9" />
    <path d="M0 -14C-12 -22 -28 -22 -35 -19V18C-28 15 -12 16 0 24C12 16 28 15 35 18V-19C28 -22 12 -22 0 -14Z" fill="#fff" />
    <path d="M0 -14V24" stroke={EDGE} strokeWidth="4" />
  </g>
);

const FlagOnStick = () => (
  <g transform="translate(0 6)">
    <path d="M0 34V-92" stroke={INK} strokeWidth="7" strokeLinecap="round" />
    <g transform="translate(2 -90) scale(.86)"><Flag /></g>
  </g>
);

const SantaHat = (
  <>
    <path d="M-60 -8C-52 -64 -22 -110 32 -114C78 -116 110 -90 119 -50C98 -72 76 -66 64 -8Z" fill={RED} />
    <path d="M66 -14C74 -56 92 -74 119 -50" fill="none" stroke="#a3141d" strokeWidth="6" />
    <rect x="-74" y="-22" width="150" height="27" rx="13.5" fill="#fff" stroke={EDGE} strokeWidth="3" />
    <circle cx="119" cy="-42" r="18" fill="#fff" stroke={EDGE} strokeWidth="3" />
  </>
);

const NightCap = (
  <>
    <path d="M66 -8C58 -64 28 -110 -26 -114C-72 -116 -104 -90 -113 -50C-92 -72 -70 -66 -58 -8Z" fill="#4555ad" />
    <path d={STAR} fill="#ffe08a" transform="translate(6 -58) scale(.8)" />
    <rect x="-70" y="-22" width="146" height="27" rx="13.5" fill="#dfe4ff" />
    <circle cx="-113" cy="-42" r="17" fill="#ffe08a" />
  </>
);

const PartyHat = (
  <>
    <path d="M-52 0L4 -124L60 0Q4 14 -52 0Z" fill={LEAF} />
    <path d="M-17 -78L25 -78L35 -56H-27ZM-37 -34H45L54 -12H-47Z" fill={GOLD} />
    <circle cx="4" cy="-124" r="17" fill={RED} />
  </>
);

const Headscarf = (
  <>
    <path d="M-72 6C-84 -26 -108 -58 -92 -86C-70 -120 -24 -128 14 -124C66 -120 112 -98 108 -66C104 -40 86 -22 78 6C32 -12 -26 -12 -72 6Z" fill={PURPLE} />
    <path d="M-66 -10C-60 -56 -30 -92 14 -108M-32 -14C-22 -48 6 -78 48 -94M14 -14C24 -40 48 -62 84 -74" fill="none" stroke="#b592ff" strokeWidth="9" strokeLinecap="round" />
    <path d="M-72 6C-26 -12 32 -12 78 6L82 -14C34 -34 -28 -34 -78 -14Z" fill={GOLD} />
  </>
);

const HardHat = (
  <>
    <path d="M-66 -4C-70 -84 76 -84 72 -4Z" fill={GOLD} />
    <path d="M-15 -62Q3 -72 21 -62V-6H-15Z" fill="#ffe08a" />
    <rect x="-90" y="-16" width="186" height="20" rx="10" fill="#e8a200" />
  </>
);

const ChefHat = (
  <g fill="#fff" stroke={INK} strokeWidth="8" strokeLinejoin="round">
    <path d="M-48 0V-40C-98 -48 -88 -106 -40 -98C-26 -134 34 -134 46 -98C94 -106 104 -48 54 -40V0Q3 10 -48 0Z" />
    <path d="M-48 -22Q3 -12 54 -22" fill="none" />
  </g>
);

const GraduationCap = (
  <>
    <path d="M-52 -34V-2Q3 14 58 -2V-34Z" fill={INK} />
    <path d="M3 -92L112 -50L3 -10L-106 -50Z" fill="#454850" />
    <path d="M3 -50L90 -38V0" fill="none" stroke={GOLD} strokeWidth="8" strokeLinecap="round" />
    <circle cx="90" cy="4" r="11" fill={GOLD} />
  </>
);

/** The lid of an agaseke, the woven peace basket. */
const BasketLid = (
  <>
    <path d="M-76 0C-60 -56 -26 -98 3 -126C32 -98 66 -56 82 0Q3 18 -76 0Z" fill="#f2dcae" />
    <g fill="none" strokeWidth="10" strokeLinejoin="round">
      <path d="M-66 -14l17 -19 17 19 18 -19 17 19 18 -19 17 19 17 -19 17 19" stroke="#8a2f17" />
      <path d="M-35 -58l13 -15 13 15 12 -15 13 15 13 -15 12 15" stroke={INK} />
    </g>
    <circle cx="3" cy="-126" r="11" fill="#8a2f17" />
  </>
);

const Fedora = (
  <>
    <path d="M-50 -10C-56 -74 -30 -92 3 -74C36 -92 62 -74 56 -10Z" fill="#454850" />
    <path d="M-52 -34Q3 -24 58 -34L57 -8H-51Z" fill={ORANGE} />
    <ellipse cx="3" cy="-7" rx="98" ry="14" fill={INK} />
  </>
);

const Cap = (
  <>
    <path d="M-60 0C-68 -80 66 -86 66 -2Q3 -12 -60 0Z" fill={LEAF} />
    <path d="M34 -20C82 -30 122 -16 134 4C136 13 122 13 112 9C88 0 62 -4 34 -2Z" fill={INK} />
    <circle cx="3" cy="-62" r="9" fill={INK} />
  </>
);

const SundayHat = (
  <>
    <ellipse cx="3" cy="-8" rx="108" ry="17" fill="#e7b04a" />
    <path d="M-54 -12C-58 -76 -28 -86 3 -80C34 -86 64 -76 60 -12Z" fill="#f4cd78" />
    <path d="M-56 -36Q3 -24 62 -36L61 -12Q3 0 -55 -12Z" fill={RED} />
    <g transform="translate(46 -36)"><Flower petal="#fff" r={13} /></g>
  </>
);

const FieldHat = (
  <>
    <path d="M-48 -14C-46 -66 -28 -74 3 -74C34 -74 52 -66 54 -14Z" fill={FLAG.green} />
    <path d="M-52 -18Q3 -34 58 -18L92 6Q3 -14 -86 6Z" fill="#2f8557" />
  </>
);

const Headphones = (
  <>
    <path d="M-72 34C-92 -106 98 -106 78 34" fill="none" stroke={INK} strokeWidth="15" />
    <rect x="-94" y="8" width="34" height="60" rx="16" fill={LEAF} />
    <rect x="70" y="8" width="34" height="60" rx="16" fill={LEAF} />
  </>
);

const Umbrella = (
  <>
    <path d="M3 -100V-2" stroke={INK} strokeWidth="9" />
    <path d="M-106 -22C-96 -84 -46 -106 3 -106C52 -106 102 -84 112 -22Q94 -40 76 -22Q58 -40 40 -22Q22 -40 3 -22Q-16 -40 -34 -22Q-52 -40 -70 -22Q-88 -40 -106 -22Z" fill={RED} />
    <path d="M-34 -22C-30 -64 -14 -92 3 -106C20 -92 36 -64 40 -22Q22 -40 3 -22Q-16 -40 -34 -22Z" fill={GOLD} />
  </>
);

const Clock = (
  <>
    <circle cx="-34" cy="-100" r="17" fill={ORANGE} />
    <circle cx="40" cy="-100" r="17" fill={ORANGE} />
    <circle cx="3" cy="-56" r="52" fill="#fff" stroke={INK} strokeWidth="11" />
    <path d="M3 -56V-80" stroke={INK} strokeWidth="11" strokeLinecap="round" />
    <path d="M3 -56L-15 -87" stroke={RED} strokeWidth="7" strokeLinecap="round" />
    <circle cx="3" cy="-56" r="8" fill={INK} />
  </>
);

const Hoe = (
  <g>
    <path d="M-92 168L104 -78" stroke="#a5713c" strokeWidth="13" strokeLinecap="round" />
    <path d="M82 -92L124 -58Q150 -76 158 -104Q118 -118 82 -92Z" fill="#6b7078" />
  </g>
);

const Sunrise = (
  <>
    {[-75, -50, -25, 0, 25, 50, 75].map((turn) => (
      <path key={turn} d="M-7 -104L0 -140L7 -104Z" fill={GOLD} transform={`translate(3 10) rotate(${turn})`} />
    ))}
    <circle cx="3" cy="10" r="96" fill="#ffd968" />
  </>
);

const Sun = (
  <>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
      <path key={turn} d="M-7 -36L0 -56L7 -36Z" fill={GOLD} transform={`rotate(${turn})`} />
    ))}
    <circle r="30" fill={GOLD} />
  </>
);

const Moustache = <path d="M4 62C-10 42 -38 42 -50 66C-30 62 -16 80 4 70C24 80 38 62 58 66C46 42 18 42 4 62Z" fill={INK} />;

const StarGlasses = (
  <>
    <path d="M-16 10H22" stroke={PINK} strokeWidth="8" />
    <path d={STAR} fill={PINK} transform="translate(-42 13) scale(1.95)" />
    <path d={STAR} fill={PINK} transform="translate(48 13) scale(1.95)" />
    <circle cx="-42" cy="13" r="9" fill={INK} />
    <circle cx="48" cy="13" r="9" fill={INK} />
  </>
);

const RoundGlasses = (
  <g fill="#fff" stroke={INK} strokeWidth="8">
    <path d="M-20 10Q3 0 26 10" fill="none" />
    <circle cx="-42" cy="13" r="23" />
    <circle cx="48" cy="13" r="23" />
    <circle cx="-42" cy="13" r="6" fill={INK} strokeWidth="0" />
    <circle cx="48" cy="13" r="6" fill={INK} strokeWidth="0" />
  </g>
);

const Mug = (
  <g transform="translate(4 0)">
    <path d="M24 -14h12a13 13 0 0 1 0 26h-12" fill="none" stroke={INK} strokeWidth="7" />
    <path d="M-26 -24h52v40a12 12 0 0 1 -12 12h-28a12 12 0 0 1 -12 -12z" fill="#fff" stroke={INK} strokeWidth="7" />
    <path d="M-10 -40q-8 -12 0 -22M10 -40q-8 -12 0 -22" fill="none" stroke={EDGE} strokeWidth="6" strokeLinecap="round" />
  </g>
);

const Flame = (
  <>
    <path d="M0 52C-34 40 -36 4 -14 -20C-4 -31 -2 -44 -4 -58C24 -42 42 -8 34 22C30 40 16 50 0 52Z" fill="#c9862b" />
    <path d="M2 46C-14 38 -16 16 0 0C14 12 22 32 2 46Z" fill="#f0cf8a" />
  </>
);

const Egg = ({ color, band }: { color: string; band: string }) => (
  <>
    <ellipse rx="22" ry="27" fill={color} />
    <path d="M-20 -7l8 8 8 -8 8 8 8 -8 8 8" fill="none" stroke={band} strokeWidth="6" strokeLinejoin="round" />
  </>
);

const Gear = (
  <>
    <circle r="19" fill="none" stroke={INK} strokeWidth="11" />
    <circle r="26" fill="none" stroke={INK} strokeWidth="9" strokeDasharray="10.2 10.2" />
  </>
);

const PriceTag = (
  <g transform="translate(6 -4) rotate(-38)">
    <path d="M-62 0Q-84 -30 -108 -14" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    <path d="M-72 0L-42 -34H58Q68 -34 68 -24V24Q68 34 58 34H-42Z" fill={ORANGE} />
    <circle cx="-44" r="9" fill="#fff" />
    <path d="M-8 18L30 -18" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
    <circle cx="-6" cy="-12" r="9" fill="#fff" />
    <circle cx="30" cy="14" r="9" fill="#fff" />
  </g>
);

const Heart = <path d={HEART} fill="#e5264d" transform="scale(1.15)" />;

export const LOOKS: Record<LookId, Look> = {
  // Everyday looks
  monday: { hat: Cap, noHandle: true, hand: Mug },
  tuesday: { hat: Headphones, noHandle: true },
  wednesday: { hat: ChefHat, noHandle: true, hand: <g transform="rotate(12)"><path d="M0 30V-34" stroke={INK} strokeWidth="8" strokeLinecap="round" /><ellipse cy="-50" rx="17" ry="22" fill="#a5713c" /></g> },
  thursday: { eyes: RoundGlasses, hand: <Book /> },
  friday: { eyes: StarGlasses, sky: <Confetti colors={[ORANGE, LEAF, GOLD, PINK]} /> },
  saturday: { eyes: <Sunglasses />, leaf: Sun },
  sunday: { hat: SundayHat, noHandle: true },
  rain: { hat: Umbrella, noHandle: true, sky: <Drops /> },
  sleepy: { hat: NightCap, noHandle: true, face: "asleep", sky: <Zzz />, leaf: <path d={CRESCENT} fill="#f1b93a" transform="scale(1.25)" /> },

  // Special days
  newyear: { hat: PartyHat, noHandle: true, sky: <Confetti colors={[ORANGE, LEAF, GOLD, RED]} />, wheel: <path d={STAR} fill={GOLD} transform="scale(1.45)" />, hand: <g><path d="M0 34V-26" stroke={INK} strokeWidth="6" strokeLinecap="round" /><path d={STAR} fill={GOLD} transform="translate(0 -44) scale(1.5)" /></g> },
  heroes: { leaf: <path d={STAR} fill={GOLD} transform="scale(2.5)" />, wheel: <path d={STAR} fill={FLAG.blue} transform="scale(1.45)" />, swoosh: FLAG.green, yacu: FLAG.blue, hand: <FlagOnStick /> },
  valentine: { face: "love", shop: "#e5264d", swoosh: "#e5264d", leaf: <path d={HEART} fill="#e5264d" transform="rotate(16) scale(2)" />, wheel: Heart, hand: <Gift box="#e5264d" ribbon="#ffd0da" /> },
  women: { hat: Headscarf, noHandle: true, shop: PURPLE, swoosh: PURPLE, leaf: <g fill={GOLD}><path d="M-40 52Q-8 24 14 -22" fill="none" stroke={LEAF} strokeWidth="9" /><circle cx="16" cy="-28" r="17" /><circle cx="-12" cy="-6" r="16" /><circle cx="28" cy="4" r="15" /><circle cx="-8" cy="26" r="13" /></g>, wheel: <circle r="21" fill={GOLD} />, hand: <g transform="translate(0 -30)"><path d="M0 60V0" stroke={LEAF} strokeWidth="7" /><Flower petal={GOLD} heart={ORANGE} r={13} /></g> },
  eid: { shop: "#0f7a56", swoosh: "#0f7a56", leaf: <g transform="scale(1.25)"><path d={CRESCENT} fill="#e0a21b" /><path d={STAR} fill="#e0a21b" transform="translate(20 -14) scale(.8)" /></g>, wheel: <circle r="21" fill="#e0a21b" />, hand: <g><path d="M0 -46V-30" stroke={INK} strokeWidth="5" /><path d="M-18 -30H18L26 -8V24H-26V-8Z" fill="#0f7a56" /><path d="M-12 -6H12V18H-12Z" fill="#ffe08a" /></g> },
  easter: { behind: Sunrise, leaf: <g><path d="M-20 54Q-6 20 0 -6" fill="none" stroke={LEAF} strokeWidth="9" /><g transform="translate(2 -20)"><Flower petal={PURPLE} r={17} /></g></g>, wheel: <Egg color="#3a9bd9" band={GOLD} />, hand: <g transform="translate(0 -4)"><Egg color={PINK} band="#fff" /></g> },
  kwibuka: { face: "none", shop: "#6b7078", yacu: "#6b7078", bag: "#8a8f98", swoosh: "#b9bdc4", leaf: Flame, wheel: <circle r="21" fill="#b9bdc4" />, hand: Flame },
  labour: { hat: HardHat, noHandle: true, wheel: Gear, hand: <g transform="rotate(24)"><path d="M0 34V-22" stroke="#a5713c" strokeWidth="11" strokeLinecap="round" /><path d="M-28 -42H24V-20H-28Z" fill="#6b7078" /></g> },
  mothers: { hat: <g transform="translate(-34 -52)"><Flower r={25} /></g>, leaf: <path d={HEART} fill={PINK} transform="rotate(16) scale(2)" />, wheel: <Flower r={12} />, hand: <g><path d="M0 34L-14 -12M0 34L14 -12M0 34V-20" stroke={LEAF} strokeWidth="6" /><g transform="translate(-20 -22)"><Flower r={10} /></g><g transform="translate(20 -22)"><Flower petal={PURPLE} r={10} /></g><g transform="translate(0 -40)"><Flower petal={ORANGE} r={10} /></g></g> },
  fathers: { hat: Fedora, noHandle: true, mouth: Moustache, hand: <Gift box="#3a5a8c" ribbon={ORANGE} /> },
  independence: { shop: [FLAG.blue, FLAG.blue, "#e0a800"], yacu: ["#e0a800", FLAG.green, FLAG.green, FLAG.green], swoosh: FLAG.blue, wheel: <circle r="21" fill="#e0a800" />, hat: <g transform="translate(58 -128)"><path d="M0 0L-8 132" stroke={INK} strokeWidth="8" strokeLinecap="round" /><g transform="translate(0 2)"><Flag /></g></g>, hand: <FlagOnStick /> },
  liberation: { sky: <Bunting />, leaf: null, swoosh: FLAG.green, wheel: <circle r="21" fill={FLAG.blue} />, hand: <FlagOnStick /> },
  umuganura: { hat: BasketLid, noHandle: true, leaf: <g><path d="M-34 58Q-6 20 8 -24" fill="none" stroke={LEAF} strokeWidth="10" /><g fill="#a3431c">{[[8, -46], [-10, -32], [27, -32], [-4, -10], [24, -8], [8, -24], [12, 10]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="13" />)}</g></g>, hand: <g transform="translate(2 4)"><path d="M-32 -16H32Q30 26 0 26Q-30 26 -32 -16Z" fill="#8a2f17" /><path d="M-28 -16Q-14 -40 0 -26Q14 -44 28 -16Z" fill={LEAF} /></g> },
  assumption: { yacu: "#2f74c0", swoosh: "#2f74c0", hat: <g fill="#f1b93a">{[[-78, -46], [-46, -88], [3, -106], [52, -88], [84, -46]].map(([x, y]) => <path key={x} d={STAR} transform={`translate(${x} ${y})`} />)}</g>, wheel: <circle r="21" fill="#2f74c0" /> },
  school: { hat: GraduationCap, noHandle: true, swoosh: GOLD, wheel: <circle r="21" fill={INK} />, hand: <Book /> },
  blackfriday: { shop: INK, swoosh: INK, leaf: PriceTag, wheel: <circle r="21" fill={INK} />, eyes: <Sunglasses /> },
  christmas: { hat: SantaHat, noHandle: true, sky: <Lights />, leaf: <g><path d="M-6 14C-44 26 -52 -6 -34 -30C-26 -18 -12 -14 -6 14ZM8 12C46 22 52 -10 34 -34C26 -20 12 -16 8 12Z" fill="#2a9d5c" /><circle cx="-8" cy="18" r="12" fill={RED} /><circle cx="14" cy="20" r="12" fill={RED} /><circle cx="3" cy="38" r="12" fill={RED} /></g>, wheel: <circle r="21" fill={RED} />, hand: <Gift /> },
  countdown: { hat: Clock, noHandle: true, sky: <Confetti colors={[ORANGE, LEAF, GOLD]} />, hand: <g><path d="M0 34V-26" stroke={INK} strokeWidth="6" strokeLinecap="round" /><path d={STAR} fill={GOLD} transform="translate(0 -44) scale(1.5)" /></g> },
  umuganda: { hat: FieldHat, noHandle: true, behind: Hoe },
};
