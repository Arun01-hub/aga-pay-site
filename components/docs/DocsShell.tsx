import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { docSections, getSectionDocs } from "@/lib/docs";
import { cn } from "@/lib/utils";

/** Page frame for /docs: site header, a section sidebar, and the footer. */
export function DocsShell({
  children,
  activeSection,
  activeSlug,
}: {
  children: React.ReactNode;
  activeSection?: string;
  activeSlug?: string;
}) {
  return (
    <>
      <Header />
      <main className="pt-24 pb-20">
        <Container className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <nav aria-label="Documentation" className="hidden text-sm lg:block lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
            <Link
              href="/docs"
              className={cn(
                "mb-4 block font-semibold",
                !activeSection ? "text-primary" : "text-foreground hover:text-primary",
              )}
            >
              Documentation home
            </Link>
            <div className="space-y-6">
              {docSections.map((section) => (
                <div key={section.id}>
                  <p className="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">{section.title}</p>
                  <ul className="space-y-1 border-l border-border">
                    {getSectionDocs(section.id).map((doc) => {
                      const active = doc.section === activeSection && doc.slug === activeSlug;
                      return (
                        <li key={doc.slug}>
                          <Link
                            href={`/docs/${doc.section}/${doc.slug}`}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "-ml-px block border-l py-1 pl-3",
                              active
                                ? "border-primary font-medium text-primary"
                                : "border-transparent text-muted hover:border-muted hover:text-foreground",
                            )}
                          >
                            {doc.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
          <div className="min-w-0">
            {activeSection && (
              <Link href="/docs" className="mb-4 inline-block text-sm font-medium text-primary hover:underline lg:hidden">
                ← All documentation
              </Link>
            )}
            {children}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
