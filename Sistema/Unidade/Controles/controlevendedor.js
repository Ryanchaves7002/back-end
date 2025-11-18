import {CriarVendedor} from '../Aplicativo/Servicos/Vendedor/servico.criarVendedor';
import {RepositorioMemoriaVendedor} from '../Contratos/contrato.repositorioVendedor';
import {DeletarVendedor} from '../Aplicativo/Servicos/Vendedor/servico.deletarVendedor';
import {AtualizarVendedor} from '../Aplicativo/Servicos/Vendedor/servico.atualizarVendedor';
import {AlterarVendedor} from '../Aplicativo/Servicos/Vendedor/servico.alterarVendedor';

class ControleVendedor {
    constructor() {
        this.repositorio = new RepositorioMemoriaVendedor();
        this.criarVendedor = new CriarVendedor(this.repositorio);
        this.deletarVendedor = new DeletarVendedor(this.repositorio);
        this.atualizarVendedor = new AtualizarVendedor(this.repositorio);
        this.alterarVendedor = new AlterarVendedor(this.repositorio);
    }
    async atualizar(req ) {
        try {
            await this.atualizarVendedor.executar(req);
            console.log('Vendedor atualizado com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar vendedor:', error);
        }
    }
    async alterar(req) {
        try {
            await this.alterarVendedor.executar(req);
            console.log('Vendedor alterado com sucesso');
        } catch (error) {
            console.error('Erro ao alterar vendedor:', error);
        }
    }
    async deletar(req) {
        try {
            await this.deletarVendedor.executar(req);
            console.log('Vendedor deletado com sucesso');
        } catch (error) {
            console.error('Erro ao deletar vendedor:', error);
        }
    }
    async criar(req) {
        try {
            const vendedor = await this.criarVendedor.executar(req);
            console.log('Vendedor criado com sucesso:', vendedor);
        } catch (error) {
            console.error('Erro ao criar vendedor:', error);
        }
    }
}
module.exports = ControleVendedor;