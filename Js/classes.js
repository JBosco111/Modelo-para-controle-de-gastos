export class Categoria {
    //ENCAPSULAMENTO COM CAMPOS PRIVADOS
    #nome;
    #valor;
    constructor(nome){
        this.#nome = nome;
        this.#valor = 0;
    }
    //USO DE GETTERS
    get valor(){
        return this.#valor;
    }
    get nome(){
        return this.#nome;
    }
    //MANIPULAÇÃO DO ESTADO
    adicionarValor(valor){
        this.#valor += parseFloat(valor);
    }

}

export class ListaGastosPorCategoria{
    #categorias;
    //Rest operator
    constructor(...categorias){
        this.#categorias = categorias;
    }
    get categorias(){
        return this.#categorias;
    }

    obterCategoriaPornome(nome){
        //programação funcional
        return this.#categorias.find((categoria) => categoria.nome == nome);
    }

    obterTotal(){
        //redução de dados com reduce
        return this.#categorias.reduce((total, categoria) => total + categoria.valor, 0);
    }
}