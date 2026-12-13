import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Compass, Rocket } from "lucide-react";
import { DocsShell } from "@/components/docs/DocsShell";
import { docSections, getSectionDocs } from "@/lib/docs";

export const metadata: Metadata = {
  title: "aga-pay documentation — get started, user guide and reference",
  description:
    "How to install aga-pay, onboard employees, manage leave and attendance, and run and approve monthly payroll.",
};

const icons = { "get-started": Rocket, "user-guide": BookOpen, reference: Compass } as const;

export default function DocsHome() {
  return (
    <DocsShell>
      <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">aga-pay documentation</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        Everything you need to run payroll and HR in aga-pay, from installing the server and onboarding
        employees to approving the monthly payroll run.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {docSections.map((section) => {
          const Icon = icons[section.id];
          const docs = getSectionDocs(section.id);
          return (
            <section key={section.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <Icon className="h-6 w-6 text-primary" aria-hidden />
              <h2 className="mt-3 text-lg font-bold">{section.title}</h2>
              <p className="mt-1 text-sm text-muted">{section.description}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {docs.map((doc) => (
                  <li key={doc.slug}>
                    <Link href={`/docs/${doc.section}/${doc.slug}`} className="text-primary hover:underline">
                      {doc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </DocsShell>
  );
}
