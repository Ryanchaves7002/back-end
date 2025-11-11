import{ DeletarTransacao } from "../../../Centro/Entidades/entidade.repositorio";

class DeletarTransacao {
    constructor(Repositorio) {
        this.RepositorioTransacao = Repositorio || RepositorioTransacao;
    }

    async executar(idTransacao) {
        const transacao = await this.RepositorioTransacao.buscarPorId(idTransacao);
        
        if (!transacao) {
            throw new Error(`Transação com ID ${idTransacao} não encontrada.`);
        }
        
        // Regra de Negócio: Deletar/Cancelar/Estornar só se o status permitir
        if (transacao.status === 'Estornada' || transacao.status === 'Cancelada') {
            throw new Error(`A transação ${idTransacao} já está no status ${transacao.status}.`);
        }
        
        // *Lógica Externa Necessária:* Chamar o gateway de pagamento para estornar o valor
        // const estornoSucesso = await GatewayPagamento.executarEstorno(transacao.gatewayId, transacao.valor);

        transacao.status = 'Cancelada';
        await this.RepositorioTransacao.salvar(transacao);
        
        return { mensagem: `Transação ${idTransacao} cancelada/estornada com sucesso.` };
    }
}

module.exports = DeletarTransacao;