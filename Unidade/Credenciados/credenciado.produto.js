class RepositorioMemoriaProduto extends RepositorioProduto {
    constructor(produtoProps) {
        this.produtosId = produtoProps.produtosId;
    }
    async salvar(produtoProps) {
        this.produtos.push(produtoProps);
    }
    deletar(produtoProps) {
        
    }
    atualizar(produtoProps) {

    }
    listar() {
        
    }
}