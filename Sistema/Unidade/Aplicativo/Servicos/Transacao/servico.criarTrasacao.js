import { CriarTransacao } from "../../../Centro/Entidades/entidade.transacao";


class CriarTransacao {
    constructor(Repositorio) {
        this.RepositorioTransacao = Repositorio || CriarTransacao;
    }

    async executar(dadosTransacao) {
        // Validação: Checar se o valor é positivo e se a compraId existe
        if (!dadosTransacao.valor || dadosTransacao.valor <= 0) {
            throw new Error("O valor da transação deve ser positivo.");
        }
        if (!dadosTransacao.compraId) {
            throw new Error("Toda transação deve estar associada a uma 'compraId'.");
        }

        const novaTransacao = new Transacao({
            id: Date.now().toString(),
            compraId: dadosTransacao.compraId,
            metodoPagamento: dadosTransacao.metodoPagamento, // Ex: 'Cartao', 'Boleto'
            valor: dadosTransacao.valor,
            status: "Pendente", 
            dataCriacao: new Date(),
            gatewayId: dadosTransacao.gatewayId, // ID da transação no gateway de pagamento
            // ... outros campos
        });

        const resultado = await this.RepositorioTransacao.adicionar(novaTransacao);
        return resultado;
    }
}

module.exports = CriarTransacao;