import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { Scene, type CoverArt } from "@/components/brand/Cover";
import { LogoArt } from "@/components/brand/LogoArt";
import { svgDataUrl } from "./svg";

const WIDTH = 1200;
const HEIGHT = 630;

const BUBBLE = { left: 588, top: 48, width: 564, height: 470 };
const TEXT = { width: 476, height: 316, leading: 1.06 };

const loadFont = readFile(join(process.cwd(), "src/assets/bricolage-800.ttf"));

/** The biggest letters that still leave room for the logo. A letter is about 0.55 of its size wide. */
function fit(text: string) {
  const lines = (size: number) => {
    const room = TEXT.width / (size * 0.55);
    let count = 1, used = 0;
    for (const { length } of text.split(" ")) {
      if (used && used + 1 + length > room) { count++; used = length; } else used += (used ? 1 : 0) + length;
    }
    return count;
  };
  return [70, 64, 58, 52, 46, 40].find((size) => lines(size) * size * TEXT.leading <= TEXT.height) ?? 34;
}

type ShareImage = { text: string; look: CoverArt["look"] | null; time: CoverArt["time"]; cache: string };

/** A 1200 x 630 picture for WhatsApp, Facebook and Google: the bag, saying something. Without a look, the bag stays away. */
export async function shareImage({ text, look, time, cache }: ShareImage) {
  const scene = svgDataUrl(
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width={WIDTH} height={HEIGHT}>
      <Scene look={look} time={time} height={HEIGHT} />
      {look ? <path d="M592 262L546 236L598 206Z" fill="#fff" stroke="#fff" strokeWidth="10" strokeLinejoin="round" /> : null}
    </svg>,
  );
  const logo = svgDataUrl(LogoArt(look ? {} : { look: "kwibuka" }));

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={scene} width={WIDTH} height={HEIGHT} style={{ position: "absolute", inset: 0 }} />
        <div style={{ position: "absolute", ...BUBBLE, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "40px 44px 36px", borderRadius: 44, background: "#fff", color: "#2b2d31" }}>
          <div style={{ display: "flex", fontFamily: "Bricolage", fontSize: fit(text), lineHeight: TEXT.leading, letterSpacing: "-0.025em" }}>{text}</div>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={logo} width={238} height={60} />
        </div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT, fonts: [{ name: "Bricolage", data: await loadFont, weight: 800 }], headers: { "Cache-Control": cache } },
  );
}
