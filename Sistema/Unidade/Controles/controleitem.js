import {CriarItem} from '../Aplicativo/Servicos/Item/servico.criarItem';
import {RepositorioMemoriaItem} from '../Contratos/contrato.repositorioItem';
import {DeletarItem} from '../Aplicativo/Servicos/Item/servico.deletarItem';
import {AtualizarItem} from '../Aplicativo/Servicos/Item/servico.atualizarItem';
import {AlterarItem} from '../Aplicativo/Servicos/Item/servico.alterarItem';

class ControleItem {
    constructor() {
        this.repositorio = new RepositorioMemoriaItem();
        this.criarItem = new CriarItem(this.repositorio);
        this.deletarItem = new DeletarItem(this.repositorio);
        this.atualizarItem = new AtualizarItem(this.repositorio);
        this.alterarItem = new AlterarItem(this.repositorio);
    }
    async atualizar(req) {
        try {
            await this.atualizarItem.executar(req);
            console.log('Item atualizado com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar item:', error);
        }
    }
    async alterar(req) {
        try {
            await this.alterarItem.executar(req);
            console.log('Item alterado com sucesso');
        } catch (error) {
            console.error('Erro ao alterar item:', error);
        }
    }
    async deletar(req) {
        try {
            await this.deletarItem.executar(req);
            console.log('Item deletado com sucesso');
        } catch (error) {
            console.error('Erro ao deletar item:', error);
        }
    }
    async criar(req) {
        try {
            const item = await this.criarItem.executar(req);
            console.log('Item criado com sucesso:', item);
        } catch (error) {
            console.error('Erro ao criar item:', error);
        }
    }
}
module.exports = ControleItem;