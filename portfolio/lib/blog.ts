import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  draft?: boolean;
}

export interface BlogPostMeta extends BlogFrontmatter {
  slug: string;
  readingTime: string;
}

export interface BlogPost {
  meta: BlogPostMeta;
  content: string;
}

export interface CategoriesAndTags {
  categories: string[];
  tags: string[];
}

const BLOG_CONTENT_DIR = path.join(process.cwd(), "content", "blog");

function parseFrontmatter(
  slug: string,
  data: Record<string, unknown>,
): BlogFrontmatter {
  const title = typeof data.title === "string" ? data.title.trim() : "";
  const description =
    typeof data.description === "string" ? data.description.trim() : "";
  const date =
    typeof data.date === "string"
      ? data.date.trim()
      : data.date instanceof Date
        ? data.date.toISOString().slice(0, 10)
        : "";
  const category =
    typeof data.category === "string" ? data.category.trim() : "General";
  const tags = Array.isArray(data.tags)
    ? data.tags
        .filter((tag): tag is string => typeof tag === "string")
        .map((tag) => tag.trim())
        .filter(Boolean)
    : [];
  const draft = typeof data.draft === "boolean" ? data.draft : false;

  if (!title || !description || !date) {
    throw new Error(
      `Invalid frontmatter in "${slug}.mdx": title, description, and date are required.`,
    );
  }

  return {
    title,
    description,
    date,
    category,
    tags,
    draft,
  };
}

function getMdxFiles(): string[] {
  if (!fs.existsSync(BLOG_CONTENT_DIR)) {
    return [];
  }
  return fs
    .readdirSync(BLOG_CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"));
}

export function getAllPosts(): BlogPostMeta[] {
  const files = getMdxFiles();
  const isProd = process.env.NODE_ENV === "production";

  const posts = files
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, "");
      const filePath = path.join(BLOG_CONTENT_DIR, filename);
      const raw = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(raw);
      const frontmatter = parseFrontmatter(slug, data);
      const stats = readingTime(content);

      return {
        ...frontmatter,
        slug,
        readingTime: stats.text,
      } satisfies BlogPostMeta;
    })
    .filter((post) => !(isProd && post.draft));

  return posts.sort((a, b) => {
    const timeA = Date.parse(a.date);
    const timeB = Date.parse(b.date);
    if (Number.isNaN(timeA) || Number.isNaN(timeB)) {
      return b.date.localeCompare(a.date);
    }
    return timeB - timeA;
  });
}

export function getPostBySlug(slug: string): BlogPost | null {
  const sanitizedSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  if (!sanitizedSlug || sanitizedSlug !== slug) {
    return null;
  }

  const filePath = path.join(BLOG_CONTENT_DIR, `${sanitizedSlug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = parseFrontmatter(sanitizedSlug, data);

  if (process.env.NODE_ENV === "production" && frontmatter.draft) {
    return null;
  }

  const stats = readingTime(content);

  return {
    meta: {
      ...frontmatter,
      slug: sanitizedSlug,
      readingTime: stats.text,
    },
    content,
  };
}

export function getAllCategoriesAndTags(): CategoriesAndTags {
  const posts = getAllPosts();
  const categorySet = new Set<string>();
  const tagSet = new Set<string>();

  for (const post of posts) {
    if (post.category) {
      categorySet.add(post.category);
    }
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }

  return {
    categories: Array.from(categorySet).sort((a, b) => a.localeCompare(b)),
    tags: Array.from(tagSet).sort((a, b) => a.localeCompare(b)),
  };
}
