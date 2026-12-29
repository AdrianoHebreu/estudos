//! Filtros, totais, relatório e exportação para CSV.

use std::collections::BTreeMap;

use crate::erros::LojaErro;
use crate::modelo::{Encomenda, Estado, Loja, Produto};

/// Formata cêntimos como euros com duas casas e vírgula.
///
/// ```
/// assert_eq!(loja::calculo::euros(4070), "40,70");
/// ```
pub fn euros(cent: u64) -> String {
    format!("{},{:02}", cent / 100, cent % 100)
}

/// Lê um preço em euros ("30", "29.99" ou "29,99") e devolve-o em cêntimos.
pub fn cent_de_texto(texto: &str) -> Option<u32> {
    let texto = texto.trim().replace(',', ".");
    let (inteiros, decimais) = texto.split_once('.').unwrap_or((&texto, "0"));
    if decimais.is_empty() || decimais.len() > 2 {
        return None;
    }
    let euros: u32 = inteiros.parse().ok()?;
    let mut cent: u32 = decimais.parse().ok()?;
    if decimais.len() == 1 {
        cent *= 10; // "12.9" são 12,90
    }
    euros.checked_mul(100)?.checked_add(cent)
}

/// Produtos de uma categoria (sem distinguir maiúsculas) e até um preço máximo.
pub fn filtrar_produtos<'a>(
    loja: &'a Loja,
    categoria: Option<&str>,
    preco_max_cent: Option<u32>,
) -> Result<Vec<&'a Produto>, LojaErro> {
    let categoria_id = match categoria {
        Some(nome) => {
            let c = loja
                .categorias
                .iter()
                .find(|c| c.nome.to_lowercase() == nome.to_lowercase())
                .ok_or_else(|| LojaErro::CategoriaDesconhecida(nome.to_string()))?;
            Some(c.id)
        }
        None => None,
    };
    Ok(loja
        .produtos
        .iter()
        .filter(|p| categoria_id.is_none_or(|id| p.categoria_id == id))
        .filter(|p| preco_max_cent.is_none_or(|max| p.preco_cent <= max))
        .collect())
}

/// Produtos com stock igual ou abaixo do limite, do menor para o maior stock.
pub fn stock_baixo(loja: &Loja, limite: u32) -> Vec<&Produto> {
    let mut baixos: Vec<&Produto> =
        loja.produtos.iter().filter(|p| p.stock <= limite).collect();
    baixos.sort_by_key(|p| (p.stock, p.id));
    baixos
}

/// Encomendas de um cliente e/ou num estado.
pub fn filtrar_encomendas(
    loja: &Loja,
    cliente: Option<u32>,
    estado: Option<Estado>,
) -> Result<Vec<&Encomenda>, LojaErro> {
    if let Some(id) = cliente
        && loja.cliente(id).is_none()
    {
        return Err(LojaErro::ClienteDesconhecido(id));
    }
    Ok(loja
        .encomendas
        .iter()
        .filter(|e| cliente.is_none_or(|id| e.cliente_id == id))
        .filter(|e| estado.is_none_or(|est| e.estado == est))
        .collect())
}

/// Totais das encomendas que não foram canceladas.
#[derive(Debug, Default, PartialEq)]
pub struct Relatorio {
    pub encomendas: usize,
    pub por_categoria: BTreeMap<String, u64>,
    pub por_mes: BTreeMap<String, u64>,
    pub total_cent: u64,
}

pub fn relatorio(loja: &Loja) -> Relatorio {
    let mut r = Relatorio::default();
    for e in loja
        .encomendas
        .iter()
        .filter(|e| e.estado != Estado::Cancelada)
    {
        r.encomendas += 1;
        for linha in &e.linhas {
            let valor = linha.total_cent();
            let categoria = match loja.produto(linha.produto_id) {
                Some(p) => loja.nome_categoria(p).to_string(),
                None => String::from("?"),
            };
            *r.por_categoria.entry(categoria).or_default() += valor;
            *r.por_mes.entry(e.mes().to_string()).or_default() += valor;
            r.total_cent += valor;
        }
    }
    r
}

/// Põe um campo entre aspas se tiver vírgulas, aspas ou mudanças de linha.
pub fn campo_csv(texto: &str) -> String {
    if texto.contains([',', '"', '\n']) {
        format!("\"{}\"", texto.replace('"', "\"\""))
    } else {
        texto.to_string()
    }
}

/// CSV das encomendas (o total com ponto decimal, como esperam as folhas de cálculo).
pub fn encomendas_csv(loja: &Loja) -> String {
    let mut csv = String::from("id,cliente,data,estado,total\n");
    for e in &loja.encomendas {
        let cliente = loja.cliente(e.cliente_id).map_or("?", |c| c.nome.as_str());
        let t = e.total_cent();
        csv += &format!(
            "{},{},{},{},{}.{:02}\n",
            e.id,
            campo_csv(cliente),
            e.data,
            e.estado,
            t / 100,
            t % 100
        );
    }
    csv
}

/// CSV dos produtos.
pub fn produtos_csv(loja: &Loja) -> String {
    let mut csv = String::from("id,nome,categoria,preco,stock\n");
    for p in &loja.produtos {
        csv += &format!(
            "{},{},{},{}.{:02},{}\n",
            p.id,
            campo_csv(&p.nome),
            campo_csv(loja.nome_categoria(p)),
            p.preco_cent / 100,
            p.preco_cent % 100,
            p.stock
        );
    }
    csv
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn euros_com_duas_casas() {
        assert_eq!(euros(4070), "40,70");
        assert_eq!(euros(5), "0,05");
        assert_eq!(euros(100549), "1005,49");
    }

    #[test]
    fn preco_em_euros_para_cent() {
        assert_eq!(cent_de_texto("30"), Some(3000));
        assert_eq!(cent_de_texto("29.99"), Some(2999));
        assert_eq!(cent_de_texto("29,99"), Some(2999));
        assert_eq!(cent_de_texto("12.9"), Some(1290));
        assert_eq!(cent_de_texto("12.999"), None);
        assert_eq!(cent_de_texto("doze"), None);
    }

    #[test]
    fn campos_csv_com_virgulas_ficam_entre_aspas() {
        assert_eq!(campo_csv("Atlas Mundial"), "Atlas Mundial");
        assert_eq!(campo_csv("Panelas, conjunto"), "\"Panelas, conjunto\"");
        assert_eq!(campo_csv("o \"melhor\""), "\"o \"\"melhor\"\"\"");
    }
}
