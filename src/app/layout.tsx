import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/config/site";
import Navbar from "@/components/layout/Navbar";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

export const metadata: Metadata = {
  title: `${site.name} | Páginas web y sistemas para tu negocio`,
  description: site.tagline,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}