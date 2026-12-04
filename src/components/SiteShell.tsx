"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Mostra cabeçalho/rodapé do site público, exceto dentro da plataforma (/painel).
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path.startsWith("/painel")) return <>{children}</>;
  return (
    <>
      <header className="header">
        <Link href="/" className="logo">salva<span>Ceuma</span></Link>
        <nav>
          <Link href="/">Início</Link>
          <Link href="/chat">Ceuminha</Link>
          <Link href="/painel">Plataforma</Link>
          <Link href="/login" className="btn btn-sm">Entrar</Link>
        </nav>
      </header>
      {children}
      <footer className="footer">salvaCeuma · Hub M14 · Projeto Integrador CEUMA · 2026</footer>
    </>
  );
}
