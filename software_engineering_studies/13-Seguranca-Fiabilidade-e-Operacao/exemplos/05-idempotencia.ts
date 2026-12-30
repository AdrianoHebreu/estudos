// Módulo 13 · Exemplo 05: pagamentos idempotentes com Idempotency-Key
// Executar: bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/05-idempotencia.ts
interface Pagamento {
  id: string;
  leitorId: number;
  valorCent: number;
}

interface Guardado {
  corpo: string; // o pedido original, para detetar uma chave reutilizada
  resposta: { estado: number; json: unknown };
}

const pagamentos: Pagamento[] = [];
const porChave = new Map<string, Guardado>();

async function pagar(pedido: Request): Promise<Response> {
  const chave = pedido.headers.get("Idempotency-Key");
  if (chave === null) {
    return Response.json({ erro: "falta Idempotency-Key" }, { status: 400 });
  }
  const corpo = await pedido.text();
  const anterior = porChave.get(chave);
  if (anterior !== undefined) {
    if (anterior.corpo !== corpo) {
      const erro = { erro: "chave usada com outro pedido" };
      return Response.json(erro, { status: 422 });
    }
    // Repetição: devolve a mesma resposta e não paga outra vez.
    return Response.json(anterior.resposta.json, {
      status: anterior.resposta.estado,
      headers: { "Idempotent-Replayed": "true" },
    });
  }
  const { leitorId, valorCent } = JSON.parse(corpo) as Omit<Pagamento, "id">;
  const novo = { id: `G0${pagamentos.length + 2}`, leitorId, valorCent };
  pagamentos.push(novo);
  porChave.set(chave, { corpo, resposta: { estado: 201, json: novo } });
  return Response.json(novo, { status: 201 });
}

const servidor = Bun.serve({ port: 0, fetch: pagar });

async function enviar(chave: string, valorCent: number): Promise<void> {
  const resposta = await fetch(servidor.url, {
    method: "POST",
    headers: { "Idempotency-Key": chave },
    body: JSON.stringify({ leitorId: 3, valorCent }),
  });
  const repetida = resposta.headers.get("Idempotent-Replayed") ?? "false";
  const texto = await resposta.text();
  console.log(`${chave} → ${resposta.status} ${texto} repetida=${repetida}`);
}

// A Carla paga os 60 cêntimos; a rede falha e o cliente tenta de novo.
await enviar("a1b2", 60);
await enviar("a1b2", 60);
await enviar("a1b2", 600);
console.log(`Pagamentos registados: ${pagamentos.length}`);
servidor.stop();
