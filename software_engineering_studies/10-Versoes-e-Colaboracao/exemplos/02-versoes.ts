// Módulo 10 · Exemplo 02: intervalos de versões com Bun.semver
// Executar: bun run 10-Versoes-e-Colaboracao/exemplos/02-versoes.ts

const versoes = ["1.4.1", "1.4.2", "1.4.9", "1.5.0", "2.0.0-beta.1", "2.0.0"];
const intervalos = ["1.4.2", "~1.4.2", "^1.4.2", ">=1.4.2 <2.0.0", "^0.4.2"];

// Uma linha por intervalo: as versões que ele aceita.
for (const intervalo of intervalos) {
  const aceites = versoes.filter((v) => Bun.semver.satisfies(v, intervalo));
  console.log(`${intervalo.padEnd(15)} ${aceites.join(" ") || "(nenhuma)"}`);
}

console.log(
  `\n^0.4.2 aceita 0.4.7? ${Bun.semver.satisfies("0.4.7", "^0.4.2")}`,
);
console.log(`^0.4.2 aceita 0.5.0? ${Bun.semver.satisfies("0.5.0", "^0.4.2")}`);

// Ordenar como texto põe 1.10.0 antes de 1.9.0; Bun.semver.order não.
const lista = ["1.10.0", "1.9.0", "1.10.0-rc.1", "1.2.3", "1.10.0-beta"];
console.log(`\ncomo texto: ${lista.toSorted().join(", ")}`);
console.log(`como versões: ${lista.toSorted(Bun.semver.order).join(", ")}`);
