// Módulo 05 · Exemplo 04: Decorator para registo e cache
// Executar: bun run 05-Padroes-de-Design/exemplos/04-decorator.ts
import {
  carregarBiblioteca,
  type Livro,
} from "../../00-Introducao/exemplos/biblioteca.ts";
import { CatalogoLocal, type FonteDeLivros } from "./03-adapter.ts";

// Decorator em forma de classe: tem a mesma interface e envolve outro.
export class ComRegisto implements FonteDeLivros {
  constructor(
    private readonly interior: FonteDeLivros,
    private readonly registar: (linha: string) => void,
  ) {}
  procurar(termo: string): readonly Livro[] {
    const resultado = this.interior.procurar(termo);
    const n = resultado.length;
    this.registar(`procurar("${termo}"): ${n} resultado${n === 1 ? "" : "s"}`);
    return resultado;
  }
}

// Decorator em forma de função: devolve um objeto com a mesma interface.
export function comCache(interior: FonteDeLivros): FonteDeLivros {
  const cache = new Map<string, readonly Livro[]>();
  return {
    procurar(termo) {
      const chave = termo.toLowerCase();
      const guardado = cache.get(chave);
      if (guardado !== undefined) return guardado;
      const resultado = interior.procurar(termo);
      cache.set(chave, resultado);
      return resultado;
    },
  };
}

if (import.meta.main) {
  const local = new CatalogoLocal(carregarBiblioteca().livros);
  let chamadas = 0;
  const contado: FonteDeLivros = {
    procurar: (termo) => {
      chamadas++;
      return local.procurar(termo);
    },
  };
  const log = (linha: string) => console.log(`  [registo] ${linha}`);

  console.log("Registo por fora da cache:");
  const a = new ComRegisto(comCache(contado), log);
  for (const termo of ["Eça", "eça", "Pessoa"]) a.procurar(termo);
  console.log(`  pesquisas no catálogo: ${chamadas}`);

  chamadas = 0;
  console.log("Registo por dentro da cache:");
  const b = comCache(new ComRegisto(contado, log));
  for (const termo of ["Eça", "eça", "Pessoa"]) b.procurar(termo);
  console.log(`  pesquisas no catálogo: ${chamadas}`);
}
