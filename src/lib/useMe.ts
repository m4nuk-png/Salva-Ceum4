"use client";
// Hook para carregar e compartilhar os dados do usuário autenticado.
// Consome o endpoint GET /user/me do backend (ver README / src/lib/api.ts).
import { useEffect, useState } from "react";
import { api, getToken } from "./api";

export type Me = {
  name: string;
  email: string;
  // O backend controla permissões por perfil (ALUNO | ADMIN).
  role?: "ALUNO" | "ADMIN";
};

// Formato cru devolvido pelo backend: { user: { nome, email, role, ... } }.
type MeResponse = {
  user?: { nome?: string; name?: string; email?: string; role?: "ALUNO" | "ADMIN" };
};

// Normaliza a resposta do backend (nome -> name) para o tipo usado no front.
function normalizeMe(data: MeResponse): Me {
  const u = data.user ?? {};
  return {
    name: u.nome ?? u.name ?? "",
    email: u.email ?? "",
    role: u.role,
  };
}

// Cache simples em memória para evitar várias chamadas a /user/me.
let cache: Me | null = null;

// Limpa o cache ao sair (usado no logout do AppShell).
export function resetMe(): void {
  cache = null;
}

// Verifica se o usuário autenticado é administrador.
export function isAdmin(me: Me | null | undefined): boolean {
  return me?.role === "ADMIN";
}

// Retorna os dados do usuário autenticado (ou null enquanto carrega / deslogado).
export function useMe(): Me | null {
  const [me, setMe] = useState<Me | null>(cache);

  useEffect(() => {
    if (cache) {
      setMe(cache);
      return;
    }
    if (!getToken()) return;

    let active = true;
    api<MeResponse>("/user/me")
      .then((raw) => {
        const data = normalizeMe(raw);
        cache = data;
        if (active) setMe(data);
      })
      .catch(() => {
        // Token inválido/expirado: mantém null; o AppShell cuida do redirect.
      });

    return () => {
      active = false;
    };
  }, []);

  return me;
}
