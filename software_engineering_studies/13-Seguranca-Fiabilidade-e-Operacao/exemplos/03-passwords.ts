// Módulo 13 · Exemplo 03: passwords com argon2id e segredos no ambiente
// Executar: bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/03-passwords.ts
type Ambiente = Record<string, string | undefined>;

// Guarda-se só o hash; o sal aleatório vai dentro dele.
async function registar(password: string): Promise<string> {
  return Bun.password.hash(password, { algorithm: "argon2id" });
}

// Um segredo em falta deve impedir o arranque, não rebentar mais tarde.
function exigirSegredo(env: Ambiente, nome: string): string {
  const valor = env[nome];
  if (valor === undefined || valor === "") {
    throw new Error(`Falta o segredo ${nome} no ambiente`);
  }
  return valor;
}

const inicio = performance.now();
const hash = await registar("balcao-da-biblioteca-2026");
const ms = Math.round(performance.now() - inicio);
const [, algoritmo, versao, parametros] = hash.split("$");
console.log(`Algoritmo: ${algoritmo}, ${versao}, ${parametros} (${ms} ms)`);
console.log(`Tamanho do hash: ${hash.length} caracteres`);

const outro = await registar("balcao-da-biblioteca-2026");
console.log(`A mesma password dá o mesmo hash? ${hash === outro}`);
const certa = await Bun.password.verify("balcao-da-biblioteca-2026", hash);
const errada = await Bun.password.verify("balcao-da-biblioteca", hash);
console.log(`Verificar a certa: ${certa}; a errada: ${errada}`);

try {
  exigirSegredo({}, "BIBLIOTECA_SMTP_PASSWORD");
} catch (erro) {
  console.log(`Arranque recusado: ${(erro as Error).message}`);
}
