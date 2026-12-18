import type { Metadata } from "next";
import { CheckCircle2, Download, Server } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import {
  releaseChecksumUrl,
  releaseUrl,
  serverDownload,
  type ServerRelease,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Download Payfold Server — installer and system requirements",
  description:
    "Download the Payfold Server installer for Windows. Lists available versions and the system requirements for installing on your own server.",
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function ReleaseCard({ release, latest }: { release: ServerRelease; latest: boolean }) {
  const url = releaseUrl(release);
  const checksumUrl = releaseChecksumUrl(release);

  return (
    <article className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-bold text-foreground">Version {release.version}</h3>
            {latest && (
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                Latest
              </span>
            )}
            <span className="rounded-full bg-muted-bg px-2.5 py-0.5 text-xs font-medium text-muted ring-1 ring-border">
              {release.channel}
            </span>
          </div>
          <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm text-muted sm:grid-cols-[auto_1fr]">
            <dt className="font-medium text-foreground">File</dt>
            <dd className="break-all font-mono">{release.fileName}</dd>
            <dt className="font-medium text-foreground">Platform</dt>
            <dd>{release.platform}</dd>
            {release.releaseDate && (
              <>
                <dt className="font-medium text-foreground">Released</dt>
                <dd>{formatDate(release.releaseDate)}</dd>
              </>
            )}
            {release.size && (
              <>
                <dt className="font-medium text-foreground">Size</dt>
                <dd>{release.size}</dd>
              </>
            )}
            {release.sha256 && (
              <>
                <dt className="font-medium text-foreground">SHA-256</dt>
                <dd className="break-all font-mono text-xs leading-5">
                  {release.sha256}
                  {checksumUrl && (
                    <>
                      {" "}
                      <a
                        href={checksumUrl}
                        className="font-sans font-medium text-primary hover:text-primary-dark"
                      >
                        (.sha256 file)
                      </a>
                    </>
                  )}
                </dd>
              </>
            )}
          </dl>
        </div>

        <div className="shrink-0">
          {url ? (
            <a
              href={url}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-primary/25 transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download {release.version}
            </a>
          ) : (
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <span
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-border bg-muted-bg px-5 py-2.5 text-sm font-medium text-muted"
                aria-disabled="true"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Not yet available
              </span>
              <a
                href={serverDownload.contactHref}
                className="text-sm font-medium text-primary hover:text-primary-dark"
              >
                Request access
              </a>
            </div>
          )}
        </div>
      </div>

      {release.notes.length > 0 && (
        <ul className="mt-6 space-y-2 border-t border-border pt-6">
          {release.notes.map((note) => (
            <li key={note} className="flex gap-2.5 text-sm text-muted">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function DownloadPage() {
  const { releases, requirements, installSteps } = serverDownload;

  return (
    <>
      <Header />
      <main className="pt-28 lg:pt-32">
        <Container className="pb-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Server className="h-6 w-6 text-primary" aria-hidden="true" />
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {serverDownload.title}
            </h1>
            <p className="mt-4 text-lg text-muted">{serverDownload.subtitle}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="#versions">Available versions</Button>
              <Button href="#requirements" variant="outline">
                System requirements
              </Button>
            </div>
          </div>
        </Container>

        <section id="versions" className="scroll-mt-24 py-12 lg:py-16">
          <Container className="max-w-4xl">
            <SectionHeading
              title="Available versions"
              subtitle="Newest first. Each installer upgrades an existing install in place."
            />
            <div className="mt-10 space-y-6">
              {releases.length === 0 ? (
                <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
                  <p className="font-semibold text-foreground">No version is available to download right now.</p>
                  <p className="mt-2 text-sm text-muted">
                    A new release is on its way. Ask us for access and we&apos;ll send it to you when it&apos;s ready.
                  </p>
                  <a href={serverDownload.contactHref} className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
                    Request access
                  </a>
                </div>
              ) : (
                releases.map((release, i) => (
                  <ReleaseCard key={release.version} release={release} latest={i === 0} />
                ))
              )}
            </div>
          </Container>
        </section>

        <section id="requirements" className="scroll-mt-24 bg-muted-bg py-12 lg:py-16">
          <Container className="max-w-4xl">
            <SectionHeading
              title="System requirements"
              subtitle="Check these before you install. They apply to every version listed above unless its notes say otherwise."
            />
            <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Server system requirements</caption>
                <thead className="bg-muted-bg">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold text-foreground sm:px-6">
                      Component
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-foreground sm:px-6">
                      Requirement
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {requirements.map((row) => (
                    <tr key={row.component} className="align-top">
                      <th
                        scope="row"
                        className="w-1/3 px-4 py-3 font-medium text-foreground sm:px-6"
                      >
                        {row.component}
                      </th>
                      <td className="px-4 py-3 text-muted sm:px-6">{row.requirement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </section>

        <section id="install" className="scroll-mt-24 py-12 lg:py-16">
          <Container className="max-w-4xl">
            <SectionHeading title="Install in four steps" />
            <ol className="mx-auto mt-10 max-w-2xl space-y-4">
              {installSteps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-muted">{step}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
