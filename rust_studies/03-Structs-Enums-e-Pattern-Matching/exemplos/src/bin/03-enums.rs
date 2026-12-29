// Módulo 03 · Exemplo 03: enums com dados e Option
// Executar: cargo run --bin 03-enums

#[derive(Debug, Clone, PartialEq)]
enum Estado {
    Pendente,
    Enviada { transportadora: String },
    Entregue(String), // data da entrega
    Cancelada,
}

impl Estado {
    fn descricao(&self) -> String {
        match self {
            Self::Pendente => String::from("à espera de pagamento"),
            Self::Enviada { transportadora } => format!("enviada por {transportadora}"),
            Self::Entregue(data) => format!("entregue a {data}"),
            Self::Cancelada => String::from("cancelada"),
        }
    }
}

struct Cliente {
    nome: String,
    email: Option<String>, // o Hugo Teixeira não tem email
}

fn main() {
    let estados = [
        Estado::Entregue(String::from("2025-01-12")),
        Estado::Enviada {
            transportadora: String::from("CTT"),
        },
        Estado::Pendente,
        Estado::Cancelada,
    ];
    for estado in &estados {
        println!("{:<45} {}", format!("{estado:?}"), estado.descricao());
    }

    let clientes = [
        Cliente {
            nome: String::from("Ana Ribeiro"),
            email: Some(String::from("ana.ribeiro@exemplo.pt")),
        },
        Cliente {
            nome: String::from("Hugo Teixeira"),
            email: None,
        },
    ];
    let mut n = 0;
    for c in &clientes {
        match &c.email {
            Some(email) => println!("{}: {email}", c.nome),
            None => println!("{}: sem email, contactar por carta", c.nome),
        }
        if c.email.is_some() {
            n += 1;
        }
    }
    println!("{n} de {} clientes têm email", clientes.len());
}
