// Módulo 07 · Exemplo 05: 'static
// Executar: cargo run --bin 05-static

use std::fmt::Debug;

// Os literais de texto ficam dentro do executável: são &'static str.
const LOJA: &str = "Loja do curso";

fn descricao_estado(codigo: u8) -> &'static str {
    match codigo {
        0 => "pendente",
        1 => "enviada",
        2 => "entregue",
        _ => "cancelada",
    }
}

// T: 'static quer dizer «T não tem referências emprestadas que possam expirar».
fn guardar_para_depois<T: Debug + 'static>(valor: T) -> Box<dyn Debug> {
    Box::new(valor)
}

fn main() {
    println!("{LOJA}: {}", descricao_estado(1));

    let mut guardados = Vec::new();
    guardados.push(guardar_para_depois(String::from("Hugo Teixeira"))); // possui
    guardados.push(guardar_para_depois(1290_u32));
    guardados.push(guardar_para_depois("literal")); // &'static str
    {
        let temporario = String::from("criado dentro do bloco");
        guardados.push(guardar_para_depois(temporario)); // movido: passa a ser do Box
    }
    println!("{guardados:?}");
}
