/// <reference types="next" />
/// <reference types="next/image-types/global" />

import type { Metadata, Viewport } from "next";
// @ts-ignore -- Next.js provides CSS import typings through its generated environment types
import "./globals.css";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "salvaCeuma · Universidade Ceuma",
  description:
    "Central de Atendimento Digital da Universidade Ceuma — tire dúvidas, consulte requerimentos e registre ocorrências com a Ceuminha.",
};

// Mobile: `viewportFit: "cover"` libera o uso de env(safe-area-inset-*),
// necessário para o dock inferior não cair sob o indicador de home do iPhone.
// `maximumScale` NÃO é limitado de propósito: travar o zoom quebra a
// acessibilidade de quem precisa ampliar a tela.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  viewportFit: "cover",
  themeColor: "#0d0d0d",
  colorScheme: "dark",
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
