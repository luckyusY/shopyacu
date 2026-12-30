import Link from "next/link";
import { Badge, Card, EmptyState, PageHeader, SectionTitle } from "@/components/admin/ui";
import type { BlogPost } from "@/lib/blog";
import { getPostSchedule } from "@/lib/blog-store";
import { dayNumber, kigaliTime, longDate } from "@/lib/kigali";

export const metadata = { title: "Answers | Shopyacu admin" };
export const dynamic = "force-dynamic";

const dayOf = (post: BlogPost) => kigaliTime(new Date(`${post.publishedAt.slice(0, 10)}T12:00:00Z`));

function PostRow({ post, today }: { post: BlogPost; today: number }) {
  const day = dayOf(post);
  const wait = dayNumber(day) - today;

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-ink/8 py-3 first:border-t-0">
      <span className="w-44 flex-none text-sm font-semibold text-muted">{longDate(day)}{wait > 0 ? "" : ` ${day.year}`}</span>
      <Link href={`/blog/${post.slug}`} target="_blank" className="min-w-0 flex-1 basis-60 font-bold text-ink hover:underline">{post.title}</Link>
      <span className="flex flex-none gap-2">
        <Badge>{post.tag}</Badge>
        {wait > 0 ? <Badge tone={wait <= 7 ? "accent" : "sky"}>{wait === 1 ? "tomorrow" : `in ${wait} days`}</Badge> : null}
      </span>
    </li>
  );
}

export default async function PostsPage() {
  const { live, waiting } = await getPostSchedule();
  const today = dayNumber(kigaliTime());
  const last = waiting.at(-1);
  const daysLeft = last ? dayNumber(dayOf(last)) - today : 0;

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Content"
        title="Answers"
        description="Each answer goes live by itself on its day. Open one to read it before your visitors can."
      />

      <Card className="mt-6">
        <SectionTitle title={`Coming up (${waiting.length})`} />
        {last && daysLeft < 21 ? <p className="mt-3 rounded-xl bg-amber-100 px-4 py-3 text-sm font-semibold text-amber-700">The last one goes live on {longDate(dayOf(last))}. Time to write new ones.</p> : null}
        <div className="mt-3">
          {waiting.length ? <ul>{waiting.map((post) => <PostRow key={post.slug} post={post} today={today} />)}</ul> : (
            <EmptyState title="Nothing is waiting" description="New answers from the weekly writing task will appear here with their dates." />
          )}
        </div>
      </Card>

      <Card className="mt-5">
        <SectionTitle title={`Live (${live.length})`} />
        <ul className="mt-3">{live.map((post) => <PostRow key={post.slug} post={post} today={today} />)}</ul>
      </Card>
    </div>
  );
}
