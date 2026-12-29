// Módulo 01 · Exemplo 07: println!, format! e formatos
// Executar: cargo run --bin 07-formatar

fn main() {
    let nome = "Atlas Mundial";
    let preco_cent: u32 = 2999;
    let stock = 10;
    let euros = f64::from(preco_cent) / 100.0;

    println!("{} custa {} cêntimos", nome, preco_cent);
    println!("{nome} custa {euros:.2} EUR");
    println!("[{nome:<20}] [{stock:>8}] [{stock:^8}] [{stock:08}]");
    println!("{:?} {:?}", nome, (stock, 'A'));
    println!("{0} + {0} = {1}", stock, stock * 2);
    println!("hexadecimal {preco_cent:x}, binário {stock:b}");

    let etiqueta = format!("{nome} ({euros:.2} EUR)");
    println!("{etiqueta}, {} caracteres", etiqueta.chars().count());
    println!("{{chavetas}} escrevem-se a dobrar");
}
