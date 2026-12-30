import { greetingAt, kigaliTime, skyAt } from "@/lib/kigali";
import { lookAt, momentAt } from "@/lib/moments";
import { shareImage } from "@/lib/share-image";

export const dynamic = "force-dynamic";

/** The picture for links to the shop. The bag is dressed for the day the link is shared. */
export async function GET() {
  const now = kigaliTime();
  const quiet = momentAt(now)?.quiet;

  return shareImage({
    text: quiet ? "Shop from home in Kigali. Pay when it arrives." : `${greetingAt(now)}! Shop from home, pay when it arrives.`,
    look: quiet ? null : lookAt(now),
    time: quiet ? "quiet" : skyAt(now) === "night" ? "night" : skyAt(now) === "day" ? "day" : "morning",
    cache: "public, max-age=1800, s-maxage=1800",
  });
}
