import{CriarCartao} from '../Aplicativo/Servicos/Cartao/servico.criarCartao';
import{RepositorioMemoriaCartao} from '../Contratos/contrato.repositorioCartao';
import{DeletarCartao} from '../Aplicativo/Servicos/Cartao/servico.deletarCartao';
import{AtualizarCartao} from '../Aplicativo/Servicos/Cartao/servico.atualizarCartao';
import{AlterarCartao} from '../Aplicativo/Servicos/Cartao/servico.alterarCartao';

class ControleCartao {
    constructor() {
        this.repositorio = new RepositorioMemoriaCartao();
        this.criarCartao = new CriarCartao(this.repositorio);
        this.deletarCartao = new DeletarCartao(this.repositorio);
        this.atualizarCartao = new AtualizarCartao(this.repositorio);
        this.alterarCartao = new AlterarCartao(this.repositorio);
    }
    async atualizar(req) {
        try {
            await this.atualizarCartao.executar(req);
            console.log('Cartão atualizado com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar cartão:', error);
        }
    }
    async alterar(req) {
        try {
            await this.alterarCartao.executar(req);
            console.log('Cartão alterado com sucesso');
        } catch (error) {
            console.error('Erro ao alterar cartão:', error);
        }
    }
    async deletar(req) {
        try {
            await this.deletarCartao.executar(req);
            console.log('Cartão deletado com sucesso');
        } catch (error) {
            console.error('Erro ao deletar cartão:', error);
        }
    }
    async criar(req) {
        try {
            const cartao = await this.criarCartao.executar(req);
            console.log('Cartão criado com sucesso:', cartao);
        } catch (error) {
            console.error('Erro ao criar cartão:', error);
        } 
    }
}
module.exports = ControleCartao;