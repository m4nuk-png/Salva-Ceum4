"use client";
import { useState } from "react";
import Modal from "@/components/Modal";
import { Requerimento, requerimentosIniciais, slug, tiposRequerimento } from "@/lib/mock";

export default function Requerimentos() {
  const [lista, setLista] = useState<Requerimento[]>(requerimentosIniciais);
  const [tipo, setTipo] = useState<string | null>(null);
  const [obs, setObs] = useState("");

  function criar(e: React.FormEvent) {
    e.preventDefault();
    const protocolo = `REQ-2026-${String(lista.length + 1).padStart(4, "0")}`;
    setLista([{ protocolo, tipo: tipo!, status: "Aberto", abertoEm: new Date().toLocaleDateString("pt-BR"), progresso: 10 }, ...lista]);
    setTipo(null); setObs("");
  }

  return (
    <div className="page">
      <header className="page-head row">
        <div><h1>Requerimentos</h1><p>Solicite e acompanhe pelo número de protocolo.</p></div>
        <button className="btn" onClick={() => setTipo(tiposRequerimento[0].nome)}>+ Novo requerimento</button>
      </header>

      <h2>Tipos mais usados</h2>
      <div className="tipos">
        {tiposRequerimento.map((t) => (
          <button key={t.nome} className="tipo" onClick={() => setTipo(t.nome)}>
            <strong>{t.nome}</strong><small>{t.desc}</small>
          </button>
        ))}
      </div>

      <h2>Meus requerimentos</h2>
      <div className="list">
        {lista.map((r) => (
          <article key={r.protocolo} className="item col">
            <div className="between">
              <div><strong>Protocolo {r.protocolo} · {r.tipo}</strong><small>Aberto em {r.abertoEm}</small></div>
              <span className={`badge ${slug(r.status)}`}>{r.status}</span>
            </div>
            <div className="bar"><i style={{ width: `${r.progresso}%` }} /></div>
          </article>
        ))}
      </div>

      {tipo && (
        <Modal title="Novo requerimento" onClose={() => setTipo(null)}>
          <form onSubmit={criar} className="form">
            <label>Tipo
              <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                {tiposRequerimento.map((t) => <option key={t.nome}>{t.nome}</option>)}
              </select>
            </label>
            <label>Observações
              <textarea rows={4} value={obs} onChange={(e) => setObs(e.target.value)} placeholder="Conte o que você precisa (opcional)" />
            </label>
            <button className="btn">Enviar requerimento</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
