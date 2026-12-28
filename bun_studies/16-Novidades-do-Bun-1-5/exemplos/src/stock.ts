import {produtos} from './produtos'
export const semStock=produtos.filter(p=>p.stock===0).map(p=>({id:p.id,nome:p.nome}))
export function categorias(){ return [...new Set(produtos.map(p=>p.categoriaId))] }
