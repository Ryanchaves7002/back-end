import{RepositorioMemoriaProduto} from "../Contratos/contrato.repositorioProduto";
import{CriarProduto} from"../Aplicativo/Servicos/Produto/servico.criarProduto";
import{DeletarProduto} from"../Aplicativo/Servicos/Produto/servico.deletarProduto";
import{AtualizarProduto} from"../Aplicativo/Servicos/Produto/servico.atualizarProduto";
import{AlterarProduto} from"../Aplicativo/Servicos/Produto/servico.alterarProduto";

class ControleProduto{
    constructor(){
        this.repositorio = new RepositorioMemoriaProduto();
        this.criarProduto = new CriarProduto(this.repositorio);
        this.deletarProduto = new DeletarProduto(this.repositorio);
        this.atualizarProduto = new AtualizarProduto(this.repositorio);
        this.alterarProduto = new AlterarProduto(this.repositorio);
    }
    async atualizar (req){
        try{
            await this.atualizarProduto.executar(req);
            console.log("Produto atualizado com sucesso");
        }catch(error){
            console.error("Erro ao atualizar produto:",error);
        }
    }
    async alterar (req){
        try{
            await this.alterarProduto.executar(req);
            console.log("Produto alterado com sucesso");
        }catch(error){
            console.error("Erro ao alterar produto:",error);
        }
    }
    async criar(req){
        try{
            const produto = await this.criarProduto.executar(req);
            console.log("Produto criado com sucesso:",produto);
        }catch(error){
            console.error("Erro ao criar produto:",error);
        }
    }
    async deletar(req){
        try{
            await this.deletarProduto.executar(req);
            console.log("Produto deletado com sucesso");
        }catch(error){
            console.error("Erro ao deletar produto:",error);
        }
    }
}
module.exports=ControleProduto;