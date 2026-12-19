"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { earlyAccessContent } from "@/lib/content";
import { Container } from "@/components/ui/Container";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "done" }
  | { kind: "error"; message: string };

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-foreground placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export function EarlyAccess() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus({ kind: "submitting" });
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: data.consent === "on" }),
      });
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setStatus({
          kind: "error",
          message: body.error ?? "Something went wrong. Please try again.",
        });
        return;
      }
      form.reset();
      setStatus({ kind: "done" });
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn't reach the server. Check your connection and try again.",
      });
    }
  }

  return (
    <section id="early-access" className="py-20 lg:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-dark px-6 py-14 sm:px-12 lg:px-16 lg:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(20,184,166,0.3),transparent_50%)]" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                {earlyAccessContent.title}
              </h2>
              <p className="mt-4 text-lg text-white/85">{earlyAccessContent.subtitle}</p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8">
              {status.kind === "done" ? (
                <div className="flex flex-col items-center py-10 text-center" role="status">
                  <CheckCircle2 className="h-12 w-12 text-primary" />
                  <h3 className="mt-4 text-xl font-semibold text-foreground">
                    Thank you
                  </h3>
                  <p className="mt-2 text-muted">
                    We have your details and will be in touch soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-foreground">
                      Your name
                      <input name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
                    </label>
                    <label className="block text-sm font-medium text-foreground">
                      Work email
                      <input name="email" type="email" required maxLength={254} autoComplete="email" className={fieldClass} />
                    </label>
                  </div>
                  <label className="block text-sm font-medium text-foreground">
                    Company
                    <input name="company" required maxLength={150} autoComplete="organization" className={fieldClass} />
                  </label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-foreground">
                      Number of employees
                      <select name="employees" required defaultValue="" className={fieldClass}>
                        <option value="" disabled>
                          Choose one
                        </option>
                        {earlyAccessContent.employeeBands.map((band) => (
                          <option key={band.value} value={band.value}>
                            {band.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block text-sm font-medium text-foreground">
                      State or region
                      <input name="state" required maxLength={60} autoComplete="address-level1" className={fieldClass} />
                    </label>
                  </div>
                  <label className="block text-sm font-medium text-foreground">
                    How do you run payroll today? <span className="font-normal text-muted">(optional)</span>
                    <textarea
                      name="message"
                      rows={3}
                      maxLength={1000}
                      placeholder="For example: Excel, Tally, our accountant does it"
                      className={fieldClass}
                    />
                  </label>

                  {/* Hidden from people; bots that fill every field are ignored. */}
                  <div className="hidden" aria-hidden="true">
                    <label>
                      Website
                      <input name="website" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>

                  <label className="flex items-start gap-3 text-sm text-muted">
                    <input
                      name="consent"
                      type="checkbox"
                      required
                      className="mt-0.5 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                    />
                    <span>{earlyAccessContent.privacyNote}</span>
                  </label>

                  {status.kind === "error" && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                      {status.message}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status.kind === "submitting"}
                    className="w-full rounded-lg bg-primary px-6 py-3 text-base font-medium text-white shadow-sm shadow-primary/25 transition-colors hover:bg-primary-dark disabled:opacity-60"
                  >
                    {status.kind === "submitting" ? "Sending…" : "Join early access"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
