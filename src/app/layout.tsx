/// <reference types="next" />
/// <reference types="next/image-types/global" />

import type { Metadata } from "next";
import Link from "next/link";
// @ts-ignore -- Next.js provides CSS import typings through its generated environment types
import "./globals.css";

export const metadata: Metadata = {
  title: "salvaCeuma",
  description: "Atendimento acadêmico simples, rápido e digital — com a Ceuminha.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="header">
          <Link href="/" className="logo">salva<span>Ceuma</span></Link>
          <nav>
            <Link href="/">Início</Link>
            <Link href="/chat">Ceuminha</Link>
            <Link href="/login" className="btn btn-sm">Entrar</Link>
          </nav>
        </header>
        {children}
        <footer className="footer">salvaCeuma · Hub M14 · Projeto Integrador CEUMA · 2026</footer>
      </body>
    </html>
  );
}
