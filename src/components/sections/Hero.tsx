import Button from "@/components/ui/Button";
import { site, whatsappLink } from "@/config/site";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gold">
        Desarrollo web profesional
      </p>
      <h1 className="text-gold-gradient text-5xl font-bold sm:text-7xl">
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
    </section>
  );
}