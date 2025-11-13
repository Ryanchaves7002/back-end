import { RepositorioMemoriaUsuario } from '../Contratos/contrato.repositorioUsuario';
import { CriarUsuario } from '../Aplicativo/Servicos/Usuario/servico.criarUsuario';
import {DeletarUsuario} from "../Aplicativo/Servicos/Usuario/servico.deletarUsuario";
import {AtualizarUsuario} from "../Aplicativo/Servicos/Usuario/servico.atualizarUsuario";
import {AlterarUsuario} from "../Aplicativo/Servicos/Usuario/servico.alterarUsuario";

class ControleUsuario {
    constructor() {
        this.criarUsuario = new CriarUsuario(RepositorioMemoriaUsuario);
        this.deletarUsuario = new DeletarUsuario(RepositorioMemoriaUsuario);
        this.atualizarUsuario = new AtualizarUsuario(RepositorioMemoriaUsuario);
        this.alterarUsuario = new AlterarUsuario(RepositorioMemoriaUsuario);
    }
    async alterar (req){
        try {
            await this.alterarUsuario.executar(req);
            console.log('Usuário alterado com sucesso');
        } catch (error) {
            console.error('Erro ao alterar usuário:', error.message);
        }
    }
    async atualizar(req) {
        try {
            await this.atualizarUsuario.executar(req);
            console.log('Usuário atualizado com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar usuário:', error.message);
        }
    }
    async deletar(req) {
        try {
            await this.deletarUsuario.executar(req);
            console.log('Usuário deletado com sucesso');
        } catch (error) {
            console.error('Erro ao deletar usuário:', error.message);
        }
    }
    async criar(req) {
        try {
            const usuario = await this.criarUsuario.executar(req);
            console.log('Usuário criado com sucesso:', usuario);
        } catch (error) {
            console.error('Erro ao criar usuário:', error.message);
        }
    }
}
module.exports = ControleUsuario;