import {ContratoRepositorioProduto} from "../../Unidade/Contratos/contrato.repositorioProduto";

class RepositorioMemoriaProduto extends ContratoRepositorioProduto {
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