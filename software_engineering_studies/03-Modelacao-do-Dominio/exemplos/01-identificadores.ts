// Módulo 03 · Exemplo 01: identificadores com tipos de marca
// Executar: bun run 03-Modelacao-do-Dominio/exemplos/01-identificadores.ts

// Uma marca só existe para o verificador de tipos: em execução, um LivroId
// continua a ser uma string.
declare const marca: unique symbol;
type Marca<T, M extends string> = T & { readonly [marca]: M };

export type LeitorId = Marca<number, "LeitorId">;
export type LivroId = Marca<string, "LivroId">;
export type ExemplarId = Marca<string, "ExemplarId">;

// Os construtores são o único sítio onde se cria um identificador,
// por isso são também o sítio onde se valida o formato.
export function leitorId(n: number): LeitorId {
  if (!Number.isInteger(n) || n <= 0) {
    throw new Error(`número de leitor inválido: ${n}`);
  }
  return n as LeitorId;
}

export function livroId(texto: string): LivroId {
  if (!/^L\d{2}$/.test(texto)) throw new Error(`livro inválido: ${texto}`);
  return texto as LivroId;
}

export function exemplarId(texto: string): ExemplarId {
  if (!/^E\d{2}$/.test(texto)) throw new Error(`exemplar inválido: ${texto}`);
  return texto as ExemplarId;
}

export function requisitar(leitor: LeitorId, exemplar: ExemplarId): string {
  return `O leitor ${leitor} requisitou o exemplar ${exemplar}`;
}

if (import.meta.main) {
  console.log(requisitar(leitorId(1), exemplarId("E02")));
  for (const texto of ["E14", "L03", "e2"]) {
    try {
      console.log(`Aceite: ${exemplarId(texto)}`);
    } catch (erro) {
      console.log(`Recusado: ${(erro as Error).message}`);
    }
  }
}
