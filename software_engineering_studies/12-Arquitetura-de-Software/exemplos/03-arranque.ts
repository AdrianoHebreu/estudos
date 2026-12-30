// Módulo 12 · Exemplo 03: a raiz de composição liga o núcleo aos adaptadores
// Executar: bun run 12-Arquitetura-de-Software/exemplos/03-arranque.ts
import { ServicoDoCatalogo } from "./01-nucleo.ts";
import { criarAdaptadorHttp, RepositorioEmMemoria } from "./02-adaptadores.ts";

// O único sítio que conhece todas as peças. Trocar o repositório em memória
// por um em SQLite só mexe nesta linha.
const servico = new ServicoDoCatalogo(new RepositorioEmMemoria());
const servidor = Bun.serve({ port: 0, fetch: criarAdaptadorHttp(servico) });

async function pedir(metodo: string, caminho: string): Promise<void> {
  const resposta = await fetch(new URL(caminho, servidor.url), {
    method: metodo,
  });
  console.log(`${metodo} ${caminho} → ${resposta.status}`);
  console.log(`  ${await resposta.text()}`);
}

await pedir("GET", "/livros/L01");
await pedir("POST", "/exemplares/E02/emprestimo");
await pedir("POST", "/exemplares/E02/emprestimo");
await pedir("GET", "/livros/L01");
await pedir("GET", "/livros/L99");
await pedir("DELETE", "/livros");

servidor.stop();
