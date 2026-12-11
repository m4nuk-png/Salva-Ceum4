"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import Modal from "@/components/Modal";
import { Ocorrencia, ocorrenciasIniciais, tiposOcorrencia } from "@/lib/mock";
import { badgeClass } from "@/lib/ui";

const filtros = ["Todas", "Em aberto", "Resolvidas"];

export default function Ocorrencias() {
  const [lista, setLista] = useState<Ocorrencia[]>(ocorrenciasIniciais);
  const [f, setF] = useState("Todas");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ tipo: tiposOcorrencia[0], local: "", desc: "" });

  const filtradas = lista.filter(
    (o) =>
      f === "Todas" ||
      (f === "Em aberto" ? o.status === "Em aberto" : o.status === "Resolvida")
  );

  function criar(e: React.FormEvent) {
    e.preventDefault();
    setLista([
      {
        id: Date.now(),
        tipo: form.tipo,
        local: form.local || "Não informado",
        data: new Date().toLocaleDateString("pt-BR"),
        status: "Em aberto",
      },
      ...lista,
    ]);
    setOpen(false);
    setForm({ tipo: tiposOcorrencia[0], local: "", desc: "" });
  }

  // `text-base` (16px) é obrigatório: abaixo disso o Safari do iPhone dá zoom
  // automático ao focar o campo e desalinha o layout.
  const fieldClass =
    "w-full rounded-xl border border-white/12 bg-white/5 px-3.5 py-3 text-base text-soft placeholder:text-ash/70 outline-none transition-colors focus:border-azure/70";

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-7">
        <div>
          <span className="eyebrow text-azure">Registros</span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Ocorrências</h1>
          <p className="mt-1.5 text-ash">Registre e consulte problemas e solicitações.</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-soft px-5 py-3 font-semibold text-jet transition-transform hover:-translate-y-0.5 sm:w-auto sm:py-2.5"
        >
          <Plus className="h-4 w-4" /> Registrar ocorrência
        </button>
      </header>

      <div className="mb-5 flex flex-wrap gap-2">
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

      <div className="flex flex-col gap-2.5">
        {filtradas.map((o) => (
          <article
            key={o.id}
            className="flex flex-col items-start gap-2 rounded-2xl border border-white/10 bg-carbon px-4 py-3.5 transition-colors hover:border-white/25 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-4"
          >
            <div className="w-full min-w-0">
              <strong className="block text-sm sm:truncate sm:text-base">{o.tipo}</strong>
              <small className="text-ash">
                {o.data} · {o.local}
              </small>
            </div>
            <span className={badgeClass(o.status)}>{o.status}</span>
          </article>
        ))}
        {filtradas.length === 0 && (
          <p className="py-12 text-center text-ash">Tudo certo por aqui.</p>
        )}
      </div>

      {open && (
        <Modal title="Registrar ocorrência" onClose={() => setOpen(false)}>
          <form onSubmit={criar} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm text-ash">
              Tipo
              <select
                value={form.tipo}
                onChange={(e) => setForm({ ...form, tipo: e.target.value })}
                className={fieldClass}
              >
                {tiposOcorrencia.map((t) => (
                  <option key={t} className="bg-carbon">
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm text-ash">
              Disciplina ou setor
              <input
                value={form.local}
                onChange={(e) => setForm({ ...form, local: e.target.value })}
                placeholder="Ex.: Projeto Integrador"
                className={fieldClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm text-ash">
              Descrição
              <textarea
                rows={4}
                required
                value={form.desc}
                onChange={(e) => setForm({ ...form, desc: e.target.value })}
                className={fieldClass}
              />
            </label>
            <button className="mt-1 rounded-full bg-soft px-6 py-3.5 font-semibold text-jet transition-transform hover:-translate-y-0.5">
              Registrar
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
