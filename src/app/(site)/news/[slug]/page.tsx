import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatItalianDate, getNewsItem, paragraphs } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getNewsItem(slug);
  return { title: item?.title ?? "News", description: item?.excerpt };
}

export default async function NewsItemPage({ params }: Props) {
  const { slug } = await params;
  const item = await getNewsItem(slug);
  if (!item) notFound();
  return (
    <section className="section">
      <article className="wrap prose">
        <p className="eyebrow">{formatItalianDate(item.published_on)}</p>
        <h1>{item.title}</h1>
        {paragraphs(item.body).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
    </section>
  );
}
