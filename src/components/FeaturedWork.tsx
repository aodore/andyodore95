"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { WorkTile } from "./WorkTile";
import type { CaseStudy } from "@/lib/case-studies";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

interface FeaturedWorkProps {
  studies: CaseStudy[];
}

export function FeaturedWork({ studies }: FeaturedWorkProps) {
  return (
    <section className="max-w-6xl mx-auto panel p-6 rounded-lg border border-surface-border">
      <p className="font-mono text-label text-text-muted uppercase tracking-wider mb-4">
        Featured work
      </p>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {studies.map((study, i) => (
          <motion.div key={study.slug} variants={item}>
            <WorkTile study={study} priority={i < 2} />
          </motion.div>
        ))}
      </motion.div>
      <div className="mt-6 text-center">
        <Link
          href="/work"
          className="font-mono text-sm text-accent hover:text-accent-muted uppercase tracking-wider focus-ring rounded"
        >
          View all work →
        </Link>
      </div>
    </section>
  );
}
