"use client";
import { useState } from "react";
import { FileText, ClipboardList, CalendarDays, Check, Copy } from "lucide-react";
import Butterfly from "@/components/Butterfly";
import { isAdmin, useMe } from "@/lib/useMe";
import { ocorrenciasIniciais, requerimentosIniciais } from "@/lib/mock";

export default function Perfil() {
  const me = useMe();
  const admin = isAdmin(me);
  const nome = me?.name ?? "Aluno";
  const email = me?.email ?? "—";
  const inicial = nome.charAt(0).toUpperCase();
  const perfilLabel = admin ? "Administrador" : "Aluno";

  const [copiado, setCopiado] = useState(false);
  async function copiarEmail() {
    if (email === "—") return;
    try {
      await navigator.clipboard.writeText(email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {
      /* clipboard indisponível — ignora silenciosamente */
    }
  }

  const stats = [
    { icon: FileText, n: requerimentosIniciais.length, label: "Requerimentos" },
    { icon: ClipboardList, n: ocorrenciasIniciais.length, label: "Ocorrências" },
    { icon: CalendarDays, n: "2026.1", label: "Semestre" },
  ];

  return (
    <div className="mx-auto max-w-xl">
      <header className="mb-6 sm:mb-7">
        <span className="eyebrow text-azure">Aba do aluno</span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Meu perfil</h1>
        <p className="mt-1.5 text-ash">Seus dados e um resumo da sua atividade na plataforma.</p>
      </header>

      {/* Cartão único — fundo em degradê contínuo (sem emenda dura) */}
      <section className="relative overflow-hidden rounded-[28px] border border-white/10 p-5 sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-bold/30 via-carbon to-carbon" />
        <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 blob opacity-25" />

        <div className="relative">
          {/* Avatar + borboleta (marca) */}
          <div className="flex items-start justify-between">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-azure to-bold text-xl font-bold text-white shadow-[0_0_24px_rgba(27,59,224,0.55)] ring-2 ring-white/15 sm:h-20 sm:w-20 sm:text-2xl">
              {inicial}
            </div>
            <Butterfly size={44} className="h-auto w-9 sm:w-11" />
          </div>

          {/* Identidade */}
          <h2 className="mt-5 text-xl font-bold tracking-tight break-words sm:text-2xl">{nome}</h2>
          <p className="mt-1 text-sm text-ash">{perfilLabel} · Universidade Ceuma</p>

          {/* Status da matrícula */}
          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Matrícula ativa
          </span>

          {/* Estatísticas */}
          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5 sm:mt-7 sm:gap-3 sm:pt-6">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label}>
                  <span className="flex items-center gap-1.5 text-lg font-extrabold text-soft sm:text-xl">
                    <Icon className="h-4 w-4 text-azure" strokeWidth={2} />
                    {s.n}
                  </span>
                  <span className="mt-1 block text-[0.7rem] leading-tight text-ash sm:text-xs">{s.label}</span>
                </div>
              );
            })}
          </div>

          {/* E-mail institucional — clique para copiar */}
          <button
            onClick={copiarEmail}
            className="group mt-6 flex w-full items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-3.5 text-left transition-colors hover:border-azure/50 active:border-azure/70 sm:mt-7 sm:px-5"
          >
            <span className="min-w-0 flex-1 truncate text-sm text-soft">{email}</span>
            {copiado ? (
              <span className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <Check className="h-4 w-4" /> Copiado
              </span>
            ) : (
              <span className="flex shrink-0 items-center gap-1.5 text-xs text-ash transition-colors group-hover:text-azure">
                <Copy className="h-4 w-4" /> Copiar
              </span>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
