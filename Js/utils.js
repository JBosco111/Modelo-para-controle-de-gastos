//Funções utilitárias
const obterElemento = (id) => document.getElementById(id);
const formataMoeda = (valor) => valor.toFixed(2).replace ('.', ',');

//FUNÇÕES PURAS
export const valorNegativo = (valor) => valor < 0;

//Atualiza a interface
export const atualizaInterface = (gastosPorCategoria) => {
    
    const categorias = gastosPorCategoria.categorias;

    categorias.forEach(({nome, valor}) => {
        const elemento = obterElemento(nome);
        elemento.textContent = `${nome}: R$ ${formataMoeda(valor)}`
    })

    const elementoTotal = obterElemento("Total");
    elementoTotal.textContent = `Total: R$ ${formataMoeda(gastosPorCategoria.obterTotal())}`
}