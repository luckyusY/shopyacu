import type { Face, Look } from "./looks";
import { BAG, HANDLE, HANDLE_BEHIND, HEART, INK, ON_BAG, ORANGE, SMILE } from "./shapes";

/** Where the eyes sit: on the eyelets in the logo, a little lower on the character. */
const EYES = {
  logo: { left: -41.6, right: 47.8, y: 13, white: 13, pupil: 6.6 },
  character: { left: -34, right: 42, y: 34, white: 15, pupil: 8 },
};

function Eyes({ face, size, still }: { face: Face; size: keyof typeof EYES; still?: boolean }) {
  const { left, right, y, white, pupil } = EYES[size];

  if (face === "none") return null;
  if (face === "love") {
    return [left, right].map((x) => <path key={x} d={HEART} fill="#fff" transform={`translate(${x} ${y + 3}) scale(${white / 17})`} />);
  }
  if (face === "asleep") {
    const curve = white * 0.95;
    return (
      <g fill="none" stroke="#fff" strokeWidth="6.5" strokeLinecap="round">
        {[left, right].map((x) => <path key={x} d={`M${x - curve} ${y}q${curve} ${curve * 1.1} ${curve * 2} 0`} />)}
      </g>
    );
  }
  return (
    <g className={still ? undefined : "bag-blink"}>
      {[left, right].map((x) => (
        <g key={x}>
          <circle cx={x} cy={y} r={white} fill="#fff" />
          <circle cx={x} cy={y} r={pupil} fill={INK} />
          {size === "character" ? <circle cx={x + 3} cy={y - 3} r="2.6" fill="#fff" /> : null}
        </g>
      ))}
    </g>
  );
}

/** The smiling bag from the logo, wearing whatever the day calls for. */
export function Bag({ look = {}, size = "logo" }: { look?: Look; size?: keyof typeof EYES }) {
  const { face = "happy", noHandle, bag = ORANGE } = look;
  const inLogo = size === "logo";
  // The untouched logo keeps the original drawing: the handle ends in the eyelets.
  const original = inLogo && !noHandle && face === "happy" && !look.eyes;
  const handle = noHandle ? null : <path d={original ? HANDLE : HANDLE_BEHIND} fill="none" stroke={face === "none" ? "#6b7078" : INK} strokeWidth="10.4" strokeLinecap="round" />;

  return (
    <>
      {look.behind ? <g transform={ON_BAG}><g className="bag-pop">{look.behind}</g></g> : null}
      {original ? null : handle}
      <path d={BAG} fill={bag} />
      {original ? (
        <>
          <circle cx="388.3" cy="139" r="8.4" fill="#fff" />
          <circle cx="477" cy="128" r="8.6" fill="#fff" />
          <circle cx="387.8" cy="136" r="5.6" fill={INK} />
          {handle}
        </>
      ) : look.eyes && inLogo ? null : (
        <g transform={ON_BAG}>{look.eyes ? null : <Eyes face={face} size={size} still={face !== "happy"} />}</g>
      )}
      {face === "none" ? null : inLogo ? (
        <>
          <path d={SMILE} fill="none" stroke="#fff" strokeWidth="12.6" />
          <circle cx="398" cy="190" r="11" fill="#fff" />
          <circle cx="482" cy="178" r="11" fill="#fff" />
        </>
      ) : (
        <g transform={ON_BAG}>
          {look.mouth ? null : <path d={face === "asleep" ? "M-14 92Q5 108 24 92" : "M-36 76Q-32 134 6 134Q42 134 47 76"} fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" />}
        </g>
      )}
      <g transform={ON_BAG}>
        {look.mouth}
        {look.eyes ? <g transform={inLogo ? undefined : "translate(0 20)"}><g className="bag-pop">{look.eyes}</g></g> : null}
        {look.hat ? <g className="bag-pop">{look.hat}</g> : null}
      </g>
    </>
  );
}
