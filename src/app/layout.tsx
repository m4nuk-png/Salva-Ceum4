/// <reference types="next" />
/// <reference types="next/image-types/global" />

import type { Metadata } from "next";
// @ts-ignore -- Next.js provides CSS import typings through its generated environment types
import "./globals.css";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "salvaCeuma · Universidade Ceuma",
  description:
    "Central de Atendimento Digital da Universidade Ceuma — tire dúvidas, consulte requerimentos e registre ocorrências com a Ceuminha.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
