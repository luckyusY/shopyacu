import { readablePost } from "@/lib/post-access";
import { shareImage } from "@/lib/share-image";

export const dynamic = "force-dynamic";

/** The picture people see when they share an answer: the bag asking the question. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { post, live } = await readablePost((await params).slug);
  if (!post) return new Response("Not found", { status: 404 });

  return shareImage({
    text: post.title,
    look: post.cover?.look ?? "thursday",
    time: post.cover?.time ?? "day",
    cache: live ? "public, max-age=86400, s-maxage=604800" : "private, no-store",
  });
}
