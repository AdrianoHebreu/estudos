// Módulo 08 · Exemplo 03: testes baseados em propriedades, sem bibliotecas
// Executar: bun test 08-TDD-e-Estrategias-de-Teste/exemplos
import { describe, expect, test } from "bun:test";
import type { TipoDeLeitor } from "../../00-Introducao/exemplos/biblioteca.ts";
import { multaCent } from "../../07-Testes-Automaticos/exemplos/01-regras.ts";

// Gerador pseudoaleatório mulberry32: a mesma semente dá os mesmos números.
function criarGerador(semente: number): () => number {
  let estado = semente >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SEMENTE = 20261215;
const CASOS = 1000;
const TIPOS: TipoDeLeitor[] = ["adulto", "estudante", "infantil"];
const MS_POR_DIA = 24 * 60 * 60 * 1000;

function diaISO(dias: number): string {
  return new Date(dias * MS_POR_DIA).toISOString().slice(0, 10);
}

interface Caso {
  tipo: TipoDeLeitor;
  dataLimite: string;
  dataFim: string;
}

// Datas-limite entre 2026 e 2027; devoluções de 30 dias antes a 90 depois.
function gerarCasos(semente: number): Caso[] {
  const aleatorio = criarGerador(semente);
  const inteiro = (max: number) => Math.floor(aleatorio() * max);
  const inicio = Date.parse("2026-01-01T00:00:00Z") / MS_POR_DIA;
  return Array.from({ length: CASOS }, () => {
    const limite = inicio + inteiro(730);
    return {
      tipo: TIPOS[inteiro(TIPOS.length)] ?? "adulto",
      dataLimite: diaISO(limite),
      dataFim: diaISO(limite - 30 + inteiro(121)),
    };
  });
}

const casos = gerarCasos(SEMENTE);
const multa = (c: Caso) => multaCent(c.tipo, c.dataLimite, c.dataFim);

describe(`multaCent em ${CASOS} casos gerados com a semente ${SEMENTE}`, () => {
  test("a multa fica sempre entre 0 e 500 cêntimos", () => {
    const contraexemplo = casos.find((c) => multa(c) < 0 || multa(c) > 500);
    expect(contraexemplo).toBeUndefined();
  });

  test("devolver no prazo nunca dá multa", () => {
    const contraexemplo = casos.find(
      (c) => c.dataFim <= c.dataLimite && multa(c) !== 0,
    );
    expect(contraexemplo).toBeUndefined();
  });

  test("devolver um dia mais tarde nunca baixa a multa", () => {
    const contraexemplo = casos.find((c) => {
      const dia = Date.parse(`${c.dataFim}T00:00:00Z`) / MS_POR_DIA;
      return multa({ ...c, dataFim: diaISO(dia + 1) }) < multa(c);
    });
    expect(contraexemplo).toBeUndefined();
  });

  test("um leitor infantil nunca paga mais do que um adulto", () => {
    const contraexemplo = casos.find(
      (c) =>
        multa({ ...c, tipo: "infantil" }) > multa({ ...c, tipo: "adulto" }),
    );
    expect(contraexemplo).toBeUndefined();
  });
});
