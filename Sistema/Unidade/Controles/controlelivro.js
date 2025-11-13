import{RepositorioMemoriaLivro} from"../contrato.repositorioLivro";
import{CriarLivro} from"../Aplicativo/Servicos/Livro/servico.criarLivro";
import{DeletarLivro} from"../Aplicativo/Servicos/Livro/servico.deletarLivro";
import{AtualizarLivro} from"../Aplicativo/Servicos/Livro/servico.atualizarLivro";
import{AlterarLivro} from"../Aplicativo/Servicos/Livro/servico.alterarLivro";       

class ControleLivro{
    constructor(){
        this.repositorio = new RepositorioMemoriaLivro();
        this.criarLivro = new CriarLivro(this.repositorio);
        this.deletarLivro = new DeletarLivro(this.repositorio);
        this.atualizarLivro = new AtualizarLivro(this.repositorio);
        this.alterarLivro = new AlterarLivro(this.repositorio);
    }
    async atualizar (req){
        try{
            await this.atualizarLivro.executar(req);
            console.log("Livro atualizado com sucesso");
        }catch(error){
            console.error("Erro ao atualizar livro:",error);
        }
    }
    async alterar (req){
        try{
            await this.alterarLivro.executar(req);
            console.log("Livro alterado com sucesso");
        }catch(error){
            console.error("Erro ao alterar livro:",error);
        }
    }
    async deletar(req){
        try{
            await this.deletarLivro.executar(req);
            console.log("Livro deletado com sucesso");
        }catch(error){
            console.error("Erro ao deletar livro:",error);
        }
    }
    async criar(req){
        try{
            const livro = await this.criarLivro.executar(req);
            console.log("Livro criado com sucesso:",livro);
        }catch(error){
            console.error("Erro ao criar livro:",error);
        }
    }
}
module.exports=ControleLivro;