import{RepositorioMemoriaProduto} from "../Contratos/contrato.repositorioProduto";
import{CriarProduto} from"../Aplicativo/Servicos/Produto/servico.criarProduto";

class ControleProduto{
    constructor(){
        this.repositorio = new RepositorioMemoriaProduto();
        this.criarProduto = new CriarProduto(this.repositorio);
    }
    async criar(req){
        try{
            const produto = await this.criarProduto.executar(req);
            console.log("Produto criado com sucesso:",produto);
        }catch(error){
            console.error("Erro ao criar produto:",error);
        }
    }
}
module.exports=ControleProduto;