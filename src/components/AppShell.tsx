"use client";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Butterfly from "./Butterfly";
import { clearToken, isLogged } from "@/lib/api";
import { isAdmin, resetMe, useMe } from "@/lib/useMe";
// @ts-ignore - Next.js provides CSS import handling at build time.
import "./painel.css";

const nav = [
  { href: "/painel", label: "Mural", icon: "🏠" },
  { href: "/painel/ceuminha", label: "Ceuminha", icon: "🦋" },
  { href: "/painel/requerimentos", label: "Requerimentos", icon: "📄" },
  { href: "/painel/ocorrencias", label: "Ocorrências", icon: "📋" },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const me = useMe();

  // /painel exige login (no modo mock fica liberado).
  useEffect(() => { if (!isLogged()) router.replace("/login"); }, [router]);

  function sair() {
    clearToken(); resetMe();
    router.push("/login");
  }

  return (
    <div className="app">
      <aside className="side">
        <Link href="/painel" className="brand"><Butterfly size={46} /><span>salva<b>Ceuma</b></span></Link>
        <nav>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={path === n.href ? "on" : ""}><span>{n.icon}</span>{n.label}</Link>
          ))}
        </nav>
        <div className="user">
          <div className="av">{(me?.name ?? "…").charAt(0).toUpperCase()}</div>
          <div><strong>{me?.name ?? "Carregando…"}</strong><small>{isAdmin(me) ? "Administrador" : me ? "Aluno" : " "}</small></div>
        </div>
        <Link href="/" className="exit">← Voltar ao site</Link>
        <button className="exit" onClick={sair}>Sair</button>
      </aside>
      <main className="app-main">{children}</main>
    </div>
  );
}
