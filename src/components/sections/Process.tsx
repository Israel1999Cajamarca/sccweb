"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  FileText,
  Palette,
  Code2,
  Rocket,
} from "lucide-react";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import { steps, type Step } from "@/data/steps";

const icons: Record<Step["icon"], React.ElementType> = {
  message: MessageCircle,
  file: FileText,
  palette: Palette,
  code: Code2,
  rocket: Rocket,
};

export default function Process() {
  return (
    <Section id="proceso">
      <SectionTitle
        eyebrow="Cómo trabajo"
        title="Un proceso simple y transparente"
        description="Sabrás en cada momento qué sigue y cuánto tiempo falta."
      />

      <div className="relative mx-auto max-w-3xl">
        {/* Línea vertical */}
        <div className="absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent" />

        <ol className="space-y-10">
          {steps.map((step, index) => {
            const Icon = icons[step.icon];
            return (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex gap-6"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold bg-background text-gold">
                  <Icon size={22} />
                </div>
                <div className="pt-1">
                  <span className="text-xs uppercase tracking-widest text-gold">
                    Paso {index + 1}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-foreground/70">{step.description}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}