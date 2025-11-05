
import {ContratoRepositorioUsuario} from "../Contratos/contrato.repositorioUsuario";

class RepositorioMemoriaUsuario extends ContratoRepositorioUsuario{

    constructor(usuarioProps) {
        this.usuariosId = usuarioProps.usuarioId;
        this.senha = usuarioProps.senha;
        this.telefone = usuarioProps.telefone;
        this.email = usuarioProps.email;
        this.datadenascimento = usuarioProps.datadenascimento;
        this.fotodeperfil = usuarioProps.fotodeperfil;
        this.datacadastro = usuarioProps.datacadastro;
        this.documentodousuario = usuarioProps.documentodousuario;
        this.tipodeusuario = usuarioProps.tipodeusuario;
        this.status = usuarioProps.status;
        this.usuarios = [];

    }
    async salvar(usuarioProps) {
        this.usuarios.push(usuarioProps);
        console.log("Usuário salvo com sucesso:", usuarioProps);

    }
    deletar(usuarioProps) {

    }
    alterar(usuarioProps) {

    }
    listar() {
        return this.usuarios;
    }
}
module.exports = RepositorioMemoriaUsuario;