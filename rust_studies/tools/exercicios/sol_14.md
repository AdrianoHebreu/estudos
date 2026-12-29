### Exercício 53

O primeiro braço trata o caso de uma só expressão e acaba a recursão; o segundo exige pelo menos mais uma ($(...),+) e chama maximo! com o resto. Os {{ ... }} duplos fazem a expansão ser um bloco, que pode ter variáveis: assim cada expressão é avaliada uma vez, mesmo que tenha efeitos.

    // Devolve a maior de uma ou mais expressões.
    macro_rules! maximo {
        ($x:expr $(,)?) => {
            $x
        };
        ($x:expr, $($resto:expr),+ $(,)?) => {{
            let a = $x;
            let b = maximo!($($resto),+);
            if a > b { a } else { b }
        }};
    }

    fn main() {
        println!("um só: {}", maximo!(1290));
        println!("livros: {}", maximo!(1290, 1850, 2999));
        println!("casa: {}", maximo!(2200, 8990, 3450, 650,));
        let stock = [40, 25, 10, 30];
        println!(
            "maior stock: {}",
            maximo!(stock[0], stock[1], stock[2], stock[3])
        );
    }

A saída:

    um só: 1290
    livros: 2999
    casa: 8990
    maior stock: 40

**Critérios:** dois braços, um deles recursivo; aceita a vírgula final; cada argumento é avaliado uma só vez; funciona com qualquer tipo que tenha PartialOrd e seja Copy.

### Exercício 54

O padrão captura o nome do enum (ident) e pares variante => texto (ident e literal) numa repetição. A mesma repetição aparece quatro vezes na expansão: nas variantes, na constante TODOS, nos braços de de_texto e nos braços do Display. Os testes ficam no mesmo ficheiro e usam o código gerado como se tivesse sido escrito à mão.

    use std::fmt;

    // Gera o enum, o Display e a conversão a partir do texto.
    macro_rules! estados {
        ($nome:ident { $($variante:ident => $texto:literal),+ $(,)? }) => {
            #[derive(Debug, Clone, Copy, PartialEq)]
            enum $nome {
                $($variante),+
            }

            impl $nome {
                const TODOS: &'static [$nome] = &[$($nome::$variante),+];

                fn de_texto(s: &str) -> Option<$nome> {
                    match s {
                        $($texto => Some($nome::$variante),)+
                        _ => None,
                    }
                }
            }

            impl fmt::Display for $nome {
                fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
                    let texto = match self {
                        $($nome::$variante => $texto),+
                    };
                    f.write_str(texto)
                }
            }
        };
    }

    estados!(Estado {
        Pendente => "pendente",
        Enviada => "enviada",
        Entregue => "entregue",
        Cancelada => "cancelada",
    });

    fn main() {
        for e in Estado::TODOS {
            println!("{e:?} -> {e}");
        }
        println!("{:?}", Estado::de_texto("enviada"));
        println!("{:?}", Estado::de_texto("perdida"));
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn display_usa_o_texto() {
            assert_eq!(Estado::Cancelada.to_string(), "cancelada");
        }

        #[test]
        fn de_texto_e_display_sao_inversos() {
            for &e in Estado::TODOS {
                assert_eq!(Estado::de_texto(&e.to_string()), Some(e));
            }
        }

        #[test]
        fn texto_desconhecido_da_none() {
            assert_eq!(Estado::de_texto("Pendente"), None);
        }
    }

A saída de cargo run:

    Pendente -> pendente
    Enviada -> enviada
    Entregue -> entregue
    Cancelada -> cancelada
    Some(Enviada)
    None

E a de cargo test:

    running 3 tests
    test tests::de_texto_e_display_sao_inversos ... ok
    test tests::display_usa_o_texto ... ok
    test tests::texto_desconhecido_da_none ... ok
    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out

**Critérios:** a macro gera o enum, TODOS, de_texto e Display a partir de uma só lista; acrescentar um estado é mudar uma linha; os três testes passam.

### Exercício 55

A declaração usa a convenção "system" e só compila no Windows. A função segura regiao esconde o unsafe: cria um buffer do tamanho máximo, passa o ponteiro e o tamanho certos, trata o 0 como falha e retira o \0 final antes de converter de UTF-16. A saída abaixo é a da máquina onde o curso foi escrito; noutra máquina mostra a região dessa máquina.

    #[cfg(windows)]
    mod windows {
        // LOCALE_NAME_MAX_LENGTH na documentação da Microsoft.
        const MAXIMO: usize = 85;

        #[link(name = "kernel32")]
        unsafe extern "system" {
            fn GetUserDefaultLocaleName(nome: *mut u16, tamanho: i32) -> i32;
        }

        /// Nome da região do utilizador (por exemplo "pt-PT"), ou None se falhar.
        pub fn regiao() -> Option<String> {
            let mut buffer = [0_u16; MAXIMO];
            // SEGURANÇA: o buffer tem MAXIMO posições e é isso que dizemos à função.
            let n = unsafe { GetUserDefaultLocaleName(buffer.as_mut_ptr(), MAXIMO as i32) };
            if n == 0 {
                return None;
            }
            // n conta o \0 final.
            String::from_utf16(&buffer[..n as usize - 1]).ok()
        }
    }

    #[cfg(windows)]
    fn main() {
        match windows::regiao() {
            Some(r) => println!("região do utilizador: {r} ({} caracteres)", r.len()),
            None => println!("a chamada falhou"),
        }
    }

    #[cfg(not(windows))]
    fn main() {
        println!("só no Windows");
    }

A saída:

    região do utilizador: pt-PT (5 caracteres)

**Critérios:** o bloco extern é unsafe e tem `#[link(name = "kernel32")]`; o tamanho passado à função é o do buffer; o resultado 0 dá None; o \0 não aparece na String; há um main para os outros sistemas.

### Exercício 56

O assert garante 0 <= a <= b <= n antes de qualquer código unsafe, por isso as três fatias ficam dentro de v e não se sobrepõem: é exatamente a condição de que from_raw_parts_mut precisa. O tipo devolvido (alias Tres) liga as três fatias ao empréstimo de v, e o compilador impede que v seja usado enquanto elas existirem. As três fatias são `Send`, por isso cada uma pode ir para a sua thread do scope.

    use std::slice;
    use std::thread;

    type Tres<'a> = (&'a mut [u32], &'a mut [u32], &'a mut [u32]);

    /// Parte `v` em três fatias mutáveis: [..a], [a..b] e [b..].
    ///
    /// Entra em pânico se não for a <= b <= v.len().
    fn dividir_em_tres(v: &mut [u32], a: usize, b: usize) -> Tres<'_> {
        assert!(a <= b && b <= v.len(), "limites inválidos: {a}, {b}");
        let n = v.len();
        let p = v.as_mut_ptr();
        // SEGURANÇA: as três fatias estão dentro de v e não se sobrepõem,
        // porque 0 <= a <= b <= n; o empréstimo de v cobre as três.
        unsafe {
            (
                slice::from_raw_parts_mut(p, a),
                slice::from_raw_parts_mut(p.add(a), b - a),
                slice::from_raw_parts_mut(p.add(b), n - b),
            )
        }
    }

    fn main() {
        // Preços dos produtos, por categoria: livros, eletrónica, casa.
        let mut precos = [1290, 1850, 2999, 4990, 1490, 7900, 2200, 8990, 3450, 650];
        let (livros, eletronica, casa) = dividir_em_tres(&mut precos, 3, 6);

        // Cada categoria recebe a sua promoção numa thread própria.
        thread::scope(|s| {
            s.spawn(|| livros.iter_mut().for_each(|p| *p = *p * 90 / 100));
            s.spawn(|| eletronica.iter_mut().for_each(|p| *p = *p * 80 / 100));
            s.spawn(|| casa.iter_mut().for_each(|p| *p -= 50));
        });
        println!("{precos:?}");
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn tres_partes_certas() {
            let mut v = [1, 2, 3, 4, 5];
            let (a, b, c) = dividir_em_tres(&mut v, 1, 3);
            assert_eq!((a.len(), b.len(), c.len()), (1, 2, 2));
            b[0] = 20;
            c[1] = 50;
            assert_eq!(v, [1, 20, 3, 4, 50]);
        }

        #[test]
        fn partes_vazias_sao_validas() {
            let mut v = [1, 2];
            let (a, b, c) = dividir_em_tres(&mut v, 0, 2);
            assert_eq!((a.len(), b.len(), c.len()), (0, 2, 0));
        }

        #[test]
        #[should_panic(expected = "limites inválidos")]
        fn limites_trocados_entram_em_panico() {
            let mut v = [1, 2, 3];
            dividir_em_tres(&mut v, 2, 1);
        }
    }

A saída de cargo run:

    [1161, 1665, 2699, 3992, 1192, 6320, 2150, 8940, 3400, 600]

E a de cargo test:

    running 3 tests
    test tests::limites_trocados_entram_em_panico - should panic ... ok
    test tests::partes_vazias_sao_validas ... ok
    test tests::tres_partes_certas ... ok
    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out

**Critérios:** o unsafe só aparece dentro de dividir_em_tres e depois do assert; não usa split_at_mut; o comentário SEGURANÇA explica a ausência de sobreposição; os três testes passam, incluindo o should_panic.
