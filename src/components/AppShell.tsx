"use client";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, FileText, ClipboardList, LogOut, type LucideIcon } from "lucide-react";
import Butterfly from "./Butterfly";
import { clearToken, isLogged } from "@/lib/api";
import { isAdmin, resetMe, useMe } from "@/lib/useMe";

type NavItem = { href: string; label: string; icon?: LucideIcon; butterfly?: boolean };

// A Ceuminha vive na borboleta isolada do topo e o Perfil no avatar (embaixo);
// nenhum dos dois se repete aqui, para não duplicar funções.
const nav: NavItem[] = [
  { href: "/painel", label: "Mural", icon: Home },
  { href: "/painel/requerimentos", label: "Requerimentos", icon: FileText },
  { href: "/painel/ocorrencias", label: "Ocorrências", icon: ClipboardList },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const me = useMe();
  const inicial = (me?.name ?? "A").charAt(0).toUpperCase();

  // /painel exige login (no modo mock o acesso fica liberado).
  useEffect(() => {
    if (!isLogged()) router.replace("/login");
  }, [router]);

  function sair() {
    clearToken();
    resetMe();
    router.push("/login");
  }

  // Botão-ícone do dock (compartilhado entre desktop e mobile).
  function DockLink({ n }: { n: NavItem }) {
    const active = n.href === "/painel" ? path === n.href : path.startsWith(n.href);
    return (
      <Link
        href={n.href}
        aria-label={n.label}
        aria-current={active ? "page" : undefined}
        className={`group relative flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ${
          active
            ? "bg-bold/90 text-white glow-azure"
            : "text-ash hover:bg-white/10 hover:text-soft"
        }`}
      >
        {n.butterfly ? (
          <span className="pointer-events-none flex items-center justify-center">
            <Butterfly size={26} />
          </span>
        ) : (
          n.icon && <n.icon className="h-[1.3rem] w-[1.3rem]" strokeWidth={1.8} />
        )}
        {/* Rótulo em tooltip de vidro (desktop) */}
        <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg glass px-2.5 py-1 text-xs font-medium text-soft opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
          {n.label}
        </span>
      </Link>
    );
  }

  return (
    <div className="relative flex min-h-screen">
      {/* ===================== DOCK DESKTOP (trilho de vidro) ===================== */}
      <aside className="sticky top-0 z-30 hidden h-screen w-24 shrink-0 flex-col items-center py-6 md:flex">
        {/* Borboleta isolada = Ceuminha (chat). O Mural fica na casinha. */}
        <Link
          href="/painel/ceuminha"
          aria-label="Ceuminha"
          aria-current={path.startsWith("/painel/ceuminha") ? "page" : undefined}
          className={`group relative mb-4 flex h-14 w-14 items-center justify-center rounded-full glass transition-all duration-300 hover:scale-105 ${
            path.startsWith("/painel/ceuminha") ? "glow-azure" : ""
          }`}
        >
          <Butterfly size={30} />
          <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg glass px-2.5 py-1 text-xs font-medium text-soft opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
            Ceuminha
          </span>
        </Link>

        {/* Navegação principal */}
        <nav className="flex flex-col items-center gap-1.5 rounded-4xl glass p-2">
          {nav.map((n) => (
            <DockLink key={n.href} n={n} />
          ))}
        </nav>

        {/* Conta — avatar + sair */}
        <div className="mt-auto flex flex-col items-center gap-1.5 rounded-4xl glass p-2">
          <Link
            href="/painel/perfil"
            aria-label={`Perfil de ${me?.name ?? "aluno"}`}
            aria-current={path.startsWith("/painel/perfil") ? "page" : undefined}
            className={`group relative flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-azure to-bold text-sm font-bold text-white transition-transform hover:scale-105 ${
              path.startsWith("/painel/perfil") ? "glow-azure" : ""
            }`}
          >
            {inicial}
            <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg glass px-2.5 py-1 text-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
              <strong className="block text-soft">{me?.name ?? "Carregando…"}</strong>
              <small className="text-ash">{isAdmin(me) ? "Administrador" : "Aluno"}</small>
            </span>
          </Link>
          <button
            onClick={sair}
            aria-label="Sair"
            className="group relative flex h-12 w-12 items-center justify-center rounded-full text-ash transition-all hover:bg-red-500/15 hover:text-red-300"
          >
            <LogOut className="h-[1.2rem] w-[1.2rem]" strokeWidth={1.8} />
            <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg glass px-2.5 py-1 text-xs font-medium text-soft opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
              Sair
            </span>
          </button>
        </div>
      </aside>

      {/* ===================== CONTEÚDO ===================== */}
      <main className="relative min-w-0 flex-1 overflow-hidden p-5 pb-28 md:p-10 md:pb-10">
        <div className="pointer-events-none absolute -top-40 right-0 h-95 w-95 blob opacity-25" />
        <div className="relative mx-auto max-w-5xl">{children}</div>
      </main>

      {/* ===================== DOCK MOBILE (inferior flutuante) ===================== */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-4 md:hidden">
        <div className="flex items-center gap-0.5 rounded-full glass px-2 py-2">
          {/* Ceuminha (borboleta) — mesma função da isolada do desktop */}
          <Link
            href="/painel/ceuminha"
            aria-label="Ceuminha"
            aria-current={path.startsWith("/painel/ceuminha") ? "page" : undefined}
            className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ${
              path.startsWith("/painel/ceuminha") ? "bg-bold/90 glow-azure" : "hover:bg-white/10"
            }`}
          >
            <Butterfly size={26} />
          </Link>
          {nav.map((n) => (
            <DockLink key={n.href} n={n} />
          ))}
          {/* Avatar = acesso ao perfil (igual ao desktop) */}
          <Link
            href="/painel/perfil"
            aria-label="Meu perfil"
            aria-current={path.startsWith("/painel/perfil") ? "page" : undefined}
            className={`flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-azure to-bold text-sm font-bold text-white transition-all ${
              path.startsWith("/painel/perfil") ? "glow-azure" : ""
            }`}
          >
            {inicial}
          </Link>
          <button
            onClick={sair}
            aria-label="Sair"
            className="flex h-12 w-12 items-center justify-center rounded-full text-ash transition-all hover:bg-red-500/15 hover:text-red-300"
          >
            <LogOut className="h-[1.2rem] w-[1.2rem]" strokeWidth={1.8} />
          </button>
        </div>
      </nav>
    </div>
  );
}
