import { AlterarCartao } from "../../../Centro/Entidades/entidade.cartao";

class AlterarCartao {
    constructor(Repositorio) {
        this.RepositorioCartao = Repositorio || RepositorioCartao;
    }

    async executar(idCartao, novosDados, usuarioQueAlteraId) {
        // Substituição completa do registro (PUT)
        const cartaoExistente = await this.RepositorioCartao.buscarPorId(idCartao);
        
        if (!cartaoExistente) {
            throw new Error(`Cartão com ID ${idCartao} não encontrado para alteração.`);
        }
        
        // Regra de Negócio: Apenas o usuário dono pode alterar
        if (cartaoExistente.usuarioId !== usuarioQueAlteraId) {
            throw new Error("Ação não autorizada. Este cartão não pertence a este usuário.");
        }

        // Cria uma nova entidade Cartao com os novos dados, mantendo o ID
        const cartaoAlterado = new Cartao({
            id: idCartao, // Mantém o ID existente
            usuarioId: cartaoExistente.usuarioId, // Preserva o dono
            token: novosDados.token,
            ultimosQuatroDigitos: novosDados.ultimosQuatroDigitos,
            bandeira: novosDados.bandeira,
            validade: novosDados.validade,
            nomeTitular: novosDados.nomeTitular,
            // Certifique-se de incluir *todos* os campos da entidade
        });

        const resultado = await this.RepositorioCartao.substituir(cartaoAlterado);
        return resultado;
    }
}

module.exports = AlterarCartao;