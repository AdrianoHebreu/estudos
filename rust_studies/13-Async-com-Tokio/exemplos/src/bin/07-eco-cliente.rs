// Módulo 13 · Exemplo 07: um cliente TCP para o servidor de eco
// Executar: cargo run --bin 07-eco-cliente  (com o 06-eco-servidor a correr)

use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use tokio::net::TcpStream;

#[tokio::main]
async fn main() -> std::io::Result<()> {
    let socket = TcpStream::connect("127.0.0.1:4400").await?;
    let (leitor, mut escritor) = socket.into_split();
    let mut linhas = BufReader::new(leitor).lines();

    for msg in ["olá, loja", "stock do Atlas Mundial?", "adeus"] {
        escritor.write_all(format!("{msg}\n").as_bytes()).await?;
        if let Some(resposta) = linhas.next_line().await? {
            println!("enviei {msg:?}, recebi {resposta:?}");
        }
    }
    Ok(())
}
