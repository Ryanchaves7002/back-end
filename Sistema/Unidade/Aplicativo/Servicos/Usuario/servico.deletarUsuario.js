import {DeletarUsuario} from "../../../Centro/Entidades/entidade.usuario";
class DeletarUsuario{
    constructor(RepositorioUsuario){
        this.repositorio = RepositorioUsuario;
    }
    async executar(id){
        try{
            await this.repositorio.deletar(id);
            return {mensagem: "Usuário deletado com sucesso"};
        }catch(error){
            throw new Error("Erro ao deletar usuário:" + error.message);
        }
    }
}
module.exports=DeletarUsuario;
