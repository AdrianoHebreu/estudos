// Módulo 05 · Exemplo 03: Option e Result juntos
// Executar: cargo run --bin 03-option-result

struct Cliente {
    id: u32,
    nome: &'static str,
    email: Option<&'static str>,
}

const CLIENTES: [Cliente; 3] = [
    Cliente {
        id: 1,
        nome: "Ana Ribeiro",
        email: Some("ana.ribeiro@exemplo.pt"),
    },
    Cliente {
        id: 7,
        nome: "Graça Nunes",
        email: Some("graca.nunes@exemplo.pt"),
    },
    Cliente {
        id: 8,
        nome: "Hugo Teixeira",
        email: None,
    },
];

fn procurar(id: u32) -> Option<&'static Cliente> {
    CLIENTES.iter().find(|c| c.id == id)
}

// ? numa função que devolve Option: None sai logo.
fn dominio_do_cliente(id: u32) -> Option<&'static str> {
    let cliente = procurar(id)?;
    let email = cliente.email?;
    let (_, dominio) = email.split_once('@')?;
    Some(dominio)
}

// ok_or e ok_or_else transformam um None num Err com uma mensagem.
fn email_para_fatura(id: u32) -> Result<&'static str, String> {
    let cliente = procurar(id).ok_or(format!("cliente {id} não existe"))?;
    cliente
        .email
        .ok_or_else(|| format!("{} não tem email", cliente.nome))
}

fn validar_quantidade(q: u32) -> Result<(), &'static str> {
    // bool::ok_or (1.98): true dá Ok(()), false dá Err(erro).
    (q > 0).ok_or("a quantidade tem de ser positiva")
}

fn main() {
    for id in [1, 8, 99] {
        println!(
            "{id}: domínio {:?}, fatura {:?}",
            dominio_do_cliente(id),
            email_para_fatura(id)
        );
    }

    // bool::then e then_some: Some só quando a condição é verdadeira.
    let stock = 8;
    println!(
        "aviso: {:?}",
        (stock < 10).then(|| format!("só restam {stock}"))
    );
    println!("desconto: {:?}", (stock > 100).then_some(10));

    println!("{:?} {:?}", validar_quantidade(3), validar_quantidade(0));
}
