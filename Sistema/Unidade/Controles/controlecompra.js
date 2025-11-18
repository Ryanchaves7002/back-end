import {CriarCompra} from '../Aplicativo/Servicos/Compra/servico.criarCompra';
import {RepositorioMemoriaCompra} from '../Contratos/contrato.repositorioCompra';
import {DeletarCompra} from '../Aplicativo/Servicos/Compra/servico.deletarCompra';
import {AtualizarCompra} from '../Aplicativo/Servicos/Compra/servico.atualizarCompra';
import {AlterarCompra} from '../Aplicativo/Servicos/Compra/servico.alterarCompra';

class ControleCompra {
    constructor() {
        this.repositorio = new RepositorioMemoriaCompra();
        this.criarCompra = new CriarCompra(this.repositorio);
        this.deletarCompra = new DeletarCompra(this.repositorio);
        this.atualizarCompra = new AtualizarCompra(this.repositorio);
        this.alterarCompra = new AlterarCompra(this.repositorio);
    }
    async atualizar(req) {
        try {
            await this.atualizarCompra.executar(req);
            console.log('Compra atualizada com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar compra:', error);
        }
    }
    async alterar(req) {
        try {
            await this.alterarCompra.executar(req);
            console.log('Compra alterada com sucesso');
        } catch (error) {
            console.error('Erro ao alterar compra:', error);
        }
    }
    async deletar(req) {
        try {
            await this.deletarCompra.executar(req);
            console.log('Compra deletada com sucesso');
        } catch (error) {
            console.error('Erro ao deletar compra:', error);
        }
    }
    async criar(req) {
        try {
            const compra = await this.criarCompra.executar(req);
            console.log('Compra criada com sucesso:', compra);
        } catch (error) {
            console.error('Erro ao criar compra:', error);
        }
    }
}
module.exports = ControleCompra;