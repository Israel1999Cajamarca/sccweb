"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { site, whatsappLink } from "@/config/site";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-16 text-center"
    >
      {/* Fondo */}
      <div className="bg-grid absolute inset-0" />
      <div className="animate-float absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-gold/20 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center"
      >
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gold">
          Desarrollo web profesional
        </p>
        <h1 className="text-gold-gradient text-6xl font-bold sm:text-8xl">
          {site.name}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-foreground/70">
          {site.tagline}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href={whatsappLink()} external>
            Hablemos por WhatsApp
          </Button>
          <Button href="#proyectos" variant="outline">
            Ver proyectos
          </Button>
        </div>
      </motion.div>
    </section>
  );
}