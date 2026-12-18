"use client";

import { motion } from "framer-motion";
import { Globe, Store, Database, Smartphone, Check } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { services, type Service } from "@/data/services";
import { whatsappLink } from "@/config/site";

const icons: Record<Service["icon"], React.ElementType> = {
  globe: Globe,
  store: Store,
  database: Database,
  smartphone: Smartphone,
};

export default function Services() {
  return (
    <Section id="servicios">
      <SectionTitle
        eyebrow="Servicios"
        title="Lo que puedo construir para ti"
        description="Desde una página sencilla hasta un sistema completo para manejar tu negocio."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service, index) => {
          const Icon = icons[service.icon];
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="flex h-full flex-col">
                <Icon className="mb-5 text-gold" size={36} />
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-2 text-foreground/70">
                  {service.description}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-foreground/80"
                    >
                      <Check size={18} className="mt-0.5 shrink-0 text-gold" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  href={whatsappLink(service.whatsappMessage)}
                  external
                  variant="outline"
                  className="mt-8"
                >
                  Lo quiero
                </Button>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
