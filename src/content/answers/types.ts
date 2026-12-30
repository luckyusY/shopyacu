import type { BlogPost } from "@/lib/blog";

/** One answer. The author, the share picture and the updated date are filled in by index.ts. */
export type Answer = Omit<BlogPost, "author" | "heroImage" | "updatedAt" | "cover" | "answer"> &
  Required<Pick<BlogPost, "cover" | "answer">> & { updatedAt?: string };
