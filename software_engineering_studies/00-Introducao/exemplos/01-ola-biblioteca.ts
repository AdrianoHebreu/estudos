// Módulo 00 · Exemplo 01: ler os dados da Biblioteca
// Executar: bun run 00-Introducao/exemplos/01-ola-biblioteca.ts
import { carregarBiblioteca } from "./biblioteca.ts";

const biblioteca = carregarBiblioteca();
const ativos = biblioteca.emprestimos.filter((e) => e.dataDevolucao === null);

console.log(`Data de referência: ${biblioteca.dataDeReferencia}`);
console.log(`Leitores: ${biblioteca.leitores.length}`);
console.log(`Livros: ${biblioteca.livros.length}`);
console.log(`Exemplares: ${biblioteca.exemplares.length}`);
console.log(
  `Empréstimos: ${biblioteca.emprestimos.length} (${ativos.length} ativos)`,
);
console.log(`Reservas: ${biblioteca.reservas.length}`);

const semEmail = biblioteca.leitores.filter((l) => l.email === null);
console.log(`Leitores sem email: ${semEmail.map((l) => l.nome).join(", ")}`);
