import { site } from "@/config/site";
import { navItems } from "@/data/nav";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <a href="#inicio" className="text-lg font-bold text-gold-gradient">{site.name}</a>
          <p className="mt-1 text-sm text-foreground/60">{site.tagline}</p>
        </div>
        <nav aria-label="Navegación del pie de página" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-foreground/60 transition hover:text-gold">
              {item.label}
            </a>
          ))}
        </nav>
        <p className="text-xs text-foreground/50">© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
