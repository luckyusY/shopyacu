import type { ReactNode } from "react";
import { HEART, INK, LEAF, ORANGE } from "./shapes";

// What stands next to the bag on the cover of an answer. Every drawing is about
// 340 wide around its own centre and stands on y = 170.

const RED = "#d6202b";
const GOLD = "#ffc21a";
const BLUE = "#3a9bd9";
const PINK = "#f0598f";
const GREEN = "#2a9d5c";
const MIST = "#e7ece3";
const EDGE = "#cfd3d9";
const STEEL = "#6b7078";
const WOOD = "#a5713c";
const SPARK = "M0 -30Q4 -4 30 0Q4 4 0 30Q-4 4 -30 0Q-4 -4 0 -30Z";

const Laptop = ({ children }: { children: ReactNode }) => (
  <g transform="translate(0 26)">
    <rect x="-156" y="-128" width="312" height="236" rx="18" fill={INK} />
    <rect x="-140" y="-112" width="280" height="204" rx="6" fill="#fff" />
    {children}
    <path d="M-196 108H196L176 138Q172 144 162 144H-162Q-172 144 -176 138Z" fill={STEEL} />
    <path d="M-34 108H34Q32 120 20 120H-20Q-32 120 -34 108Z" fill={INK} />
  </g>
);

const Phone = ({ children, screen = "#fff" }: { children?: ReactNode; screen?: string }) => (
  <>
    <rect x="-86" y="-170" width="172" height="340" rx="30" fill={INK} />
    <rect x="-73" y="-148" width="146" height="290" rx="8" fill={screen} />
    <path d="M-18 156H18" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    {children}
  </>
);

const lines = (d: string, stroke: string, strokeWidth: number) => <path d={d} fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />;

const house = (
  <>
    {/* The water tank on its stand, as on half the roofs in Kigali */}
    {lines("M150 170V72M208 170V72M150 122H208", STEEL, 9)}
    <rect x="136" y="-22" width="86" height="96" rx="14" fill={INK} />
    {lines("M138 2H220M138 26H220M138 50H220", "#454850", 5)}
    <path d="M-132 -14H112V170H-132Z" fill="#fff" />
    <path d="M-172 6L-10 -140L152 6Z" fill="#c4622d" />
    <path d="M-172 4H152V24H-172Z" fill="#a8472a" />
    <path d="M-46 170V70Q-46 52 -28 52H8Q26 52 26 70V170Z" fill={LEAF} />
    <circle cx="10" cy="116" r="7.5" fill={INK} />
    {[-108, 50].map((x) => (
      <g key={x}>
        <rect x={x} y="60" width="44" height="50" rx="5" fill={BLUE} />
        <path d={`M${x + 22} 60v50M${x} 85h44`} stroke="#fff" strokeWidth="6" />
      </g>
    ))}
  </>
);

const power = (
  <>
    <path d="M0 -158A104 104 0 0 1 62 30Q44 46 42 74H-42Q-44 46 -62 30A104 104 0 0 1 0 -158Z" fill={GOLD} />
    <path d="M-50 -98A74 74 0 0 1 -22 -118" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
    <path d="M14 -112L-40 -28H-6L-20 40L42 -46H6Z" fill={INK} />
    <path d="M-42 82H42V104H-42ZM-36 112H36V132H-36Z" fill={STEEL} />
    <path d="M-24 140H24Q20 160 0 160Q-20 160 -24 140Z" fill={INK} />
    {lines("M-140 -54H-170M140 -54H170M-100 -152L-122 -174M100 -152L122 -174M-108 40L-130 58M108 40L130 58", GOLD, 12)}
  </>
);

const airfryer = (
  <>
    <path d="M-116 170V-66C-116 -140 -66 -164 0 -164S116 -140 116 -66V170Z" fill="#454850" />
    <path d="M-116 26H116V148Q116 170 94 170H-94Q-116 170 -116 148Z" fill={INK} />
    <path d="M-38 70H38V104Q38 122 20 122H-20Q-38 122 -38 104Z" fill={ORANGE} />
    <circle cy="-66" r="46" fill="#fff" />
    {lines("M0 -66L22 -92", ORANGE, 11)}
    {lines("M-62 -18L-70 -6M62 -18L70 -6M0 -8V4M-80 -66H-94M80 -66H94", EDGE, 7)}
  </>
);

const clean = (
  <>
    <path d="M-150 -6H96L78 150Q76 170 56 170H-110Q-130 170 -132 150Z" fill="#454850" />
    <path d="M-164 -24H110V6H-164Z" fill={INK} />
    <path d="M110 -18H176Q190 -18 190 -4T176 10H110Z" fill={ORANGE} />
    {lines("M-104 40V130M-66 40V130M-28 40V130M10 40V130M48 40V130", "#6b7078", 9)}
    <g transform="translate(-26 -66) rotate(-10)">
      <rect x="-76" y="-36" width="152" height="46" rx="12" fill={GOLD} />
      <path d="M-76 -4H76V20Q76 34 62 34H-62Q-76 34 -76 20Z" fill={GREEN} />
      <g fill="#e8a200"><circle cx="-44" cy="-18" r="6" /><circle cx="-10" cy="-24" r="5" /><circle cx="22" cy="-16" r="7" /><circle cx="52" cy="-24" r="5" /></g>
    </g>
    <g fill="#fff" stroke={BLUE} strokeWidth="6"><circle cx="86" cy="-82" r="24" /><circle cx="130" cy="-126" r="15" /><circle cx="-128" cy="-112" r="19" /><circle cx="60" cy="-140" r="11" /></g>
  </>
);

const safe = (
  <>
    <g transform="translate(-44 0)"><Phone>
      <rect x="-54" y="-124" width="108" height="84" rx="10" fill={MIST} />
      {lines("M-50 -14H50M-50 14H20", EDGE, 13)}
    </Phone></g>
    <g transform="translate(76 40)">
      <path d="M0 -116L98 -82V-8C98 60 54 104 0 128C-54 104 -98 60 -98 -8V-82Z" fill="#fff" />
      <path d="M0 -98L82 -69V-8C82 50 45 89 0 110C-45 89 -82 50 -82 -8V-69Z" fill={LEAF} />
      {lines("M-38 2L-8 34L42 -30", "#fff", 21)}
    </g>
  </>
);

const website = (
  <>
    <Laptop>
      <path d="M-140 -106Q-140 -112 -134 -112H134Q140 -112 140 -106V-80H-140Z" fill={ORANGE} />
      <g fill="#fff"><circle cx="-122" cy="-96" r="6" /><circle cx="-102" cy="-96" r="6" /><circle cx="-82" cy="-96" r="6" /></g>
      <rect x="-118" y="-58" width="104" height="82" rx="8" fill="#bfe1f2" />
      <path d="M-118 10L-84 -24L-60 0L-44 -14L-14 14V16Q-14 24 -22 24H-110Q-118 24 -118 16Z" fill={LEAF} />
      {lines("M10 -46H116M10 -20H116M10 6H76", EDGE, 12)}
      <rect x="-118" y="46" width="110" height="28" rx="14" fill={INK} />
    </Laptop>
    <g transform="translate(142 -112)">
      <path d="M-66 -52H56Q74 -52 74 -34V18Q74 36 56 36H-22L-50 62V36H-66Q-84 36 -84 18V-34Q-84 -52 -66 -52Z" fill={PINK} />
      <path d={HEART} fill="#fff" transform="translate(-5 0) scale(1.45)" />
    </g>
  </>
);

const washer = (
  <>
    <rect x="-122" y="-146" width="244" height="302" rx="20" fill="#fff" />
    <path d="M-122 -126Q-122 -146 -102 -146H102Q122 -146 122 -126V-84H-122Z" fill={EDGE} />
    <rect x="-98" y="-128" width="92" height="26" rx="7" fill={INK} />
    <circle cx="76" cy="-115" r="16" fill={ORANGE} />
    <circle cy="34" r="90" fill={EDGE} />
    <circle cy="34" r="70" fill="#dff0f8" />
    <path d="M-68 48Q-34 24 0 46T68 44A70 70 0 0 1 -68 48Z" fill={BLUE} />
    <path d="M-34 24q22 -34 52 -10q22 20 -4 38q-36 12 -48 -28Z" fill={RED} />
    <path d="M-98 156h42v14h-42zM56 156h42v14H56z" fill={INK} />
    {lines("M-156 -96q-18 24 0 48t0 48t0 48M156 -96q18 24 0 48t0 48t0 48", INK, 10)}
  </>
);

const sheet = (
  <Laptop>
    <path d="M-140 -106Q-140 -112 -134 -112H134Q140 -112 140 -106V-76H-140Z" fill={GREEN} />
    {lines("M-126 -94H-58", "#fff", 9)}
    <path d="M-140 -42H6M-140 -8H6M-140 26H6M-140 60H6M-92 -76V92M-43 -76V92M6 -76V92" stroke={EDGE} strokeWidth="4.5" />
    <path d="M-92 -42H-43V-8H-92Z" fill="#cdebd9" />
    <path d="M28 76V16H52V76Z" fill={GOLD} />
    <path d="M62 76V-14H86V76Z" fill={LEAF} />
    <path d="M96 76V-48H120V76Z" fill={ORANGE} />
  </Laptop>
);

const gift = (
  <>
    <rect x="-130" y="-46" width="260" height="216" rx="14" fill={RED} />
    <rect x="-150" y="-84" width="300" height="66" rx="14" fill="#e5264d" />
    <path d="M-24 -84H24V170H-24Z" fill={GOLD} />
    <path d="M0 -84C-40 -168 -136 -150 -108 -100C-96 -82 -40 -80 0 -84ZM0 -84C40 -168 136 -150 108 -100C96 -82 40 -80 0 -84Z" fill="none" stroke={GOLD} strokeWidth="22" strokeLinejoin="round" />
    <path d={HEART} fill={PINK} transform="translate(-150 -148) rotate(-14) scale(1.5)" />
    <path d={HEART} fill={PINK} transform="translate(158 -160) rotate(12) scale(1.9)" />
  </>
);

const domain = (
  <>
    <circle cy="-6" r="146" fill={BLUE} />
    <g fill="none" stroke="#fff" strokeWidth="8"><ellipse cy="-6" rx="66" ry="146" /><path d="M-146 -6H146M-126 -78Q0 -44 126 -78M-126 66Q0 32 126 66" /></g>
    <path d="M-60 170H60L40 134H-40Z" fill={INK} />
    <g transform="translate(64 44) rotate(-6)">
      <path d="M-118 0L-78 -52H118Q134 -52 134 -36V36Q134 52 118 52H-78Z" fill="#fff" stroke={INK} strokeWidth="9" strokeLinejoin="round" />
      <circle cx="-76" r="11" fill={ORANGE} />
      <circle cx="-34" cy="25" r="9" fill={INK} />
      {lines("M-4 25V-16M-4 0Q2 -19 26 -16M44 -16L58 25L74 -8L90 25L104 -16", INK, 13)}
    </g>
  </>
);

const chat = (
  <>
    <path d="M-140 -160H76Q104 -160 104 -132V-28Q104 0 76 0H-62L-112 46V0H-140Q-168 0 -168 -28V-132Q-168 -160 -140 -160Z" fill="#fff" />
    {lines("M-126 -112H60M-126 -80H60M-126 -48H-20", EDGE, 14)}
    <path d="M-36 24H146Q172 24 172 50V122Q172 148 146 148H120V186L78 148H-36Q-62 148 -62 122V50Q-62 24 -36 24Z" fill={INK} />
    <g fill={GOLD}><circle cx="8" cy="86" r="14" /><circle cx="55" cy="86" r="14" /><circle cx="102" cy="86" r="14" /></g>
    <path d={SPARK} fill={GOLD} transform="translate(142 -128) scale(1.35)" />
    <path d={SPARK} fill={ORANGE} transform="translate(164 -46) scale(.75)" />
  </>
);

const pay = (
  <>
    <g transform="translate(-40 0) rotate(-6)"><Phone screen="#ffcc00">
      <circle cy="-54" r="46" fill="#fff" />
      {lines("M-21 -54L-5 -36L23 -72", GREEN, 14)}
      {lines("M-38 24H38M-24 54H24", INK, 13)}
      <rect x="-50" y="88" width="100" height="32" rx="16" fill={INK} />
    </Phone></g>
    {[[96, 152], [104, 122], [94, 92], [102, 62]].map(([x, y]) => (
      <g key={y} transform={`translate(${x} ${y})`}>
        <path d="M-60 -10V8A60 18 0 0 0 60 8V-10Z" fill="#c98f00" />
        <ellipse cy="-10" rx="60" ry="18" fill={GOLD} />
        <ellipse cy="-10" rx="40" ry="11" fill="none" stroke="#c98f00" strokeWidth="5" />
      </g>
    ))}
  </>
);

const laundry = (
  <>
    <path d="M-74 -146a40 40 0 0 1 76 -16a34 34 0 0 1 56 22a30 30 0 0 1 -4 58H-78a32 32 0 0 1 4 -64Z" fill="#fff" />
    {lines("M-62 -58l-10 24M-22 -58l-10 24M18 -58l-10 24M58 -58l-10 24", BLUE, 9)}
    {lines("M-172 170V-20M172 170V-20", WOOD, 15)}
    {lines("M-172 -8Q0 26 172 -8", INK, 5)}
    <path d="M-138 2L-110 4Q-92 20 -74 8L-46 8L-30 44L-54 54L-56 132H-128L-130 54L-154 44Z" fill={BLUE} />
    <path d="M-2 10H70V122Q34 110 -2 122Z" fill={RED} />
    <path d="M-2 40H70M-2 64H70" stroke="#fff" strokeWidth="9" />
    <path d="M98 4H126V74Q126 82 134 84L152 88Q160 92 156 102T138 112H112Q98 112 98 98Z" fill={LEAF} />
    <g fill={GOLD}><path d="M-120 -8h11v26h-11zM-66 -6h11v26h-11zM4 0h11v24H4zM54 -2h11v24H54zM106 -10h11v26h-11z" /></g>
  </>
);

const stall = (
  <>
    {lines("M-146 170V-70M146 170V-70", WOOD, 14)}
    <path d="M-170 -150H170L192 -62H-192Z" fill="#fff" />
    <path d="M-170 -150H-102L-115 -62H-192ZM-34 -150H34L38 -62H-38ZM102 -150H170L192 -62H115Z" fill={ORANGE} />
    {[-154, -77, 0, 77, 154].map((x, index) => <path key={x} d={`M${x - 38.5} -62h77a38.5 34 0 0 1 -77 0Z`} fill={index % 2 ? "#fff" : ORANGE} />)}
    <path d="M-168 62H168V170H-168Z" fill="#c78a4e" />
    <path d="M-180 46H180V72H-180Z" fill={WOOD} />
    <path d="M-134 46Q-132 4 -92 4T-50 46Z" fill="#f2dcae" />
    {lines("M-122 30l12 -14 12 14 12 -14 12 14 12 -14", "#8a2f17", 6)}
    <rect x="-24" y="-12" width="62" height="58" rx="6" fill={BLUE} />
    <path d="M-1 -12H15V46H-1Z" fill="#fff" />
    <g fill={RED}><circle cx="84" cy="28" r="19" /><circle cx="122" cy="28" r="19" /></g><circle cx="103" cy="4" r="19" fill={LEAF} />
    <rect x="-52" y="92" width="104" height="52" rx="12" fill="#fff" />
    {lines("M-26 118L-8 134L28 102", GREEN, 12)}
  </>
);

/** Every drawing a cover can use. */
export const THINGS = { house, power, airfryer, clean, safe, website, washer, sheet, gift, domain, chat, pay, laundry, stall } satisfies Record<string, ReactNode>;
export type ThingId = keyof typeof THINGS;
