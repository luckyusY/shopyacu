import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifySessionToken } from "./admin-auth";
import { isLive } from "./blog";
import { getBlogPost } from "./blog-store";

/** The post a visitor may read. The owner, once signed in, can also read posts that wait for their day. */
export async function readablePost(slug: string) {
  const post = await getBlogPost(slug, { waiting: true });
  if (!post) return { post: undefined, live: false };
  if (isLive(post)) return { post, live: true };
  const owner = await verifySessionToken((await cookies()).get(ADMIN_COOKIE)?.value);
  return { post: owner ? post : undefined, live: false };
}
