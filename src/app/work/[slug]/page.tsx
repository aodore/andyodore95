import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { getCaseStudyBySlug, getAllCaseStudies } from "@/lib/case-studies";

function MarkdownImage({ src, alt }: { src?: string; alt?: string }) {
  if (!src) return null;
  return (
    <span className="block relative w-full aspect-video my-6 rounded-lg overflow-hidden border border-surface-border bg-surface-muted">
      <Image
        src={src.startsWith("/") ? src : `/${src}`}
        alt={alt ?? ""}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 896px"
      />
    </span>
  );
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const studies = getAllCaseStudies();
  return studies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Not found" };
  return {
    title: study.title,
    description: study.excerpt,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  return (
    <main className="min-h-screen px-6 pt-16 pb-8">
      <div className="max-w-4xl mx-auto">
        <nav className="font-mono text-xs text-text-muted uppercase tracking-wider mb-8">
          <Link href="/work" className="hover:text-accent focus-ring rounded">
            /work
          </Link>
          <span className="mx-2">/</span>
          <span className="text-text">{slug}</span>
        </nav>

        <article className="panel rounded-lg overflow-hidden border border-surface-border">
          {study.heroImage && (
            <div className="aspect-[16/10] relative bg-surface-muted border-b border-surface-border">
              <Image
                src={study.heroImage}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
                priority
              />
            </div>
          )}

          <header className="p-6 md:p-8 border-b border-surface-border">
            <h1 className="font-display text-display-md md:text-display-lg font-semibold tracking-tight">
              {study.title}
            </h1>
            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-sm">
              <div>
                <dt className="text-text-muted uppercase tracking-wider text-xs mb-0.5">
                  Client
                </dt>
                <dd className="text-text">{study.client || "—"}</dd>
              </div>
              <div>
                <dt className="text-text-muted uppercase tracking-wider text-xs mb-0.5">
                  Year
                </dt>
                <dd className="text-text">{study.year || "—"}</dd>
              </div>
              <div>
                <dt className="text-text-muted uppercase tracking-wider text-xs mb-0.5">
                  Role
                </dt>
                <dd className="text-text">{study.role || "—"}</dd>
              </div>
            </dl>
            {study.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs uppercase tracking-wider px-2 py-1 rounded border border-surface-border text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div className="p-6 md:p-8 prose prose-invert prose-sm max-w-none prose-headings:font-display prose-headings:font-semibold prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-surface-border">
            <ReactMarkdown
              components={{
                img: ({ src, alt }) => (
                  <MarkdownImage src={typeof src === "string" ? src : undefined} alt={alt ?? undefined} />
                ),
              }}
            >
              {study.content}
            </ReactMarkdown>
          </div>
        </article>

        <div className="mt-8">
          <Link
            href="/work"
            className="font-mono text-sm text-accent hover:text-accent-muted uppercase tracking-wider focus-ring rounded"
          >
            ← All work
          </Link>
        </div>
      </div>
    </main>
  );
}
