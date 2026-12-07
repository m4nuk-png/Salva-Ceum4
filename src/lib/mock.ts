// Dados de exemplo (mock) do front-end.
//
// Enquanto os módulos de Requerimento e Ocorrência do backend ainda estão
// "em desenvolvimento", estas telas funcionam com dados locais. Os formatos
// abaixo seguem o domínio do backend (protocolo/status no requerimento,
// status na ocorrência) para facilitar a troca por chamadas reais à API
// (ver src/lib/api.ts) quando os endpoints estiverem prontos:
//   GET  /requerimentos
//   GET  /requerimentos/:protocolo
//   POST /requerimentos
//   GET/POST ocorrências

// Converte um rótulo em um "slug" (minúsculo, sem acento, com hífens).
// Ex.: "Em análise" -> "em-analise". Usado por src/lib/ui.ts para
// escolher as cores das badges de status.
export function slug(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // remove acentos
    .trim()
    .replace(/\s+/g, "-");
}

// ---------- Mural de avisos ----------

export type Aviso = {
  id: number;
  titulo: string;
  origem: string;
  data: string;
  tag: string;
  cat: "Institucional" | "Curso" | "Turma";
};

export const avisos: Aviso[] = [
  {
    id: 1,
    titulo: "Matrícula 2026.1 com inscrições abertas",
    origem: "Secretaria Acadêmica",
    data: "02/12",
    tag: "Novo",
    cat: "Institucional",
  },
  {
    id: 2,
    titulo: "Palestra: Mercado de Tecnologia e IA",
    origem: "Coordenação do Curso",
    data: "01/12",
    tag: "Curso",
    cat: "Curso",
  },
  {
    id: 3,
    titulo: "Entrega do Projeto Integrador até sexta",
    origem: "Professor responsável",
    data: "28/11",
    tag: "Prazo",
    cat: "Turma",
  },
  {
    id: 4,
    titulo: "Atualização do calendário acadêmico",
    origem: "Secretaria Acadêmica",
    data: "25/11",
    tag: "Novo",
    cat: "Institucional",
  },
];

// ---------- Requerimentos ----------

export type Requerimento = {
  protocolo: string;
  tipo: string;
  status: string;
  abertoEm: string;
  progresso: number;
};

export const requerimentosIniciais: Requerimento[] = [
  {
    protocolo: "REQ-2026-0001",
    tipo: "Declaração de matrícula",
    status: "Em análise",
    abertoEm: "28/11/2026",
    progresso: 60,
  },
  {
    protocolo: "REQ-2026-0002",
    tipo: "Histórico escolar",
    status: "Deferido",
    abertoEm: "20/11/2026",
    progresso: 100,
  },
  {
    protocolo: "REQ-2026-0003",
    tipo: "Trancamento de disciplina",
    status: "Aberto",
    abertoEm: "02/12/2026",
    progresso: 10,
  },
];

export type TipoRequerimento = { nome: string; desc: string };

export const tiposRequerimento: TipoRequerimento[] = [
  { nome: "Declaração de matrícula", desc: "Comprove seu vínculo com a instituição." },
  { nome: "Histórico escolar", desc: "Solicite o documento oficial de notas." },
  { nome: "Trancamento de disciplina", desc: "Interrompa uma disciplina do semestre." },
  { nome: "Segunda via de documento", desc: "Peça uma nova via de um documento emitido." },
  { nome: "Revisão de nota", desc: "Solicite a revisão de uma avaliação." },
];

// ---------- Ocorrências ----------

export type Ocorrencia = {
  id: number;
  tipo: string;
  local: string;
  data: string;
  status: string;
};

export const ocorrenciasIniciais: Ocorrencia[] = [
  {
    id: 1,
    tipo: "Problema no portal do aluno",
    local: "Portal acadêmico",
    data: "01/12/2026",
    status: "Em aberto",
  },
  {
    id: 2,
    tipo: "Erro em nota lançada",
    local: "Projeto Integrador",
    data: "27/11/2026",
    status: "Resolvida",
  },
  {
    id: 3,
    tipo: "Ar-condicionado com defeito",
    local: "Bloco C - Sala 204",
    data: "24/11/2026",
    status: "Em aberto",
  },
];

export const tiposOcorrencia: string[] = [
  "Problema no portal do aluno",
  "Erro em nota ou falta",
  "Infraestrutura (sala, laboratório)",
  "Atendimento acadêmico",
  "Outros",
];
