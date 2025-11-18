import {CriarDocumento} from '../Aplicativo/Servicos/Documento/servico.criarDocumento';
import {RepositorioMemoriaDocumento} from '../Contratos/contrato.repositorioDocumento';
import {DeletarDocumento} from '../Aplicativo/Servicos/Documento/servico.deletarDocumento';
import {AtualizarDocumento} from '../Aplicativo/Servicos/Documento/servico.atualizarDocumento';
import {AlterarDocumento} from '../Aplicativo/Servicos/Documento/servico.alterarDocumento';

class ControleDocumento {
    constructor() {
        this.repositorio = new RepositorioMemoriaDocumento();
        this.criarDocumento = new CriarDocumento(this.repositorio);
        this.deletarDocumento = new DeletarDocumento(this.repositorio);
        this.atualizarDocumento = new AtualizarDocumento(this.repositorio);
        this.alterarDocumento = new AlterarDocumento(this.repositorio);
    }
    async atualizar(req) {
        try {
            await this.atualizarDocumento.executar(req);
            console.log('Documento atualizado com sucesso');
        } catch (error) {
            console.error('Erro ao atualizar documento:', error);
        }
    }
    async alterar(req) {
        try {
            await this.alterarDocumento.executar(req);
            console.log('Documento alterado com sucesso');
        } catch (error) {
            console.error('Erro ao alterar documento:', error);
        }
    }
    async deletar(req) {
        try {
            await this.deletarDocumento.executar(req);
            console.log('Documento deletado com sucesso');
        } catch (error) {
            console.error('Erro ao deletar documento:', error);
        }
    }

    async criar(req) {
        try {
            const documento = await this.criarDocumento.executar(req);
            console.log('Documento criado com sucesso:', documento);
        } catch (error) {
            console.error('Erro ao criar documento:', error);
        }
    }
}
module.exports = ControleDocumento;