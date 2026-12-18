"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { benefits, payrollMonthSteps } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Benefits() {
  return (
    <section className="bg-muted-bg py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              title="Built around the payroll month"
              subtitle="Payfold follows the way payroll is actually done: work it out, check it, approve it, then lock it."
              centered={false}
            />
            <ul className="mt-10 space-y-5">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-lg font-medium text-foreground leading-snug">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-8 lg:p-10">
              <h3 className="text-lg font-semibold text-foreground">
                A payroll month in Payfold
              </h3>
              <ol className="mt-6 space-y-5">
                {payrollMonthSteps.map((step, index) => (
                  <li key={step.label} className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{step.label}</p>
                      <p className="mt-0.5 text-sm text-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
