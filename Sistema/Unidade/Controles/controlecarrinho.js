import {CriarCarrinho} from '../Aplicativo/Servicos/Carrinho/servico.criar.Carrinho';
import {RepositorioMemoriaCarrinho} from '../Contratos/contrato.repositorioCarrinho';
import {DeletarCarrinho} from '../Aplicativo/Servicos/Carrinho/servico.deletar.Carrinho';
import {AtualizarCarrinho} from '../Aplicativo/Servicos/Carrinho/servico.atualizar.Carrinho';
import {AlterarCarrinho} from '../Aplicativo/Servicos/Carrinho/servico.alterar.Carrinho';

class ControleCarrinho {
    constructor() {
        this.repositorio = new RepositorioMemoriaCarrinho();
        this.criarCarrinho = new CriarCarrinho(this.repositorio);
        this.deletarCarrinho = new DeletarCarrinho(this.repositorio);
        this.atualizarCarrinho = new AtualizarCarrinho(this.repositorio);
        this.alterarCarrinho = new AlterarCarrinho(this.repositorio);
    }
    async atualizar(req) {
        try {
            await this.atualizarCarrinho.executar(req);
            console.log('Carrinho atualizado com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar carrinho:', error);
        }
    }
    async alterar(req) {
        try {
            await this.alterarCarrinho.executar(req);
            console.log('Carrinho alterado com sucesso');
        } catch (error) {
            console.error('Erro ao alterar carrinho:', error);
        }
    }
    async deletar(req) {
        try {
            await this.deletarCarrinho.executar(req);
            console.log('Carrinho deletado com sucesso');
        } catch (error) {
            console.error('Erro ao deletar carrinho:', error);
        }
    }
    async criar(req) {
        try {
            const carrinho = await this.criarCarrinho.executar(req);
            console.log('Carrinho criado com sucesso:', carrinho);
        } catch (error) {
            console.error('Erro ao criar carrinho:', error);
        }
    }
}
module.exports = ControleCarrinho;