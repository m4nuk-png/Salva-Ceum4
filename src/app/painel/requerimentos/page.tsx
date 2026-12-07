"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import Modal from "@/components/Modal";
import { Requerimento, requerimentosIniciais, tiposRequerimento } from "@/lib/mock";
import { badgeClass } from "@/lib/ui";

export default function Requerimentos() {
  const [lista, setLista] = useState<Requerimento[]>(requerimentosIniciais);
  const [tipo, setTipo] = useState<string | null>(null);
  const [obs, setObs] = useState("");

  function criar(e: React.FormEvent) {
    e.preventDefault();
    const protocolo = `REQ-2026-${String(lista.length + 1).padStart(4, "0")}`;
    setLista([
      {
        protocolo,
        tipo: tipo!,
        status: "Aberto",
        abertoEm: new Date().toLocaleDateString("pt-BR"),
        progresso: 10,
      },
      ...lista,
    ]);
    setTipo(null);
    setObs("");
  }

  const fieldClass =
    "rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-soft placeholder:text-ash/70 outline-none transition-colors focus:border-azure/70";

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow text-azure">Solicitações</span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">Requerimentos</h1>
          <p className="mt-1.5 text-ash">Solicite e acompanhe pelo número de protocolo.</p>
        </div>
        <button
          onClick={() => setTipo(tiposRequerimento[0].nome)}
          className="inline-flex items-center gap-2 rounded-full bg-soft px-5 py-2.5 font-semibold text-jet transition-transform hover:-translate-y-0.5"
        >
          <Plus className="h-4 w-4" /> Novo requerimento
        </button>
      </header>

      <h2 className="mb-3 text-lg font-bold">Tipos mais usados</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tiposRequerimento.map((t) => (
          <button
            key={t.nome}
            onClick={() => setTipo(t.nome)}
            className="rounded-2xl border border-white/10 bg-carbon p-4 text-left transition-colors hover:border-azure/50"
          >
            <strong className="block text-sm">{t.nome}</strong>
            <small className="text-ash">{t.desc}</small>
          </button>
        ))}
      </div>

      <h2 className="mb-3 mt-10 text-lg font-bold">Meus requerimentos</h2>
      <div className="flex flex-col gap-2.5">
        {lista.map((r) => (
          <article
            key={r.protocolo}
            className="rounded-2xl border border-white/10 bg-carbon p-5 transition-colors hover:border-white/25"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <strong className="block">
                  Protocolo {r.protocolo} · {r.tipo}
                </strong>
                <small className="text-ash">Aberto em {r.abertoEm}</small>
              </div>
              <span className={badgeClass(r.status)}>{r.status}</span>
            </div>
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
              <i
                className="block h-full rounded-full bg-linear-to-r from-azure to-bold transition-[width] duration-700"
                style={{ width: `${r.progresso}%` }}
              />
            </div>
          </article>
        ))}
      </div>

      {tipo && (
        <Modal title="Novo requerimento" onClose={() => setTipo(null)}>
          <form onSubmit={criar} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm text-ash">
              Tipo
              <select
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                className={fieldClass}
              >
                {tiposRequerimento.map((t) => (
                  <option key={t.nome} className="bg-carbon">
                    {t.nome}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm text-ash">
              Observações
              <textarea
                rows={4}
                value={obs}
                onChange={(e) => setObs(e.target.value)}
                placeholder="Conte o que você precisa (opcional)"
                className={fieldClass}
              />
            </label>
            <button className="mt-1 rounded-full bg-soft px-6 py-3 font-semibold text-jet transition-transform hover:-translate-y-0.5">
              Enviar requerimento
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
