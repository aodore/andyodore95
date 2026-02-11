import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content", "case-studies");

export interface CaseStudyFrontmatter {
  title: string;
  client: string;
  year: string;
  role: string;
  tags: string[];
  heroImage: string;
  excerpt: string;
  featured?: boolean;
}

export interface CaseStudy extends CaseStudyFrontmatter {
  slug: string;
  content: string;
}

function getSlugFromFilename(filename: string): string {
  return filename.replace(/\.md$/, "");
}

export function getAllCaseStudies(): CaseStudy[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));
  const studies: CaseStudy[] = files.map((filename) => {
    const slug = getSlugFromFilename(filename);
    const fullPath = path.join(CONTENT_DIR, filename);
    const raw = fs.readFileSync(fullPath, "utf-8");
    const { data, content } = matter(raw);
    return {
      slug,
      content,
      title: data.title ?? "",
      client: data.client ?? "",
      year: data.year ?? "",
      role: data.role ?? "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      heroImage: data.heroImage ?? "",
      excerpt: data.excerpt ?? "",
      featured: Boolean(data.featured),
    };
  });
  return studies.sort((a, b) => (b.year || "").localeCompare(a.year || ""));
}

export function getCaseStudyBySlug(slug: string): CaseStudy | null {
  const pathWithExt = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(pathWithExt)) return null;
  const raw = fs.readFileSync(pathWithExt, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    content,
    title: data.title ?? "",
    client: data.client ?? "",
    year: data.year ?? "",
    role: data.role ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    heroImage: data.heroImage ?? "",
    excerpt: data.excerpt ?? "",
    featured: Boolean(data.featured),
  };
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return getAllCaseStudies().filter((s) => s.featured);
}
