"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { roadmapContent } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Roadmap() {
  return (
    <section id="roadmap" className="py-20 lg:py-28">
      <Container>
        <div className="flex justify-center">
          <span className="mb-6 inline-flex items-center rounded-full border border-border bg-muted-bg px-4 py-1.5 text-sm font-medium text-muted">
            {roadmapContent.badge}
          </span>
        </div>
        <SectionHeading
          title={roadmapContent.title}
          subtitle={roadmapContent.subtitle}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {roadmapContent.examples.map((example, index) => (
            <motion.div
              key={example.prompt}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-dashed border-border bg-white p-8"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Planned
                  </p>
                  <p className="mt-1 text-xl font-semibold text-foreground">
                    &ldquo;{example.prompt}&rdquo;
                  </p>
                </div>
              </div>
              <p className="mt-5 text-muted leading-relaxed">{example.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
