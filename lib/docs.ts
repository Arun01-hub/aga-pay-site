import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

/* ---------------------------------------------------------------------------
 * Product documentation
 *
 * Pages are Markdown files in content/docs/<section>/<slug>.md, read at build
 * time. Each file starts with a small front-matter block:
 *
 *   ---
 *   title: Run monthly payroll
 *   description: One line shown in lists and search results.
 *   order: 3
 *   ---
 *
 * Add a page by adding a file; it appears in the sidebar of its section,
 * sorted by `order`. Link between pages with /docs/<section>/<slug>.
 * ------------------------------------------------------------------------- */

export const docSections = [
  {
    id: "get-started",
    title: "Get started",
    description: "Install aga-pay, sign in and set up your company, from first login to your first payroll.",
  },
  {
    id: "user-guide",
    title: "User guide",
    description: "Step-by-step guides for every screen, from onboarding employees to approving payroll.",
  },
  {
    id: "reference",
    title: "Reference",
    description: "Roles, statuses, statutory rules, fields and reports, for looking things up.",
  },
] as const;

export type DocSectionId = (typeof docSections)[number]["id"];

export interface DocHeading {
  id: string;
  text: string;
}

export interface DocPage {
  section: DocSectionId;
  slug: string;
  title: string;
  description: string;
  order: number;
  html: string;
  headings: DocHeading[];
}

const docsRoot = path.join(process.cwd(), "content", "docs");

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function parseFrontMatter(raw: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  const data: Record<string, string> = {};
  if (!match) return { data, body: raw };
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx > 0) data[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  return { data, body: raw.slice(match[0].length) };
}

function render(markdown: string) {
  const headings: DocHeading[] = [];
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const id = slugify(text);
        if (depth === 2) headings.push({ id, text: text.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}"><a href="#${id}">${text}</a></h${depth}>\n`;
      },
    },
  });
  // Wrap tables so wide ones scroll on small screens.
  const html = (marked.parse(markdown, { async: false }) as string)
    .replace(/<table>/g, '<div class="doc-table"><table>')
    .replace(/<\/table>/g, "</table></div>");
  return { html, headings };
}

let cache: DocPage[] | null = null;

export function getAllDocs(): DocPage[] {
  if (cache) return cache;
  const pages: DocPage[] = [];
  for (const section of docSections) {
    const dir = path.join(docsRoot, section.id);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
      const { data, body } = parseFrontMatter(fs.readFileSync(path.join(dir, file), "utf8"));
      const { html, headings } = render(body);
      pages.push({
        section: section.id,
        slug: file.replace(/\.md$/, ""),
        title: data.title ?? file,
        description: data.description ?? "",
        order: Number(data.order ?? 99),
        html,
        headings,
      });
    }
  }
  pages.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  cache = pages;
  return pages;
}

export function getSectionDocs(section: DocSectionId) {
  return getAllDocs().filter((d) => d.section === section);
}

export function getDoc(section: string, slug: string) {
  return getAllDocs().find((d) => d.section === section && d.slug === slug);
}

/** Pages in reading order across all sections, for previous/next links. */
export function getReadingOrder() {
  return docSections.flatMap((s) => getSectionDocs(s.id));
}
