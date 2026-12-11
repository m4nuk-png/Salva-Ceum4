"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Butterfly from "@/components/Butterfly";
import { avisos, ocorrenciasIniciais, requerimentosIniciais } from "@/lib/mock";
import { badgeClass } from "@/lib/ui";

const filtros = ["Todos", "Institucional", "Curso", "Turma"];

export default function Mural() {
  const [f, setF] = useState("Todos");
  const lista = avisos.filter((a) => f === "Todos" || a.cat === f);
  const emAnalise = requerimentosIniciais.filter((r) => r.status === "Em análise").length;
  const abertas = ocorrenciasIniciais.filter((o) => o.status === "Em aberto").length;

  const stats = [
    { to: "/painel/requerimentos", n: emAnalise, label: "requerimento(s) em análise" },
    { to: "/painel/ocorrencias", n: abertas, label: "ocorrência(s) em aberto" },
    { to: "/painel/ceuminha", n: "24h", label: "Ceuminha disponível" },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6 sm:mb-7">
        <span className="eyebrow text-azure">Painel do aluno</span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Olá, Aluno!</h1>
        <p className="mt-1.5 text-ash">Veja os avisos e acompanhe suas solicitações.</p>
      </header>

      {/* CTA Ceuminha */}
      <Link
        href="/painel/ceuminha"
        className="group relative flex items-center gap-4 overflow-hidden rounded-[26px] border border-white/10 bg-carbon p-5 transition-colors hover:border-azure/50 sm:gap-5 sm:p-6"
      >
        <div className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[120%] -translate-x-1/2 rounded-[50%] bg-bold opacity-40 blur-[60px] transition-opacity group-hover:opacity-70" />
        <div className="relative shrink-0">
          <Butterfly size={92} className="h-auto w-16 sm:w-23" />
        </div>
        <div className="relative min-w-0 flex-1">
          <strong className="block text-base sm:text-lg">Precisa de ajuda?</strong>
          <span className="text-sm text-ash">
            Pergunte à Ceuminha: ela responde dúvidas e consulta seus requerimentos.
          </span>
        </div>
        <span className="relative hidden items-center gap-2 whitespace-nowrap font-semibold sm:inline-flex">
          Conversar
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>

      {/* Estatísticas */}
      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:mt-5 sm:gap-4">
        {stats.map((s) => (
          <Link
            key={s.to}
            href={s.to}
            className="rounded-2xl border border-white/10 bg-carbon p-3.5 transition-colors hover:border-azure/50 sm:p-5"
          >
            <span className="block text-2xl font-extrabold text-azure sm:text-3xl">{s.n}</span>
            <span className="text-xs text-ash sm:text-sm">{s.label}</span>
          </Link>
        ))}
      </div>

      {/* Mural */}
      <div className="mb-4 mt-8 flex flex-wrap items-center justify-between gap-3 sm:mt-10 sm:gap-4">
        <h2 className="text-lg font-bold">Mural de avisos</h2>
        <div className="flex flex-wrap gap-2">
          {filtros.map((x) => (
            <button
              key={x}
              onClick={() => setF(x)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                f === x
                  ? "border-transparent bg-bold text-white"
                  : "border-white/15 text-ash hover:border-white/35 hover:text-soft"
              }`}
            >
              {x}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {lista.map((a) => (
          <article
            key={a.id}
            className="flex flex-col items-start gap-2 rounded-2xl border border-white/10 bg-carbon px-4 py-3.5 transition-colors hover:border-white/25 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-4"
          >
            <div className="w-full min-w-0">
              <strong className="block text-sm sm:truncate sm:text-base">{a.titulo}</strong>
              <small className="text-ash">
                {a.origem} · {a.data}
              </small>
            </div>
            <span className={badgeClass(a.tag)}>{a.tag}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
