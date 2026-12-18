"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { plans } from "@/data/plans";
import { whatsappLink } from "@/config/site";
import { cn } from "@/lib/cn";

export default function Plans() {
  return (
    <Section id="planes">
      <SectionTitle
        eyebrow="Planes"
        title="Precios claros desde el inicio"
        description="Los precios son desde. El valor final depende de lo que necesites y lo confirmamos en la propuesta."
      />

      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative"
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-semibold text-black">
                Más popular
              </span>
            )}
            <Card
              className={cn(
                "flex h-full flex-col",
                plan.highlighted && "border-gold shadow-lg shadow-gold/20"
              )}
            >
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="mt-2 min-h-12 text-sm text-foreground/70">
                {plan.tagline}
              </p>

              <p className="mt-6 text-sm text-foreground/60">
                desde{" "}
                <span className="text-gold-gradient text-5xl font-bold">
                  ${plan.priceFrom}
                </span>
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-foreground/80"
                  >
                    <Check size={18} className="mt-0.5 shrink-0 text-gold" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-lg bg-background/60 p-4 text-xs text-foreground/70">
                <p>
                  <strong className="text-foreground">Ideal para:</strong>{" "}
                  {plan.idealFor}
                </p>
                <p className="mt-2">
                  <strong className="text-foreground">Entrega:</strong>{" "}
                  {plan.delivery}
                </p>
              </div>

              <Button
                href={whatsappLink(plan.whatsappMessage)}
                external
                variant={plan.highlighted ? "primary" : "outline"}
                className="mt-6"
              >
                {plan.cta}
              </Button>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}