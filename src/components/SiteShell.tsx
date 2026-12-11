"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Butterfly from "./Butterfly";

// Cabeçalho/rodapé do site público. Dentro da plataforma (/painel) o AppShell
// assume a navegação.
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path.startsWith("/painel")) return <>{children}</>;

  return (
    <>
      {/* Topo intencionalmente enxuto: apenas a marca. Os acessos (aluno,
          visitante, plataforma) vivem nos cartões da própria página. */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-jet/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-5 py-3.5 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="salvaCeuma — início">
            <Butterfly size={34} />
            <span className="text-base font-extrabold tracking-tight">
              salva<span className="text-azure">Ceuma</span>
            </span>
          </Link>
        </div>
      </header>

      <div className="flex flex-1 flex-col">{children}</div>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-1.5 px-5 py-8 text-center sm:px-6">
          <Butterfly size={28} />
          <p className="mt-2 text-sm">
            <span className="font-semibold">salvaCeuma</span>
            <span className="text-ash"> · Central de Atendimento Digital</span>
          </p>
          <p className="eyebrow text-balance text-ash">Universidade Ceuma · Projeto Integrador · 2026</p>
        </div>
      </footer>
    </>
  );
}
