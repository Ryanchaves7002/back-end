import{RepositorioMemoriaLivro} from"../contrato.repositorioLivro";
import{CriarLivro} from"../Aplicativo/Servicos/Livro/servico.criarLivro";

class ControleLivro{
    constructor(){
        this.repositorio = new RepositorioMemoriaLivro();
        this.criarLivro = new CriarLivro(this.repositorio);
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