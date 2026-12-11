import Link from "next/link";
import Butterfly from "@/components/Butterfly";
import {
  ArrowRight,
  GraduationCap,
  Compass,
  FileText,
  ClipboardList,
  Info,
  Lightbulb,
  Check,
  MessageCircleQuestion,
  Route,
  ListChecks,
} from "lucide-react";

const passos = [
  {
    icon: MessageCircleQuestion,
    title: "Pergunte à Ceuminha",
    text: "Converse em linguagem natural sobre dúvidas, serviços e procedimentos da Ceuma.",
  },
  {
    icon: Route,
    title: "Escolha seu acesso",
    text: "Entre como aluno para usar a plataforma inteira, ou como visitante, sem cadastro.",
  },
  {
    icon: ListChecks,
    title: "Acompanhe tudo em um lugar",
    text: "Requerimentos, ocorrências e conversas ficam organizados por protocolo.",
  },
];

const acessos = [
  {
    key: "aluno",
    icon: GraduationCap,
    eyebrow: "Acesso completo",
    title: "Sou aluno",
    text: "Entre com seu e-mail institucional e use a plataforma inteira, com seus dados acadêmicos.",
    bullets: [
      "Abrir e acompanhar requerimentos",
      "Registrar e consultar ocorrências",
      "Ceuminha com acesso aos seus protocolos",
    ],
    cta: "Entrar como aluno",
    href: "/login",
    glow: "bg-bold",
    ring: "hover:border-bold/60",
  },
  {
    key: "visitante",
    icon: Compass,
    eyebrow: "Sem cadastro",
    title: "Sou visitante",
    text: "Converse com a Ceuminha e conheça os serviços da Universidade Ceuma sem precisar de conta.",
    bullets: [
      "Tirar dúvidas com a Ceuminha",
      "Consultar informações institucionais",
      "Ver como funcionam os processos",
    ],
    cta: "Entrar como visitante",
    href: "/chat",
    glow: "bg-azure",
    ring: "hover:border-azure/60",
  },
];

const services = [
  { icon: Info, title: "Informações", text: "Dados e procedimentos institucionais em um só lugar." },
  { icon: Lightbulb, title: "Orientações", text: "Processos acadêmicos explicados passo a passo." },
  { icon: FileText, title: "Requerimentos", text: "Solicite documentos e acompanhe por protocolo." },
  { icon: ClipboardList, title: "Ocorrências", text: "Registre e consulte problemas quando precisar." },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden border-b border-white/10">
        {/* blobs de fundo */}
        <div className="pointer-events-none absolute -top-40 right-[-10%] h-75 w-75 blob opacity-70 sm:h-130 sm:w-130" />
        <div className="pointer-events-none absolute -bottom-55 left-[-12%] h-60 w-60 blob opacity-40 sm:h-105 sm:w-105" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-6 sm:py-20 md:grid-cols-[1.1fr_0.9fr] md:gap-14 md:py-32">
          <div>
            <span className="eyebrow text-azure">
              Atendimento acadêmico digital · Universidade Ceuma
            </span>
            <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl sm:leading-[1.05] lg:text-6xl">
              Resolva sem fila.
              <br />
              Fale com a <em className="not-italic text-azure">Ceuminha</em>.
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-ash">
              Tire dúvidas, consulte requerimentos e registre ocorrências em um
              ambiente simples e seguro — a qualquer hora, de onde estiver.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 md:mt-9">
              <Link
                href="#acessos"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-soft px-7 py-3.5 font-semibold text-jet transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                Escolher acesso
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Ceuminha em destaque */}
          <div className="relative flex items-center justify-center">
            <div className="pointer-events-none absolute h-52 w-52 blob opacity-80 sm:h-72 sm:w-72" />
            <div className="relative">
              <Butterfly size={260} className="h-auto w-44 sm:w-56 md:w-65" />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== COMO FUNCIONA ===================== */}
      <section className="relative mx-auto w-full max-w-6xl border-b border-white/10 px-5 py-14 sm:px-6 sm:py-20">
        <span className="eyebrow text-azure">Como funciona</span>
        <h2 className="mt-4 max-w-xl text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
          Um único lugar para resolver tudo
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ash">
          O salvaCeuma é a Central de Atendimento Digital da Universidade Ceuma.
          O objetivo é reduzir filas e deslocamentos até o balcão, reunindo
          dúvidas, requerimentos e ocorrências em um só ambiente — com a
          Ceuminha guiando você em cada etapa.
        </p>

        <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
          {passos.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="relative rounded-2xl border border-white/10 bg-carbon p-5 sm:p-6"
              >
                <span className="eyebrow text-ash">0{i + 1}</span>
                <div className="mt-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5">
                  <Icon className="h-5 w-5 text-azure" />
                </div>
                <h3 className="mt-4 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{p.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================== ACESSOS ===================== */}
      <section id="acessos" className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-14 sm:px-6 sm:py-24">
        <span className="eyebrow text-azure">Como você quer entrar</span>
        <h2 className="mt-4 max-w-xl text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
          Dois modos de acesso
        </h2>
        <p className="mt-3 max-w-lg text-ash">
          A plataforma atende alunos matriculados e também quem ainda está
          conhecendo a Universidade Ceuma.
        </p>

        <div className="mt-9 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-6">
          {acessos.map((a) => {
            const Icon = a.icon;
            return (
              <Link
                key={a.key}
                href={a.href}
                className={`group relative flex flex-col overflow-hidden rounded-[28px] border border-white/10 bg-carbon p-6 transition-colors sm:min-h-85 sm:p-8 ${a.ring}`}
              >
                {/* glow inferior, como nas referências */}
                <div
                  className={`pointer-events-none absolute -bottom-28 left-1/2 h-64 w-[130%] -translate-x-1/2 rounded-[50%] ${a.glow} opacity-45 blur-[70px] transition-opacity duration-500 group-hover:opacity-80`}
                />

                <div className="relative z-10 flex flex-1 flex-col">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5">
                    <Icon className="h-5 w-5 text-azure" />
                  </div>

                  <span className="eyebrow mt-6 text-ash">{a.eyebrow}</span>
                  <h3 className="mt-2 text-2xl font-bold">{a.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ash">{a.text}</p>

                  <ul className="mt-6 flex flex-col gap-2.5">
                    {a.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-soft/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-azure" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <span className="mt-auto inline-flex items-center gap-2 pt-7 font-semibold sm:pt-8">
                    {a.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ===================== SERVIÇOS ===================== */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-6 sm:pb-24">
        <span className="eyebrow text-azure">O que você encontra</span>
        <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
          Tudo em um ambiente centralizado
        </h2>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                className="rounded-2xl border border-white/10 bg-carbon p-5 transition-colors hover:border-white/25 sm:p-6"
              >
                <Icon className="h-5 w-5 text-azure" />
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{s.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
