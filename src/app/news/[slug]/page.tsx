import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PublicShell } from "@/components/editorial/PublicShell";
import { PageHero } from "@/components/editorial/PageHero";
import { Container, Eyebrow, HairlineRule } from "@/components/ui";
import { NEWS_ARTICLES } from "@/data/school";

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <PublicShell>
      <PageHero
        size="article"
        eyebrow={`${article.category} · ${article.displayDate}`}
        title={article.title}
        description={`${article.author} · ${article.readTime}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News", href: "/news" },
          { label: article.category },
        ]}
      />

      <article className="border-b border-rule py-10 lg:py-16">
        <Container className="max-w-4xl">
          <div className="relative mb-12 aspect-[16/10] w-full bg-ivory-muted">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="mx-auto max-w-2xl space-y-6">
            <p className="font-display text-2xl leading-relaxed text-forest">
              {article.excerpt}
            </p>
            <HairlineRule />
            {article.body.map((para, i) => (
              <p key={i} className="type-body text-[16.5px] leading-[1.82] text-charcoal">
                {para}
              </p>
            ))}

            <div className="pt-8">
              <Link href="/news" className="editorial-link text-forest">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Journal &amp; News
              </Link>
            </div>
          </div>
        </Container>
      </article>

      <section className="py-16 lg:py-20">
        <Container>
          <Eyebrow tone="accent" className="mb-8">
            Further Reading
          </Eyebrow>
          <div className="grid gap-8 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="group border-t border-rule pt-5"
              >
                <p className="type-eyebrow text-ink-subtle">
                  {item.category} · {item.displayDate}
                </p>
                <h3 className="font-display mt-2 text-xl text-forest transition-colors group-hover:text-terracotta-text">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
