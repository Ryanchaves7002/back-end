import { AtualizarTransacao } from "../../../Centro/Entidades/entidade.transacao";

class AtualizarTransacao {
    constructor(Repositorio) {
        this.RepositorioTransacao = Repositorio || RepositorioTransacao;
    }

    async executar(idTransacao, dadosParaAtualizar) {
        // Usado para atualizações parciais (PATCH), geralmente para mudar o status
        const transacao = await this.RepositorioTransacao.buscarPorId(idTransacao);
        
        if (!transacao) {
            throw new Error(`Transação com ID ${idTransacao} não encontrada.`);
        }

        let atualizacaoRealizada = false;

        // Atualizar status
        if (dadosParaAtualizar.status !== undefined) {
            transacao.status = dadosParaAtualizar.status;
            atualizacaoRealizada = true;
        }

        // Atualizar ID do gateway (se a transação for retentada, por exemplo)
        if (dadosParaAtualizar.gatewayId !== undefined) {
            transacao.gatewayId = dadosParaAtualizar.gatewayId;
            atualizacaoRealizada = true;
        }

        if (!atualizacaoRealizada) {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioTransacao.salvar(transacao); 
        return resultado;
    }
}

module.exports = AtualizarTransacao;