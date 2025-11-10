import{AtualizarUsuario} from "../../../Centro/Entidades/entidade.usuario";

class AtualizarUsuario{
    constructor(RepositorioUsuario){
        this.repositorio = RepositorioUsuario;
    }
    async executar(id, dados){
        try{
            const usuarioAtualizado = await this.repositorio.atualizar(id, dados);
            return usuarioAtualizado;
        }catch(error){
            throw new Error("Erro ao atualizar usuário:" + error.message);
        }
    }
}
module.exports=AtualizarUsuario;