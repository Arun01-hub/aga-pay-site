import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DocsShell } from "@/components/docs/DocsShell";
import { docSections, getAllDocs, getDoc, getReadingOrder } from "@/lib/docs";

type Params = { section: string; slug: string };

export function generateStaticParams(): Params[] {
  return getAllDocs().map((d) => ({ section: d.section, slug: d.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { section, slug } = await params;
  const doc = getDoc(section, slug);
  if (!doc) return {};
  return { title: `${doc.title} — Payfold docs`, description: doc.description };
}

export default async function DocPage({ params }: { params: Promise<Params> }) {
  const { section, slug } = await params;
  const doc = getDoc(section, slug);
  if (!doc) notFound();

  const order = getReadingOrder();
  const index = order.findIndex((d) => d.section === section && d.slug === slug);
  const prev = order[index - 1];
  const next = order[index + 1];
  const sectionTitle = docSections.find((s) => s.id === doc.section)?.title;

  return (
    <DocsShell activeSection={doc.section} activeSlug={doc.slug}>
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_13rem]">
        <article className="min-w-0">
          <p className="text-sm font-medium text-primary">{sectionTitle}</p>
          <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight sm:text-4xl">{doc.title}</h1>
          {doc.description && <p className="mt-3 text-lg text-muted">{doc.description}</p>}
          <div className="doc-prose mt-8" dangerouslySetInnerHTML={{ __html: doc.html }} />

          <nav aria-label="Previous and next page" className="mt-14 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
            {prev ? (
              <Link href={`/docs/${prev.section}/${prev.slug}`} className="group rounded-xl border border-border p-4 hover:border-primary">
                <span className="flex items-center gap-1 text-xs text-muted"><ArrowLeft className="h-3 w-3" aria-hidden /> Previous</span>
                <span className="mt-1 block font-medium group-hover:text-primary">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/docs/${next.section}/${next.slug}`} className="group rounded-xl border border-border p-4 text-right hover:border-primary">
                <span className="flex items-center justify-end gap-1 text-xs text-muted">Next <ArrowRight className="h-3 w-3" aria-hidden /></span>
                <span className="mt-1 block font-medium group-hover:text-primary">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

        {doc.headings.length > 1 && (
          <aside className="hidden text-sm xl:block">
            <div className="sticky top-24">
              <p className="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">On this page</p>
              <ul className="space-y-1.5">
                {doc.headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-muted hover:text-primary">{h.text}</a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </DocsShell>
  );
}
