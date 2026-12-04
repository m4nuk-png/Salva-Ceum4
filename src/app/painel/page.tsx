"use client";
import Link from "next/link";
import { useState } from "react";
import Butterfly from "@/components/Butterfly";
import { avisos, ocorrenciasIniciais, requerimentosIniciais, slug } from "@/lib/mock";

const filtros = ["Todos", "Institucional", "Curso", "Turma"];

export default function Mural() {
  const [f, setF] = useState("Todos");
  const lista = avisos.filter((a) => f === "Todos" || a.cat === f);
  const emAnalise = requerimentosIniciais.filter((r) => r.status === "Em análise").length;
  const abertas = ocorrenciasIniciais.filter((o) => o.status === "Em aberto").length;

  return (
    <div className="page">
      <header className="page-head">
        <h1>Olá, Aluno! 👋</h1>
        <p>Veja os avisos e acompanhe suas solicitações.</p>
      </header>

      <Link href="/painel/ceuminha" className="cta">
        <Butterfly size={84} />
        <div><strong>Precisa de ajuda?</strong><span>Pergunte à Ceuminha: ela responde dúvidas e consulta seus requerimentos.</span></div>
        <b>Conversar →</b>
      </Link>

      <div className="stats">
        <Link href="/painel/requerimentos" className="stat"><em>{emAnalise}</em><span>requerimento(s) em análise</span></Link>
        <Link href="/painel/ocorrencias" className="stat"><em>{abertas}</em><span>ocorrência(s) em aberto</span></Link>
        <Link href="/painel/ceuminha" className="stat"><em>24h</em><span>Ceuminha disponível</span></Link>
      </div>

      <h2>Mural</h2>
      <div className="chips-row">
        {filtros.map((x) => <button key={x} className={`fchip ${f === x ? "on" : ""}`} onClick={() => setF(x)}>{x}</button>)}
      </div>
      <div className="list">
        {lista.map((a) => (
          <article key={a.id} className="item">
            <div><strong>{a.titulo}</strong><small>{a.origem} · {a.data}</small></div>
            <span className={`badge ${slug(a.tag)}`}>{a.tag}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
