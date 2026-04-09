//MODULARIZAÇÃO (ES MODULES)
import { Categoria, ListaGastosPorCategoria } from "./classes.js";
import { valorNegativo , atualizaInterface} from "./utils.js";

//POO
const gastosPorCategoria = new ListaGastosPorCategoria(
    new Categoria("Alimentação"),
    new Categoria("Transporte"),
    new Categoria("Lazer"),
    new Categoria("Outros"),
)

//MANIPULAÇÃO DO DOM
const formulario = document.querySelector("form")

formulario.addEventListener("submit", (evento) => {
    //PREVENÇÃO DO COMPORTAMENTO PADRÃO DO FORM
    evento.preventDefault();

    const valorInformado = formulario.elements.valor.value;
    const categoriaInformada = formulario.elements.categoria.value;

    if (valorNegativo(valorInformado)) {
        alert("Valor Inválido. O valor não pode ser negativo")
        return;
    }

    const categoria = gastosPorCategoria.obterCategoriaPornome(categoriaInformada)
    categoria.adicionarValor(valorInformado);

   
    atualizaInterface(gastosPorCategoria);
    formulario.reset();

})


