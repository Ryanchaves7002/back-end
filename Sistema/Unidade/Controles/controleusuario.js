import { RepositorioMemoriaUsuario } from '../../Contratos/contrato.repositorioUsuario';
import { CriarUsuario } from '../Aplicativo/Servicos/Usuario/servico.criarUsuario';


class ControleUsuario {
    constructor() {
        this.criarUsuario = new CriarUsuario(RepositorioMemoriaUsuario);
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