import {CriarItemCompra} from '../Aplicativo/Servicos/Item/servico.criarItemCompra';
import {RepositorioMemoriaItemCompra} from '../Contratos/contrato.repositorioItemCompra';
import {DeletarItemCompra} from '../Aplicativo/Servicos/Item/servico.deletarItemCompra';
import {AtualizarItemCompra} from '../Aplicativo/Servicos/Item/servico.atualizarItemCompra';
import {AlterarItemCompra} from '../Aplicativo/Servicos/Item/servico.alterarItemCompra';

class ControleItemCompra {
    constructor() {
        this.repositorio = new RepositorioMemoriaItemCompra();
        this.criarItemCompra = new CriarItemCompra(this.repositorio);
        this.deletarItemCompra = new DeletarItemCompra(this.repositorio);
        this.atualizarItemCompra = new AtualizarItemCompra(this.repositorio);
        this.alterarItemCompra = new AlterarItemCompra(this.repositorio);
    }
    async atualizar(req) {
        try {
            await this.atualizarItemCompra.executar(req);
            console.log('ItemCompra atualizado com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar ItemCompra:', error);
        }
    }
    async alterar(req) {
        try {
            await this.alterarItemCompra.executar(req);
            console.log('ItemCompra alterado com sucesso');
        } catch (error) {
            console.error('Erro ao alterar ItemCompra:', error);
        }
    }
    async deletar(req) {
        try {
            await this.deletarItemCompra.executar(req);
            console.log('ItemCompra deletado com sucesso');
        } catch (error) {
            console.error('Erro ao deletar ItemCompra:', error);
        }
    }
    async criar(req) {
        try {
            const itemCompra = await this.criarItemCompra.executar(req);
            console.log('ItemCompra criado com sucesso:', itemCompra);
        } catch (error) {
            console.error('Erro ao criar ItemCompra:', error);
        }
    }
}
module.exports = ControleItemCompra;