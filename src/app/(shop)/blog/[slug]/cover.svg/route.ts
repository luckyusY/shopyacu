import { Cover } from "@/components/brand/Cover";
import { readablePost } from "@/lib/post-access";
import { svgString } from "@/lib/svg";

export const dynamic = "force-dynamic";

/** The drawing on top of an answer. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { post, live } = await readablePost((await params).slug);
  if (!post?.cover) return new Response("Not found", { status: 404 });

  return new Response(svgString(Cover(post.cover)), {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": live ? "public, max-age=86400, s-maxage=604800" : "private, no-store",
    },
  });
}
