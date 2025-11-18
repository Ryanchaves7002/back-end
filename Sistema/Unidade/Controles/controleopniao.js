import {Criaropniao} from '../Aplicativo/Servicos/Opiniao/servico.criarOpniao';
import {RepositorioMemoriaOpniao} from '../Contratos/contrato.repositorioOpniao';
import {Deletaropniao} from '../Aplicativo/Servicos/Opiniao/servico.deletarOpniao';
import {Atualizaropniao} from '../Aplicativo/Servicos/Opiniao/servico.atualizarOpniao';
import {Alteraropniao} from '../Aplicativo/Servicos/Opiniao/servico.alterarOpniao';

class ControleOpniao {
    constructor() {
        this.repositorio = new RepositorioMemoriaOpniao();
        this.criaropniao = new Criaropniao(this.repositorio);
        this.deletaropniao = new Deletaropniao(this.repositorio);
        this.atualizaropniao = new Atualizaropniao(this.repositorio);
        this.alteraropniao = new Alteraropniao(this.repositorio);
    }
    async atualizar(req) {
        try {
            await this.atualizaropniao.executar(req);
            console.log('Opniao atualizada com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar opniao:', error);
        }
    }
    async alterar(req) {
        try {
            await this.alteraropniao.executar(req);
            console.log('Opniao alterada com sucesso');
        } catch (error) {
            console.error('Erro ao alterar opniao:', error);
        }
    }
    async deletar(req) {
        try {
            await this.deletaropniao.executar(req);
            console.log('Opniao deletada com sucesso');
        } catch (error) {
            console.error('Erro ao deletar opniao:', error);
        }
    }
    async criar(req) {
        try {
            const opniao = await this.criaropniao.executar(req);
            console.log('Opniao criada com sucesso:', opniao);
        } catch (error) {
            console.error('Erro ao criar opniao:', error);
        }
    }
}
module.exports = ControleOpniao;