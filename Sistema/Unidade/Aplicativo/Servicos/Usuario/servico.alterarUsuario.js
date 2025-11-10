import {AlterarUsuario} from "../../../Centro/Entidades/entidade.usuario";
class AlterarUsuario{
    constructor(RepositorioUsuario){
        this.repositorio = RepositorioUsuario;
    }
    async executar(id, dados){
        try{
            const usuarioAlterado = await this.repositorio.alterar(id, dados);
            return usuarioAlterado;
        }catch(error){
            throw new Error("Erro ao alterar usuário:" + error.message);
        }
    }
}
module.exports=AlterarUsuario;
