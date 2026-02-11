"use client";

import { useState, useMemo } from "react";
import { WorkTile } from "./WorkTile";
import type { CaseStudy } from "@/lib/case-studies";

interface WorkGridProps {
  studies: CaseStudy[];
  allTags: string[];
}

export function WorkGrid({ studies, allTags }: WorkGridProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!selectedTag) return studies;
    return studies.filter((s) => s.tags?.includes(selectedTag));
  }, [studies, selectedTag]);

  return (
    <div className="max-w-6xl mx-auto">
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            className={`
              font-mono text-xs uppercase tracking-wider px-3 py-1.5 rounded border transition-colors focus-ring
              ${selectedTag === null
                ? "border-accent text-accent bg-accent-glow/30"
                : "border-surface-border text-text-muted hover:text-text hover:border-surface-border"
              }
            `}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`
                font-mono text-xs uppercase tracking-wider px-3 py-1.5 rounded border transition-colors focus-ring
                ${selectedTag === tag
                  ? "border-accent text-accent bg-accent-glow/30"
                  : "border-surface-border text-text-muted hover:text-text hover:border-surface-border"
                }
              `}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="panel p-8 rounded-lg text-center text-text-muted">
          <p className="font-mono text-xs uppercase tracking-wider mb-2">
            No projects
          </p>
          <p>
            {selectedTag
              ? `No case studies with tag "${selectedTag}".`
              : "No case studies yet. Add Markdown files in content/case-studies/."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((study) => (
            <WorkTile key={study.slug} study={study} />
          ))}
        </div>
      )}
    </div>
  );
}
