"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/nav";
import { site, whatsappLink } from "@/config/site";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#inicio" className="text-gold-gradient text-xl font-bold">
          {site.name}
        </a>

        {/* Menú escritorio */}
        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm text-foreground/70 transition hover:text-gold"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href={whatsappLink()} external className="px-6 py-2 text-sm">
            Escríbeme
          </Button>
        </div>

        {/* Botón hamburguesa (celular) */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          className="text-gold md:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Menú celular */}
      {open && (
        <ul className="flex flex-col gap-1 border-t border-border bg-background px-6 py-4 md:hidden">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-foreground/80 hover:text-gold"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <Button href={whatsappLink()} external className="w-full">
              Hablemos por WhatsApp
            </Button>
          </li>
        </ul>
      )}
    </header>
  );
}