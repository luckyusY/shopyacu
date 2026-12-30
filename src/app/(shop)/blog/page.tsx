import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { WhatsAppButton } from "@/components/ServicePageParts";
import { PageHead } from "@/components/shop/PageHead";
import { getBlogPosts } from "@/lib/blog-store";
import { SITE_NAME, absoluteUrl, buildOpenGraph } from "@/lib/seo";

export const dynamic = "force-dynamic";

const title = "Answers and Shopping Guides for Kigali";
const description = "Straight answers to what people in Kigali ask us: what to buy, what it costs, how to keep a small home tidy, and how to get your business online.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/blog") },
  ...buildOpenGraph({ title, description, path: "/blog" }),
};

export default async function BlogIndexPage() {
  const posts = await getBlogPosts();

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${SITE_NAME} answers`,
          description,
          url: absoluteUrl("/blog"),
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: absoluteUrl(`/blog/${post.slug}`),
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            author: { "@type": "Organization", name: SITE_NAME },
          })),
        }}
      />
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Answers", path: "/blog" }]} title="People ask, we answer" intro={<p>What to buy, what it costs, how to fit it in a small room, and how to put a business online. Written in Kigali, for Kigali.</p>}>
        <div className="mt-6"><WhatsAppButton message="Hello Shopyacu, I have a question: " label="Ask your question" track={{ source: "ask_question", name: "Answers" }} /></div>
      </PageHead>
      <h2 className="sr-only">All answers</h2>
      <ul className="mx-auto grid max-w-7xl gap-4 px-4 pb-14 pt-8 sm:grid-cols-2 sm:px-6 sm:pt-10 lg:grid-cols-3 lg:gap-5 lg:px-8">
        {posts.map((post, index) => <li key={post.slug}><PostCard post={post} eager={index < 3} /></li>)}
      </ul>
    </main>
  );
}
