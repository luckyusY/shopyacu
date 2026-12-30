import type { WithId } from "mongodb";
import { answers } from "@/content/answers";
import { getMongoClient } from "@/lib/mongodb";
import {
  blogPosts as fallbackPosts,
  isLive,
  normalizeBlogPost,
  sortPostsByDate,
  getRelatedPostsFrom,
  type BlogPost,
} from "@/lib/blog";
import { serviceGuides } from "@/lib/service-guides";

/** These ship with the code. A database post with the same slug wins. */
const shipped = [...answers, ...serviceGuides];

function withShipped(posts: BlogPost[]) {
  const slugs = new Set(posts.map((post) => post.slug));
  return sortPostsByDate([...shipped.filter((post) => !slugs.has(post.slug)), ...posts]);
}

const databaseName = "shopyacu";
const collectionName = "blogPosts";

type BlogDocument = BlogPost & { _id?: unknown };

function serialize(document: WithId<BlogDocument> | BlogDocument): BlogPost | null {
  const post = { ...(document as BlogDocument) };
  delete post._id;
  return normalizeBlogPost(post);
}

async function getCollection() {
  const client = await getMongoClient();
  return client.db(databaseName).collection<BlogDocument>(collectionName);
}

/**
 * Every post, including those waiting for their day. Reads from MongoDB and
 * falls back to the bundled posts when the database is empty or unavailable —
 * same pattern as the product store, so the blog always renders.
 */
async function getEveryPost(): Promise<BlogPost[]> {
  try {
    const collection = await getCollection();
    const docs = await collection.find({}).sort({ publishedAt: -1 }).toArray();
    const posts = docs
      .map(serialize)
      .filter((post): post is BlogPost => Boolean(post));
    return withShipped(posts.length > 0 ? posts : fallbackPosts);
  } catch {
    return withShipped(fallbackPosts);
  }
}

/** The posts visitors can read today, newest first. */
export async function getBlogPosts(): Promise<BlogPost[]> {
  return (await getEveryPost()).filter((post) => isLive(post));
}

/** For the admin: what is live, and what is waiting, soonest first. */
export async function getPostSchedule() {
  const posts = await getEveryPost();
  return { live: posts.filter((post) => isLive(post)), waiting: posts.filter((post) => !isLive(post)).reverse() };
}

/** A post that still waits for its day is only returned with `waiting`. */
export async function getBlogPost(slug: string, { waiting = false } = {}): Promise<BlogPost | undefined> {
  let post: BlogPost | undefined;
  try {
    const collection = await getCollection();
    const doc = await collection.findOne({ slug });
    if (doc) post = serialize(doc) ?? undefined;
  } catch {
    // fall through to bundled posts
  }
  post ??= [...shipped, ...fallbackPosts].find((item) => item.slug === slug);
  return post && (waiting || isLive(post)) ? post : undefined;
}

export async function getRelatedPosts(slug: string, limit = 3): Promise<BlogPost[]> {
  const posts = await getBlogPosts();
  return getRelatedPostsFrom(posts, slug, limit);
}

/** Upsert a post by slug. Used by the generation script and admin tooling. */
export async function saveBlogPost(input: Partial<BlogPost> & Record<string, unknown>) {
  const post = normalizeBlogPost(input);
  if (!post) return null;

  const collection = await getCollection();
  await collection.updateOne(
    { slug: post.slug },
    { $set: { ...post, updatedAt: post.updatedAt } },
    { upsert: true },
  );
  return post;
}

export async function deleteBlogPost(slug: string) {
  const collection = await getCollection();
  const result = await collection.deleteOne({ slug });
  return result.deletedCount > 0;
}
