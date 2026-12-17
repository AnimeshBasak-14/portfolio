import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { getArticle } from "@/data/articles";
import { getProject, projectsData } from "@/data/projects";
import { absoluteUrl, personId } from "@/lib/site";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;
export const generateStaticParams = () => projectsData.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  const path = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.metaDescription,
    alternates: { canonical: path },
    openGraph: { type: "article", url: path, title: project.title, description: project.metaDescription, images: ["/opengraph-image.png"] },
  };
}

export default function ProjectPage({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const article = project.relatedArticle ? getArticle(project.relatedArticle) : undefined;

  return (
    <article className="paper pb-24 pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.metaDescription,
          url: absoluteUrl(`/projects/${project.slug}`),
          author: { "@id": personId },
          ...(project.liveUrl && { sameAs: project.liveUrl }),
        }}
      />
      <div className="shell">
        <Breadcrumbs section={{ name: "Projects", path: "/#projects" }} current={project.title} path={`/projects/${project.slug}`} />
        <h1 className="mt-8 text-display font-extrabold">{project.title}</h1>
        <p className="mt-6 max-w-measure text-lead text-soft">{project.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              {project.liveLabel}
            </a>
          )}
          {project.codeUrl && (
            <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              Code on GitHub
            </a>
          )}
        </div>

        <dl className="mt-14 grid border-y border-line sm:grid-cols-3">
          {project.facts.map(({ label, value }) => (
            <div key={label} className="flex items-baseline justify-between gap-4 border-b border-line py-5 last:border-0 sm:block sm:border-0">
              <dt className="text-mute">{label}</dt>
              <dd className="text-title font-extrabold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-heading font-bold">Why it exists</h2>
            <div className="mt-4 grid max-w-measure gap-5 text-soft">
              {project.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h2 className="mt-12 text-heading font-bold">Built with</h2>
            <p className="mt-4 text-soft">{project.tools.join(", ")}</p>
            {article && (
              <p className="mt-12">
                <Link href={`/writing/${article.slug}`} className="link">
                  Read the story behind {project.title}
                </Link>
              </p>
            )}
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-heading font-bold">What happens, step by step</h2>
            <ol className="mt-4">
              {project.pipeline.map(({ title, detail }, index) => (
                <li key={title} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-5">
                  <span className="font-bold tabular-nums text-mute">{index + 1}</span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-soft">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </article>
  );
}
