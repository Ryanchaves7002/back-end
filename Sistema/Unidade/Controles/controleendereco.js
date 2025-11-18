import {CriarEndereco} from '../Aplicativo/Servicos/Endereco/servico.criarEndereco';
import {RepositorioMemoriaEndereco} from '../Contratos/contrato.repositorioEndereco';
import {DeletarEndereco} from '../Aplicativo/Servicos/Endereco/servico.deletarEndereco';
import {AtualizarEndereco} from '../Aplicativo/Servicos/Endereco/servico.atualizarEndereco';
import {AlterarEndereco} from '../Aplicativo/Servicos/Endereco/servico.alterarEndereco';

class ControleEndereco {
    constructor() {
        this.repositorio = new RepositorioMemoriaEndereco();
        this.criarEndereco = new CriarEndereco(this.repositorio);
        this.deletarEndereco = new DeletarEndereco(this.repositorio);
        this.atualizarEndereco = new AtualizarEndereco(this.repositorio);
        this.alterarEndereco = new AlterarEndereco(this.repositorio);
    }
    async atualizar(req) {
        try {
            await this.atualizarEndereco.executar(req);
            console.log('Endereço atualizado com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar endereço:', error);
        }
    }
    async alterar(req) {
        try {
            await this.alterarEndereco.executar(req);
            console.log('Endereço alterado com sucesso');
        } catch (error) {
            console.error('Erro ao alterar endereço:', error);
        }
    }
    async deletar(req) {
        try {
            await this.deletarEndereco.executar(req);
            console.log('Endereço deletado com sucesso');
        } catch (error) {
            console.error('Erro ao deletar endereço:', error);
        }
    }
    async criar(req) {
        try {
            const endereco = await this.criarEndereco.executar(req);
            console.log('Endereço criado com sucesso:', endereco);
        } catch (error) {
            console.error('Erro ao criar endereço:', error);
        }
    }
}
module.exports = ControleEndereco