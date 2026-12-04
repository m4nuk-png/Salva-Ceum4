"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api, setToken } from "../../lib/api";

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      if (mode === "register") await api("/auth/register", { method: "POST", body: JSON.stringify({ name: form.nome, email: form.email, password: form.senha }) });
      const data = await api<{ token: string }>("/auth/login", { method: "POST", body: JSON.stringify({ email: form.email, password: form.senha }) });
      setToken(data.token);
      router.push("/painel");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado.");
    } finally { setLoading(false); }
  }

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  return (
    <main className="auth">
      <form className="auth-card" onSubmit={submit}>
        <h1>{mode === "login" ? "Bem-vindo de volta" : "Crie sua conta"}</h1>
        <p className="muted">Acesse o salvaCeuma com seu e-mail.</p>
        {mode === "register" && <input placeholder="Nome completo" value={form.nome} onChange={set("nome")} required />}
        <input type="email" placeholder="E-mail" value={form.email} onChange={set("email")} required />
        <input type="password" placeholder="Senha" value={form.senha} onChange={set("senha")} required minLength={6} />
        {error && <p className="error">{error}</p>}
        <button className="btn" disabled={loading}>{loading ? "Aguarde…" : mode === "login" ? "Entrar" : "Cadastrar"}</button>
        <button type="button" className="link" onClick={() => setMode(mode === "login" ? "register" : "login")}>
          {mode === "login" ? "Ainda não tem conta? Cadastre-se" : "Já tem conta? Entrar"}
        </button>
      </form>
    </main>
  );
}
