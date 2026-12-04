"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { api, getToken } from "../lib/api";


type Msg = { role: "user" | "bot"; text: string };

const suggestions = ["Dúvidas sobre serviços", "Informações sobre cursos", "Acompanhar requerimento", "Como trancar o curso?"];

export default function ChatBot() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [logged, setLogged] = useState(true);
  const [conversationId, setConversationId] = useState<string | undefined>();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => setLogged(!!getToken()), []);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [msgs, typing]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || typing) return;
    setMsgs((m) => [...m, { role: "user", text: content }]);
    setInput(""); setTyping(true);
    try {
      // Ajuste os nomes dos campos conforme o retorno real do seu backend.
      const data = await api<{ reply: string; conversationId?: string }>("/chat/message", {
        method: "POST",
        body: JSON.stringify({ message: content, conversationId }),
      });
      setConversationId(data.conversationId ?? conversationId);
      setMsgs((m) => [...m, { role: "bot", text: data.reply }]);
    } catch (e) {
      setMsgs((m) => [...m, { role: "bot", text: e instanceof Error ? e.message : "Não consegui responder agora." }]);
    } finally { setTyping(false); }
  }

  return (
    <div className="chat">
      <div className="chat-head">
        <div className="avatar">🦋</div>
        <div>
          <strong>Ceuminha</strong>
          <span className="online">assistente virtual do CEUMA</span>
        </div>
      </div>

      <div className="chat-body">
        {!logged && <div className="notice">Entre na sua conta para conversar. <Link href="/login">Fazer login</Link></div>}
        {msgs.length === 0 && (
          <div className="welcome">
            <div className="avatar big">🦋</div>
            <h2>Oi! Sou a Ceuminha 👋</h2>
            <p>Como posso ajudar hoje?</p>
            <div className="chips">
              {suggestions.map((s) => <button key={s} className="chip" onClick={() => send(s)}>{s}</button>)}
            </div>
          </div>
        )}
        {msgs.map((m, i) => <div key={i} className={`bubble ${m.role}`}>{m.text}</div>)}
        {typing && <div className="bubble bot typing"><i /><i /><i /></div>}
        <div ref={endRef} />
      </div>

      <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Faça uma pergunta…" aria-label="Mensagem" />
        <button className="send" disabled={!input.trim() || typing} aria-label="Enviar">➤</button>
      </form>
    </div>
  );
}
