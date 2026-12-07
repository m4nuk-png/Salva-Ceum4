import { slug } from "./mock";

// Cores das badges de status/tag para o tema escuro (Jet Black).
// Mapeia o rótulo (via slug) para classes do Tailwind.
const BADGE: Record<string, string> = {
  // positivos — verde
  novo: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  deferido: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  resolvida: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  // atenção/negativos — vermelho
  prazo: "border-red-400/30 bg-red-400/10 text-red-300",
  indeferido: "border-red-400/30 bg-red-400/10 text-red-300",
  "em-aberto": "border-red-400/30 bg-red-400/10 text-red-300",
  // em andamento — azul da marca
  curso: "border-azure/40 bg-bold/20 text-azure",
  "em-analise": "border-azure/40 bg-bold/20 text-azure",
  // recém-aberto — âmbar
  aberto: "border-amber-400/30 bg-amber-400/10 text-amber-300",
};

const BADGE_BASE =
  "inline-block whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold";

export function badgeClass(label: string): string {
  return `${BADGE_BASE} ${BADGE[slug(label)] ?? "border-white/15 bg-white/5 text-ash"}`;
}
