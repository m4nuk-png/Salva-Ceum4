"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, ArrowRight } from "lucide-react";
import Butterfly from "@/components/Butterfly";
import { api, setToken } from "../../lib/api";

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "register")
        await api("/auth/register", {
          method: "POST",
          // O backend valida os campos em português: nome / email / senha.
          body: JSON.stringify({ nome: form.nome, email: form.email, senha: form.senha }),
        });
      const data = await api<{ token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: form.email, senha: form.senha }),
      });
      setToken(data.token);
      router.push("/painel");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado.");
    } finally {
      setLoading(false);
    }
  }

  const set =
    (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm({ ...form, [k]: e.target.value });

  // `text-base` (16px) é obrigatório nos campos: abaixo disso o Safari do
  // iPhone dá zoom automático ao focar e desalinha o layout todo.
  const inputClass =
    "w-full rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-base text-soft placeholder:text-ash/70 outline-none transition-colors focus:border-azure/70";

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-10 sm:py-16">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 blob opacity-50 sm:h-115 sm:w-115" />

      <div className="relative w-full max-w-md">
        <div className="mb-6 flex flex-col items-center text-center">
          <Butterfly size={92} className="h-auto w-18 sm:w-23" />
          <span className="eyebrow mt-4 inline-flex items-center gap-2 text-azure">
            <GraduationCap className="h-3.5 w-3.5" /> Acesso do aluno
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            {mode === "login" ? "Bem-vindo de volta" : "Crie sua conta"}
          </h1>
          <p className="mt-2 text-sm text-ash">
            Use seu e-mail institucional da Universidade Ceuma.
          </p>
        </div>

        <form
          onSubmit={submit}
          className="flex flex-col gap-3.5 rounded-[26px] border border-white/10 bg-carbon p-5 sm:p-7"
        >
          {mode === "register" && (
            <input
              placeholder="Nome completo"
              value={form.nome}
              onChange={set("nome")}
              required
              autoComplete="name"
              autoCapitalize="words"
              className={inputClass}
            />
          )}
          <input
            type="email"
            placeholder="E-mail"
            value={form.email}
            onChange={set("email")}
            required
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className={inputClass}
          />
          <input
            type="password"
            placeholder="Senha"
            value={form.senha}
            onChange={set("senha")}
            required
            minLength={6}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            className={inputClass}
          />

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            disabled={loading}
            className="mt-1 rounded-full bg-soft px-6 py-3.5 font-semibold text-jet transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {loading ? "Aguarde…" : mode === "login" ? "Entrar" : "Cadastrar"}
          </button>

          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            className="py-2 text-sm text-ash transition-colors hover:text-soft"
          >
            {mode === "login" ? "Ainda não tem conta? Cadastre-se" : "Já tem conta? Entrar"}
          </button>
        </form>

        {/* Caminho alternativo: visitante */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/3 p-5 pb-4 text-center">
          <p className="text-sm text-ash">Não é aluno da Universidade Ceuma?</p>
          <Link
            href="/chat"
            className="mt-1 inline-flex items-center gap-2 py-2 text-sm font-semibold text-azure transition-colors hover:text-soft"
          >
            Entrar como visitante
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
