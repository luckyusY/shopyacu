import Image from "next/image";
import Link from "next/link";
import { postPicture, type BlogPost } from "@/lib/blog";

/** One answer in a list. Without `text` it is only the picture and the question. */
export function PostCard({ post, text = true, eager = false }: { post: BlogPost; text?: boolean; eager?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white">
      <div className="relative aspect-[16/9] overflow-hidden bg-surface">
        <Image src={postPicture(post)} alt="" fill loading={eager ? "eager" : "lazy"} unoptimized={Boolean(post.cover)} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex-1 p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold leading-snug sm:text-[1.4rem]"><Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent-deep">{post.title}</Link></h3>
        {text ? <p className="mt-2 line-clamp-3 leading-7 text-muted">{post.excerpt}</p> : null}
      </div>
    </article>
  );
}
