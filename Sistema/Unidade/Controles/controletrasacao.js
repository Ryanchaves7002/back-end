import {CriarTransação} from '../Aplicativo/Servicos/Transacao/servico.criarTrasacao';
import {RepositorioMemoriaTransacao} from '../Contratos/contrato.repositorioTransacao';
import {DeletarTransação} from '../Aplicativo/Servicos/Transacao/servico.deletarTransacao';
import {AtualizarTransação} from '../Aplicativo/Servicos/Transacao/servico.atualizarTransacao';
import {AlterarTransação} from '../Aplicativo/Servicos/Transacao/servico.alterarTransacao';

class ControleTransacao {
    constructor() {
        this.repositorio = new RepositorioMemoriaTransacao();
        this.criarTransacao = new CriarTransação(this.repositorio);
        this.deletarTransacao = new DeletarTransação(this.repositorio);
        this.atualizarTransacao = new AtualizarTransação(this.repositorio);
        this.alterarTransacao = new AlterarTransação(this.repositorio);
    }
    async atualizar(req) {
        try {
            await this.atualizarTransacao.executar(req);
            console.log('Transação atualizada com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar transação:', error);
        }
    }
    async alterar(req) {
        try {
            await this.alterarTransacao.executar(req);
            console.log('Transação alterada com sucesso');
        } catch (error) {
            console.error('Erro ao alterar transação:', error);
        }
    }
    async deletar(req) {
        try {
            await this.deletarTransacao.executar(req);
            console.log('Transação deletada com sucesso');
        } catch (error) {
            console.error('Erro ao deletar transação:', error);
        }
    }
    async criar(req) {
        try {
            const transacao = await this.criarTransacao.executar(req);
            console.log('Transação criada com sucesso:', transacao);
        } catch (error) {
            console.error('Erro ao criar transação:', error);
        }
    }
}
module.exports = ControleTransacao; 