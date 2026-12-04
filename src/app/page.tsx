import Link from "next/link";
import { useState } from "react";
import Butterfly from "@/components/Butterfly";
import { avisos, ocorrenciasIniciais, requerimentosIniciais, slug } from "@/lib/mock";

const filtros = ["Todos", "Institucional", "Curso", "Turma"];

const services = [
  { icon: "ℹ️", title: "Informações", text: "Dados institucionais reunidos em um só lugar." },
  { icon: "💡", title: "Orientações", text: "Procedimentos explicados passo a passo." },
  { icon: "📄", title: "Requerimentos", text: "Solicite e acompanhe pelo protocolo.", soon: true },
  { icon: "📋", title: "Ocorrências", text: "Registre e consulte quando precisar.", soon: true },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="eyebrow">Atendimento acadêmico digital</span>
            <h1>Resolva sem fila.<br />Fale com a <em>Ceuminha</em>.</h1>
            <p>Tire dúvidas, consulte requerimentos e registre ocorrências em um ambiente simples, sem depender do balcão.</p>
            <div className="actions">
              <Link href="/chat" className="btn">Conversar agora</Link>
              <Link href="/login" className="btn btn-ghost">Criar conta</Link>
            </div>
          </div>
          <div className="mock" aria-hidden>
            <div className="bubble user">Quero acompanhar meu requerimento.</div>
            <div className="bubble bot">Claro! Informe o protocolo e eu consulto para você. ✨</div>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Tudo em um ambiente centralizado</h2>
        <div className="grid">
          {services.map((s) => (
            <article key={s.title} className="card">
              <div className="card-icon">{s.icon}</div>
              <h3>{s.title} {s.soon && <small className="tag">em breve</small>}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
