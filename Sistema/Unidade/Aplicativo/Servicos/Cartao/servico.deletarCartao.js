const RepositorioCartao = require('../Repositorio/RepositorioCartao');

class DeletarCartao {
    constructor(Repositorio) {
        this.RepositorioCartao = Repositorio || RepositorioCartao;
    }

    async executar(idCartao, usuarioQueDeletaId) {
        const cartao = await this.RepositorioCartao.buscarPorId(idCartao);
        
        if (!cartao) {
            throw new Error(`Cartão com ID ${idCartao} não encontrado.`);
        }
        
        // Regra de Negócio: Apenas o usuário dono pode deletar
        if (cartao.usuarioId !== usuarioQueDeletaId) {
            throw new Error("Ação não autorizada. Este cartão não pertence a este usuário.");
        }
        
        // **IMPORTANTE:** Chamar o gateway para descadastrar o token, se necessário.
        // await GatewayPagamento.removerToken(cartao.token);

        await this.RepositorioCartao.deletar(idCartao);
        return { mensagem: `Cartão final ${cartao.ultimosQuatroDigitos} deletado com sucesso.` };
    }
}

module.exports = DeletarCartao;