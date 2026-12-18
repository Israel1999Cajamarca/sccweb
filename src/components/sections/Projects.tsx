"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import DeviceMockup from "@/components/ui/DeviceMockup";
import { projects } from "@/data/projects";
import { whatsappLink } from "@/config/site";
import { cn } from "@/lib/cn";

const filters = ["Todos", "Página web", "Tienda o menú", "Sistema"] as const;

export default function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("Todos");

  const visible =
    active === "Todos"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <Section id="proyectos">
      <SectionTitle
        eyebrow="Proyectos"
        title="Trabajos que puedo hacer"
        description="Ejemplos demostrativos del tipo de proyectos que construyo para negocios como el tuyo."
      />

      {/* Filtros */}
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActive(filter)}
            className={cn(
              "rounded-full border px-5 py-2 text-sm transition",
              active === filter
                ? "border-gold bg-gold text-black"
                : "border-border text-foreground/70 hover:border-gold/50 hover:text-gold"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Tarjetas */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="flex h-full flex-col">
                <DeviceMockup title={project.title} />
                <span className="mt-6 text-xs uppercase tracking-widest text-gold">
                  {project.business} · {project.category}
                </span>
                <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm text-foreground/70">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3 py-1 text-xs text-foreground/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Button
                  href={whatsappLink(project.whatsappMessage)}
                  external
                  variant="outline"
                  className="mt-6"
                >
                  Quiero algo así
                </Button>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
}