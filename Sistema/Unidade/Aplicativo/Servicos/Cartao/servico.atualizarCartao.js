import { AtualizarCartao } from "../../../Centro/Entidades/entidade.cartao";

class AtualizarCartao {
    constructor(Repositorio) {
        this.RepositorioCartao = Repositorio || RepositorioCartao;
    }

    async executar(idCartao, dadosParaAtualizar, usuarioQueAtualizaId) {
        // Usado para atualizações parciais (PATCH)
        const cartao = await this.RepositorioCartao.buscarPorId(idCartao);
        
        if (!cartao) {
            throw new Error(`Cartão com ID ${idCartao} não encontrado.`);
        }

        // Regra de Negócio: Apenas o usuário dono pode atualizar
        if (cartao.usuarioId !== usuarioQueAtualizaId) {
            throw new Error("Ação não autorizada. Este cartão não pertence a este usuário.");
        }

        let atualizacaoRealizada = false;

        // Atualizar data de validade (um dos campos mais comuns de atualização)
        if (dadosParaAtualizar.validade !== undefined) {
            cartao.validade = dadosParaAtualizar.validade;
            atualizacaoRealizada = true;
        }

        // Atualizar nome do titular
        if (dadosParaAtualizar.nomeTitular !== undefined) {
            cartao.nomeTitular = dadosParaAtualizar.nomeTitular;
            atualizacaoRealizada = true;
        }

        if (!atualizacaoRealizada) {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioCartao.salvar(cartao); 
        return resultado;
    }
}

module.exports = AtualizarCartao;