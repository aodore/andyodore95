import { getAllCaseStudies } from "@/lib/case-studies";
import { WorkGrid } from "@/components/WorkGrid";

export const metadata = {
  title: "Work",
  description: "Case studies and design work.",
};

export default function WorkPage() {
  const studies = getAllCaseStudies();
  const allTags = Array.from(
    new Set(studies.flatMap((s) => s.tags).filter(Boolean))
  ).sort();

  return (
    <main className="min-h-screen px-6 pt-16 pb-8">
      <section className="max-w-6xl mx-auto mb-10">
        <p className="font-mono text-label text-text-muted uppercase tracking-wider mb-2">
          /work
        </p>
        <h1 className="font-display text-display-lg font-semibold tracking-tight">
          Case studies
        </h1>
        <p className="mt-2 text-body text-text-muted">
          Select a project to view the full case study.
        </p>
      </section>

      <WorkGrid studies={studies} allTags={allTags} />
    </main>
  );
}
