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

// Base dos botões do dock.
// Desktop: tamanho fixo de 3rem.
// Mobile: os 6 botões dividem a largura da pílula (`flex-1` + `aspect-square`),
// com teto de 3rem. Assim eles continuam redondos e nunca estouram a tela —
// 6 × 3rem fixos não cabem num aparelho de 320px de largura.
const DOCK_BASE = "group relative flex items-center justify-center rounded-full touch-manipulation";
const DOCK_DESKTOP = "h-12 w-12 shrink-0";
const DOCK_MOBILE = "aspect-square min-w-0 flex-1 max-w-12";

// Rótulo em tooltip de vidro — só no desktop (num toque ele ficaria preso).
const TOOLTIP =
  "pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg glass px-2.5 py-1 text-xs font-medium text-soft opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block";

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
  function DockLink({ n, mobile = false }: { n: NavItem; mobile?: boolean }) {
    const active = n.href === "/painel" ? path === n.href : path.startsWith(n.href);
    return (
      <Link
        href={n.href}
        aria-label={n.label}
        aria-current={active ? "page" : undefined}
        className={`${DOCK_BASE} ${mobile ? DOCK_MOBILE : DOCK_DESKTOP} transition-all duration-300 ${
          active
            ? "bg-bold/90 text-white glow-azure"
            : "text-ash hover:bg-white/10 hover:text-soft active:bg-white/15"
        }`}
      >
        {n.butterfly ? (
          <span className="pointer-events-none flex items-center justify-center">
            <Butterfly size={26} />
          </span>
        ) : (
          n.icon && <n.icon className="h-[1.3rem] w-[1.3rem]" strokeWidth={1.8} />
        )}
        {!mobile && <span className={TOOLTIP}>{n.label}</span>}
      </Link>
    );
  }

  return (
    <div className="relative flex min-h-dvh">
      {/* ===================== DOCK DESKTOP (trilho de vidro) ===================== */}
      <aside className="sticky top-0 z-30 hidden h-dvh w-24 shrink-0 flex-col items-center py-6 md:flex">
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
          <span className={TOOLTIP}>Ceuminha</span>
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
            className={`${DOCK_BASE} ${DOCK_DESKTOP} bg-linear-to-br from-azure to-bold text-sm font-bold text-white transition-transform hover:scale-105 ${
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
            className={`${DOCK_BASE} ${DOCK_DESKTOP} text-ash transition-all hover:bg-red-500/15 hover:text-red-300`}
          >
            <LogOut className="h-[1.2rem] w-[1.2rem]" strokeWidth={1.8} />
            <span className={TOOLTIP}>Sair</span>
          </button>
        </div>
      </aside>

      {/* ===================== CONTEÚDO ===================== */}
      <main className="pb-dock relative min-w-0 flex-1 overflow-hidden p-5 md:p-10">
        <div className="pointer-events-none absolute -top-40 right-0 h-70 w-70 blob opacity-25 sm:h-95 sm:w-95" />
        <div className="relative mx-auto max-w-5xl">{children}</div>
      </main>

      {/* ===================== DOCK MOBILE (inferior flutuante) ===================== */}
      {/* `dock-safe` (globals.css) soma o respiro de 0.75rem à área segura do
          aparelho, para o dock não cair sob o indicador de home do iPhone. */}
      <nav
        aria-label="Navegação principal"
        className="dock-safe fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 md:hidden"
      >
        <div className="flex w-full max-w-80 items-center justify-between gap-1 rounded-full glass px-1.5 py-1.5">
          {/* Ceuminha (borboleta) — mesma função da isolada do desktop */}
          <Link
            href="/painel/ceuminha"
            aria-label="Ceuminha"
            aria-current={path.startsWith("/painel/ceuminha") ? "page" : undefined}
            className={`${DOCK_BASE} ${DOCK_MOBILE} transition-all duration-300 ${
              path.startsWith("/painel/ceuminha") ? "bg-bold/90 glow-azure" : "active:bg-white/15"
            }`}
          >
            <Butterfly size={26} />
          </Link>
          {nav.map((n) => (
            <DockLink key={n.href} n={n} mobile />
          ))}
          {/* Avatar = acesso ao perfil (igual ao desktop) */}
          <Link
            href="/painel/perfil"
            aria-label="Meu perfil"
            aria-current={path.startsWith("/painel/perfil") ? "page" : undefined}
            className={`${DOCK_BASE} ${DOCK_MOBILE} bg-linear-to-br from-azure to-bold text-sm font-bold text-white transition-all ${
              path.startsWith("/painel/perfil") ? "glow-azure" : ""
            }`}
          >
            {inicial}
          </Link>
          <button
            onClick={sair}
            aria-label="Sair"
            className={`${DOCK_BASE} ${DOCK_MOBILE} text-ash transition-all active:bg-red-500/20 active:text-red-300`}
          >
            <LogOut className="h-[1.2rem] w-[1.2rem]" strokeWidth={1.8} />
          </button>
        </div>
      </nav>
    </div>
  );
}
