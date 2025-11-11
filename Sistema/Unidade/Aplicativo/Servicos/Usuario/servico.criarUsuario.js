import {Usuario} from "../../../Centro/Entidades/entidade.usuario";

class CriarUsuario{
    constructor(RepositorioUsuario){
        this.RepositorioUsuario = RepositorioUsuario;
    }
    async executar(dadosUsuario){
        const usuarioExistente = await this.RepositorioUsuario.buscarPorEmail(dadosUsuario.email);
        if(usuarioExistente){
            throw new Error("Usuário com este email já existe.");
        }
    }

}
const Usuario = new Usuario({
    id: Date.now().toString(),
    nome: "",
    email: "",
    senha: "",
    telefone: "",
    endereco: ""
});

const Repositorio = new RepositorioUsuario(Usuario);


module.exports = CriarUsuario;