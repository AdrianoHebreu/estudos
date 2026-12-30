// Módulo 09 · Exemplo 04: anos com dois dígitos e o limite de 2038
// Executar: bun run 09-Refatorizacao-e-Divida-Tecnica/exemplos/04-ano-2000.ts

// Até aos anos 90: o ano guardado com dois dígitos e o «19» implícito.
function anoSemJanela(aa: number): number {
  return 1900 + aa;
}

// A correção barata: uma janela fixa, com pivô em 20.
function anoComJanela(aa: number, pivo = 20): number {
  return aa < pivo ? 2000 + aa : 1900 + aa;
}

console.log("Idade em 2026 de um leitor nascido no ano «aa»:");
for (const aa of [65, 99, 5, 19, 20]) {
  const texto = String(aa).padStart(2, "0");
  const semJanela = 2026 - anoSemJanela(aa);
  const comJanela = 2026 - anoComJanela(aa);
  console.log(`  "${texto}": sem janela ${semJanela}, com janela ${comJanela}`);
}

// O tempo Unix em segundos, num inteiro de 32 bits com sinal (| 0).
const comoInt32 = (n: number) => n | 0;
const maximo = comoInt32(2 ** 31 - 1);
const seguinte = comoInt32(maximo + 1);
console.log(`\n${maximo} s: ${new Date(maximo * 1000).toISOString()}`);
console.log(
  `mais 1 s: ${seguinte} s: ${new Date(seguinte * 1000).toISOString()}`,
);
