// Módulo 01 · Exemplo 03: canais de comunicação numa equipa (lei de Brooks)
// Executar: bun run 01-Processos-e-Equipas/exemplos/03-brooks.ts

// Cada par de pessoas é um canal: n × (n − 1) / 2.
export const canais = (pessoas: number) => (pessoas * (pessoas - 1)) / 2;

if (import.meta.main) {
  for (const n of [3, 5, 7, 10, 15]) {
    console.log(`${String(n).padStart(2)} pessoas: ${canais(n)} canais`);
  }
  // Duas equipas de 5 que falam através de um representante de cada lado.
  const duasEquipas = canais(5) + canais(5) + 1;
  console.log(`10 pessoas em duas equipas de 5: ${duasEquipas} canais`);
}
