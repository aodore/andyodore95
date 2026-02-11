"use client";

import Link from "next/link";
import Image from "next/image";
import type { CaseStudy } from "@/lib/case-studies";

interface WorkTileProps {
  study: CaseStudy;
  priority?: boolean;
}

export function WorkTile({ study, priority }: WorkTileProps) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="panel block overflow-hidden transition-all duration-200 hover:border-accent/40 hover:shadow-[0_0_24px_var(--accent-glow)] focus-ring rounded-lg"
    >
      <div className="aspect-[16/10] relative bg-surface-muted border-b border-surface-border">
        {study.heroImage ? (
          <Image
            src={study.heroImage}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={priority}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-text-muted uppercase tracking-wider">
            No image
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider mb-1">
          {study.client} · {study.year}
        </p>
        <h2 className="font-display text-lg font-semibold">{study.title}</h2>
        {study.excerpt && (
          <p className="mt-2 text-sm text-text-muted line-clamp-2">
            {study.excerpt}
          </p>
        )}
      </div>
    </Link>
  );
}
