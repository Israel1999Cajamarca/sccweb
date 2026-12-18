"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";

const questions = [
  {
    question: "¿Cuánto cuesta una página web o un sistema?",
    answer: "Los proyectos tienen precios desde los valores publicados en los planes. El costo final depende de las funciones, el contenido y el alcance; siempre recibirás una propuesta antes de comenzar.",
  },
  {
    question: "¿Cuánto tiempo demora el desarrollo?",
    answer: "Una página básica suele tomar entre una y dos semanas. Una tienda o menú digital puede tomar entre dos y tres semanas. Los sistemas a medida se planifican según sus funcionalidades.",
  },
  {
    question: "¿Podré actualizar mi página o mis productos?",
    answer: "Sí. Cuando el proyecto incluya administración de contenido, te explicaré cómo actualizar la información y utilizar las herramientas.",
  },
  {
    question: "¿La página funcionará en celulares?",
    answer: "Sí. Los proyectos se desarrollan con diseño adaptable para que puedan utilizarse desde celulares, tablets y computadoras.",
  },
  {
    question: "¿Cómo empezamos?",
    answer: "Escríbeme por WhatsApp, cuéntame qué necesita tu negocio y conversaremos sobre el alcance, el precio y el plazo de entrega.",
  },
];

export default function Faq() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <Section id="preguntas">
      <SectionTitle
        eyebrow="Preguntas frecuentes"
        title="Resolvamos tus dudas"
        description="Algunos detalles importantes antes de comenzar tu proyecto."
      />
      <div className="mx-auto max-w-3xl divide-y divide-border rounded-2xl border border-border bg-card px-6">
        {questions.map((item, index) => (
          <div key={item.question} className="py-5">
            <button
              type="button"
              aria-expanded={active === index}
              onClick={() => setActive(active === index ? null : index)}
              className="flex w-full items-center justify-between gap-4 text-left font-semibold transition hover:text-gold"
            >
              {item.question}
              <ChevronDown className={`shrink-0 transition-transform ${active === index ? "rotate-180 text-gold" : ""}`} size={20} />
            </button>
            {active === index && (
              <p className="mt-3 pr-8 leading-relaxed text-foreground/70">{item.answer}</p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
