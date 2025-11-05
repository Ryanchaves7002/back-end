class ContratoRepositorioProduto{
    salvar(produtoProps){
        throw new Error("Método 'salvar()' não implementado.");
    }
    deletar(produtoProps){
    }
    alterar(produtoProps){
        
    }
    listar(){
        return this.produtos;
    }
}

module.exports = ContratoRepositorioProduto;