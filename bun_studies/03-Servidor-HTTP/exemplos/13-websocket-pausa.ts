// WebSocket com controlo de fluxo (Bun 1.5.0): ws.pause() deixa de ler o socket até ws.resume().
// O cliente envia "1"; 50 ms depois envia "2" e "3". O servidor pausa ao receber "1" e só retoma 300 ms depois.
const t0 = performance.now();
const ms = () => `+${Math.round(performance.now() - t0)} ms`;

const server = Bun.serve({
  port: 35037,
  hostname: "127.0.0.1",
  fetch(req, srv) {
    return srv.upgrade(req) ? undefined : new Response("precisa de WebSocket", { status: 426 });
  },
  websocket: {
    message(ws, msg) {
      console.log("servidor recebeu", String(msg), ms());
      if (msg === "1") {
        ws.pause(); // o Bun pára de ler; o cliente sente a contrapressão do TCP
        setTimeout(() => {
          console.log("resume", ms());
          ws.resume();
        }, 300);
      }
      if (msg === "3") ws.close(1000, "fim");
    },
  },
});

const cliente = new WebSocket(server.url.href.replace("http", "ws"));
cliente.onopen = () => {
  cliente.send("1");
  setTimeout(() => {
    cliente.send("2");
    cliente.send("3");
    console.log("cliente enviou 2 e 3", ms());
  }, 50);
};
cliente.onclose = (e) => {
  console.log("cliente: close", e.code);
  server.stop(true);
};
