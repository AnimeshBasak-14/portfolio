import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { Prose } from "@/components/site/Prose";
import { articlesData, getArticle } from "@/data/articles";
import { personalData } from "@/data/personal";
import { absoluteUrl, personId } from "@/lib/site";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;
export const generateStaticParams = () => articlesData.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  const path = `/writing/${article.slug}`;
  return {
    title: article.title,
    description: article.subtitle,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: article.title,
      description: article.subtitle,
      publishedTime: article.published,
      images: ["/opengraph-image.png"],
    },
  };
}

export default function ArticlePage({ params }: Props) {
  const article = getArticle(params.slug);
  if (!article) notFound();
  const path = `/writing/${article.slug}`;

  return (
    <article className="paper pb-24 pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.subtitle,
          datePublished: article.published,
          author: { "@type": "Person", "@id": personId, name: personalData.name },
          mainEntityOfPage: absoluteUrl(path),
          image: absoluteUrl("/opengraph-image.png"),
        }}
      />
      <div className="shell">
        <Breadcrumbs section={{ name: "Writing", path: "/#writing" }} current={article.title} path={path} />
        <header className="mt-8 max-w-[56rem]">
          <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.04] tracking-tight">{article.title}</h1>
          <p className="mt-6 max-w-measure text-lead text-soft">{article.subtitle}</p>
          <p className="mt-5 text-base text-mute">
            {article.date}, {article.readTime}
          </p>
        </header>

        <div className="mt-12 grid max-w-measure gap-12 text-[1.125rem] leading-[1.7]">
          <Prose paragraphs={[article.content.intro]} />
          {article.content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-5 text-heading font-bold">{section.heading.replace(/^\d+\.\s*/, "")}</h2>
              <Prose paragraphs={section.body} />
              {section.codeSnippet && (
                <pre tabIndex={0} className="mt-6 overflow-x-auto rounded-lg bg-raised p-5 text-[0.9375rem] leading-relaxed">
                  <code>{section.codeSnippet}</code>
                </pre>
              )}
              {section.callout && (
                <p className="mt-8 text-[1.375rem] font-bold leading-snug">{section.callout.text}</p>
              )}
            </section>
          ))}
          <Prose paragraphs={[article.content.conclusion, article.content.makerQuestion]} />
        </div>

        <footer className="mt-16 flex max-w-measure items-center gap-5 border-t border-line pt-8">
          <Image src="/animesh-basak.jpg" alt="" width={72} height={72} className="h-[4.5rem] w-[4.5rem] rounded-lg object-cover" />
          <div>
            <p className="font-bold">Animesh Basak</p>
            <p className="text-base text-soft">
              Ph.D. scholar at IIT Roorkee, working on safe reinforcement learning for self-driving cars.{" "}
              <Link href="/" className="link text-ink">
                More about me
              </Link>
            </p>
          </div>
        </footer>
      </div>
    </article>
  );
}
