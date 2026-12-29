// Módulo 08 · Exemplo 06: peekable, next_if_map, windows e array_windows
// Executar: cargo run --bin 06-peekable-e-janelas

fn main() {
    // peekable: espreitar o próximo elemento sem o consumir.
    let codigo = "PRD-0042-X";
    let mut chars = codigo.chars().peekable();
    let mut prefixo = String::new();
    while let Some(c) = chars.next_if(|c| c.is_ascii_alphabetic()) {
        prefixo.push(c);
    }
    println!("Prefixo: {prefixo}, a seguir vem {:?}", chars.peek());

    // next_if_map (desde a 1.94): consome e transforma só se a closure der Ok;
    // com Err(item), o item volta a ficar à espera.
    let tokens = ["3", "12", "x", "7"];
    let mut it = tokens.into_iter().peekable();
    let mut numeros = Vec::new();
    while let Some(n) = it.next_if_map(|t| t.parse::<u32>().map_err(|_| t)) {
        numeros.push(n);
    }
    println!("Números: {numeros:?}, parou em {:?}", it.peek());

    // windows: fatias sobrepostas de tamanho n (slices).
    let vendas_mes = [12, 15, 9, 20, 22];
    for janela in vendas_mes.windows(3) {
        let media = janela.iter().sum::<u32>() / 3; // janela: &[u32] com 3 elementos
        print!("{media} ");
    }
    println!("(médias móveis de 3 meses)");

    // array_windows (desde a 1.94): o mesmo, mas cada janela é um array [T; N].
    for [antes, depois] in vendas_mes.array_windows() {
        let sinal = if depois > antes { "+" } else { "-" }; // a janela é &[u32; 2]
        print!("{sinal}");
    }
    println!(" (subidas e descidas)");
}
