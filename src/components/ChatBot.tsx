"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SendHorizontal, Compass, GraduationCap } from "lucide-react";
import Butterfly, { type Mood } from "./Butterfly";
import { api, getToken } from "../lib/api";

type Msg = { role: "user" | "bot"; text: string };

const sugestoesAluno = [
  "Acompanhar requerimento",
  "Como trancar o curso?",
  "Informações sobre cursos",
  "Dúvidas sobre serviços",
];

const sugestoesVisitante = [
  "Quais cursos a Ceuma oferece?",
  "Como faço minha matrícula?",
  "Onde fica o campus?",
  "Como funciona o atendimento?",
];

export default function ChatBot() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [mood, setMood] = useState<Mood>("idle");
  const [logged, setLogged] = useState<boolean | null>(null);
  const [conversationId, setConversationId] = useState<string | undefined>();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => setLogged(!!getToken()), []);

  // Rolamos o PRÓPRIO contêiner de mensagens, não `scrollIntoView`: no celular
  // o scrollIntoView arrasta todos os ancestrais roláveis e a página inteira
  // dá um pulo, escondendo o cabeçalho do chat.
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [msgs, typing]);

  const visitante = logged === false;
  const sugestoes = visitante ? sugestoesVisitante : sugestoesAluno;

  async function send(text: string) {
    const content = text.trim();
    if (!content || typing) return;
    setMsgs((m) => [...m, { role: "user", text: content }]);
    setInput("");
    setTyping(true);
    setMood("thinking");
    try {
      // O backend responde { data: { assistantMessage, conversationId } }.
      // Mantemos compatibilidade com o mock antigo ({ reply, conversationId }).
      const res = await api<{
        reply?: string;
        conversationId?: string;
        data?: { assistantMessage?: string; conversationId?: string };
      }>("/chat/message", {
        method: "POST",
        body: JSON.stringify({ message: content, conversationId }),
      });
      const reply = res.data?.assistantMessage ?? res.reply ?? "Não consegui responder agora.";
      const newId = res.data?.conversationId ?? res.conversationId ?? conversationId;
      setConversationId(newId);
      setMsgs((m) => [...m, { role: "bot", text: reply }]);
      setMood("happy");
      setTimeout(() => setMood("idle"), 1800);
    } catch (e) {
      setMsgs((m) => [
        ...m,
        { role: "bot", text: e instanceof Error ? e.message : "Não consegui responder agora." },
      ]);
      setMood("sad");
      setTimeout(() => setMood("idle"), 2600);
    } finally {
      setTyping(false);
    }
  }

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[26px] border border-white/10 bg-carbon">
      {/* glow de fundo */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[80%] -translate-x-1/2 blob opacity-30" />

      {/* Cabeçalho */}
      <div className="relative z-10 flex items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
        <Butterfly mood={mood} size={44} className="shrink-0" />
        <div className="min-w-0 flex-1">
          <strong className="block text-sm">Ceuminha</strong>
          <span className="flex items-center gap-1.5 text-xs text-ash">
            <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
            <span className="truncate">assistente virtual da Universidade Ceuma</span>
          </span>
        </div>
        {logged !== null && (
          <span
            className={`eyebrow hidden items-center gap-1.5 rounded-full border px-3 py-1.5 sm:inline-flex ${
              visitante
                ? "border-azure/40 text-azure"
                : "border-white/15 text-ash"
            }`}
          >
            {visitante ? (
              <>
                <Compass className="h-3 w-3" /> Visitante
              </>
            ) : (
              <>
                <GraduationCap className="h-3 w-3" /> Aluno
              </>
            )}
          </span>
        )}
      </div>

      {/* Mensagens */}
      <div
        ref={listRef}
        className="scrollbar-slim relative z-10 flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4 sm:p-5"
      >
        {visitante && (
          <div className="rounded-2xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-ash">
            Você está no <strong className="text-azure">modo visitante</strong> — a
            Ceuminha responde dúvidas gerais e informações institucionais.{" "}
            <Link href="/login" className="font-semibold text-soft underline-offset-2 hover:underline">
              Entre como aluno
            </Link>{" "}
            para consultar requerimentos e ocorrências.
          </div>
        )}

        {msgs.length === 0 && (
          <div className="m-auto max-w-sm text-center">
            <div className="relative mx-auto mb-4 w-fit">
              <div className="pointer-events-none absolute inset-0 -m-10 blob opacity-50" />
              <div className="relative">
                <Butterfly mood={mood} size={120} className="h-auto w-24 sm:w-30" />
              </div>
            </div>
            <h2 className="text-xl font-bold">Oi! Sou a Ceuminha</h2>
            <p className="mt-1.5 text-sm text-ash">Como posso ajudar você hoje?</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {sugestoes.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-soft/90 transition-colors hover:border-azure/60 hover:bg-bold/20 active:bg-bold/30"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {msgs.map((m, i) =>
          m.role === "user" ? (
            <div
              key={i}
              className="animate-pop ml-auto w-fit max-w-[85%] break-words whitespace-pre-wrap rounded-2xl rounded-br-md bg-bold px-4 py-2.5 text-white sm:max-w-[80%]"
            >
              {m.text}
            </div>
          ) : (
            <div
              key={i}
              className="animate-pop w-fit max-w-[85%] break-words whitespace-pre-wrap rounded-2xl rounded-bl-md border border-white/10 bg-white/6 px-4 py-2.5 text-soft/90 sm:max-w-[80%]"
            >
              {m.text}
            </div>
          )
        )}

        {typing && (
          <div className="flex w-fit gap-1.5 rounded-2xl rounded-bl-md border border-white/10 bg-white/6 px-4 py-3.5">
            <i className="typing-dot h-1.5 w-1.5 rounded-full bg-azure" />
            <i className="typing-dot h-1.5 w-1.5 rounded-full bg-azure [animation-delay:0.15s]" />
            <i className="typing-dot h-1.5 w-1.5 rounded-full bg-azure [animation-delay:0.3s]" />
          </div>
        )}
      </div>

      {/* Campo de envio */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="relative z-10 flex items-center gap-2 border-t border-white/10 p-3 sm:gap-2.5 sm:p-3.5"
      >
        {/* `text-base` (16px) é obrigatório: abaixo disso o Safari do iPhone dá
            zoom automático ao focar o campo e desalinha todo o layout.
            `enterKeyHint` troca o "Enter" do teclado virtual por "Enviar". */}
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Faça uma pergunta…"
          aria-label="Mensagem"
          enterKeyHint="send"
          autoComplete="off"
          autoCapitalize="sentences"
          className="min-w-0 flex-1 rounded-full border border-white/12 bg-white/5 px-4 py-3 text-base text-soft placeholder:text-ash/70 outline-none transition-colors focus:border-azure/70 sm:px-5"
        />
        <button
          type="submit"
          disabled={!input.trim() || typing}
          aria-label="Enviar"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bold text-white transition-opacity disabled:opacity-40"
        >
          <SendHorizontal className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
