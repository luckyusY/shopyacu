import { AppIcon } from "@/components/brand/AppIcon";
import { kigaliTime } from "@/lib/kigali";
import { lookAt } from "@/lib/moments";
import { svgString } from "@/lib/svg";

export const dynamic = "force-dynamic";

/** The icon in the browser tab, dressed for today like the logo. */
export function GET() {
  return new Response(svgString(AppIcon({ look: lookAt(kigaliTime()) })), {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600, s-maxage=600" },
  });
}
