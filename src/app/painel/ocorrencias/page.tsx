"use client";
import { useState } from "react";
import Modal from "@/components/Modal";
import { Ocorrencia, ocorrenciasIniciais, slug, tiposOcorrencia } from "@/lib/mock";

const filtros = ["Todas", "Em aberto", "Resolvidas"];

export default function Ocorrencias() {
  const [lista, setLista] = useState<Ocorrencia[]>(ocorrenciasIniciais);
  const [f, setF] = useState("Todas");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ tipo: tiposOcorrencia[0], local: "", desc: "" });

  const filtradas = lista.filter((o) => f === "Todas" || (f === "Em aberto" ? o.status === "Em aberto" : o.status === "Resolvida"));

  function criar(e: React.FormEvent) {
    e.preventDefault();
    setLista([{ id: Date.now(), tipo: form.tipo, local: form.local || "Não informado", data: new Date().toLocaleDateString("pt-BR"), status: "Em aberto" }, ...lista]);
    setOpen(false); setForm({ tipo: tiposOcorrencia[0], local: "", desc: "" });
  }

  return (
    <div className="page">
      <header className="page-head row">
        <div><h1>Ocorrências</h1><p>Registre e consulte problemas e solicitações.</p></div>
        <button className="btn" onClick={() => setOpen(true)}>+ Registrar ocorrência</button>
      </header>

      <div className="chips-row">
        {filtros.map((x) => <button key={x} className={`fchip ${f === x ? "on" : ""}`} onClick={() => setF(x)}>{x}</button>)}
      </div>

      <div className="list">
        {filtradas.map((o) => (
          <article key={o.id} className="item">
            <div><strong>{o.tipo}</strong><small>{o.data} · {o.local}</small></div>
            <span className={`badge ${slug(o.status)}`}>{o.status}</span>
          </article>
        ))}
        {filtradas.length === 0 && <p className="empty">Tudo certo por aqui ✨</p>}
      </div>

      {open && (
        <Modal title="Registrar ocorrência" onClose={() => setOpen(false)}>
          <form onSubmit={criar} className="form">
            <label>Tipo
              <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })}>
                {tiposOcorrencia.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label>Disciplina ou setor
              <input value={form.local} onChange={(e) => setForm({ ...form, local: e.target.value })} placeholder="Ex.: Projeto Integrador" />
            </label>
            <label>Descrição
              <textarea rows={4} required value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
            </label>
            <button className="btn">Registrar</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
