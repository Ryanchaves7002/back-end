import { AlterarTransacao } from "../../../Centro/Entidades/entidade.transacao";


class AlterarTransacao {
    constructor(Repositorio) {
        this.RepositorioTransacao = Repositorio || AlterarTransacao;
    }

    async executar(idTransacao, novosDados) {
        // Substituição completa do registro (PUT)
        const transacaoExistente = await this.RepositorioTransacao.buscarPorId(idTransacao);
        
        if (!transacaoExistente) {
            throw new Error(`Transação com ID ${idTransacao} não encontrada para alteração.`);
        }

        // Cria uma nova entidade Transacao com os novos dados, mantendo o ID
        const transacaoAlterada = new Transacao({
            id: idTransacao, // Mantém o ID existente
            compraId: novosDados.compraId,
            metodoPagamento: novosDados.metodoPagamento,
            valor: novosDados.valor,
            status: novosDados.status,
            dataCriacao: transacaoExistente.dataCriacao, // Normalmente, a data de criação é imutável
            gatewayId: novosDados.gatewayId,
            // Certifique-se de incluir *todos* os campos da entidade
        });

        const resultado = await this.RepositorioTransacao.substituir(transacaoAlterada);
        return resultado;
    }
}

module.exports = AlterarTransacao;