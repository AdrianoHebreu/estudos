// Módulo 13 · Exemplo 06: um servidor TCP de eco com tokio::net
// Executar: cargo run --bin 06-eco-servidor  (para com Ctrl+C)

use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use tokio::net::TcpListener;

#[tokio::main]
async fn main() -> std::io::Result<()> {
    let endereco = "127.0.0.1:4400";
    let listener = TcpListener::bind(endereco).await?;
    println!("servidor de eco à escuta em {endereco}");

    loop {
        let (socket, cliente) = listener.accept().await?;
        println!("ligação de {cliente}");
        // Uma tarefa por ligação: o ciclo volta logo ao accept.
        tokio::spawn(async move {
            let (leitor, mut escritor) = socket.into_split();
            let mut linhas = BufReader::new(leitor).lines();
            while let Ok(Some(linha)) = linhas.next_line().await {
                let resposta = format!("eco: {linha}\n");
                if escritor.write_all(resposta.as_bytes()).await.is_err() {
                    break;
                }
            }
            println!("{cliente} desligou");
        });
    }
}
