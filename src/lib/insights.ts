import fs from "fs";
import path from "path";
import matter from "gray-matter";

const insightsDirectory = path.join(process.cwd(), "content/insights");

export type InsightMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readingTime: number;
};

export type Insight = InsightMeta & {
  content: string;
};

export function getAllInsights(): InsightMeta[] {
  if (!fs.existsSync(insightsDirectory)) return [];

  const files = fs.readdirSync(insightsDirectory).filter((f) => f.endsWith(".mdx"));

  const insights = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "");
    const fullPath = path.join(insightsDirectory, filename);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(fileContents);

    return {
      slug,
      title: data.title as string,
      description: data.description as string,
      date: data.date as string,
      category: data.category as string,
      readingTime: (data.readingTime as number) || 5,
    };
  });

  return insights.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getInsightBySlug(slug: string): Insight | null {
  const fullPath = path.join(insightsDirectory, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title as string,
    description: data.description as string,
    date: data.date as string,
    category: data.category as string,
    readingTime: (data.readingTime as number) || 5,
    content,
  };
}

export function getAllInsightSlugs(): string[] {
  return getAllInsights().map((i) => i.slug);
}
