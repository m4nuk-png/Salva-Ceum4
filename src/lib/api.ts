const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333";
const MOCK = process.env.NEXT_PUBLIC_MOCK === "true";

export const getToken = () =>
  typeof window === "undefined" ? null : localStorage.getItem("token");
export const setToken = (t: string) => localStorage.setItem("token", t);
export const clearToken = () => localStorage.removeItem("token");

// No modo mock o acesso fica liberado; caso contrário exige token salvo.
export const isLogged = () => MOCK || !!getToken();

// Respostas falsas para testar o front sem o backend
async function mock(path: string, init: RequestInit): Promise<unknown> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  const body = init.body ? JSON.parse(init.body as string) : {};

  if (path === "/auth/login" || path === "/auth/register") {
    return { token: "mock-token" };
  }

  if (path === "/user/me") {
    // Espelha o formato real do backend: { user: { nome, email, role } }.
    return { user: { nome: "Aluno Teste", email: "aluno@teste.com", role: "ALUNO" } };
  }

  if (path === "/chat/message") {
    const msg = String(body.message ?? "").toLowerCase();
    if (msg.includes("erro")) {
      throw new Error("Erro simulado para testar a borboleta triste.");
    }

    let reply = "Entendido! Como posso ajudar?";
    if (msg.includes("curso")) {
      reply = "Temos vários cursos. Me diga qual área te interessa e eu busco as informações.";
    }

    return { reply, conversationId: "mock-1" };
  }

  throw new Error("Rota não simulada: " + path);
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (MOCK) {
    return mock(path, init) as Promise<T>;
  }

  const token = getToken();
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });

  if (!response.ok) {
    let message = "Algo deu errado. Tente novamente.";

    try {
      const error = await response.json();
      if (error?.message) message = error.message;
    } catch {}

    throw new Error(message);
  }

  return response.json();
}
