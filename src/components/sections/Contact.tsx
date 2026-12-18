import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import { site, whatsappLink } from "@/config/site";

export default function Contact() {
  return (
    <Section id="contacto" className="pt-12">
      <div className="rounded-3xl border border-gold/25 bg-card px-6 py-14 text-center sm:px-12">
        <SectionTitle
          eyebrow="Contacto"
          title="Hagamos crecer tu negocio"
          description="Cuéntame qué tienes en mente. Podemos conversar sin compromiso y definir juntos el siguiente paso."
        />
        <div className="flex flex-wrap justify-center gap-4">
          <Button href={whatsappLink("Hola, quiero conversar sobre un proyecto para mi negocio.")} external>
            Escribir por WhatsApp
          </Button>
          <Button href={`mailto:${site.email}`} variant="outline">
            Enviar un correo
          </Button>
        </div>
        {site.email.includes("@") && !site.email.includes("ejemplo.com") && (
          <p className="mt-6 text-sm text-foreground/60">{site.email}</p>
        )}
      </div>
    </Section>
  );
}
