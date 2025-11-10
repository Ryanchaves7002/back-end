import { AtualizarCarrinho} from "../../../Centro/Entidades/entidade.carrinho";

class AtualizarCarrinho {
    constructor(Repositorio) {
        this.RepositorioCarrinho = Repositorio || RepositorioCarrinho;
    }

    async executar(idCarrinho, dadosParaAtualizar) {
        // A lógica de "Atualizar" geralmente lida com **mudanças parciais** (PATCH)
        const carrinho = await this.RepositorioCarrinho.buscarPorId(idCarrinho);
        
        if (!carrinho) {
            throw new Error(`Carrinho com ID ${idCarrinho} não encontrado.`);
        }

        // Exemplo: Atualizar apenas os itens do carrinho
        if (dadosParaAtualizar.itens !== undefined) {
            carrinho.itens = dadosParaAtualizar.itens;
        }

        // Aplica outras atualizações conforme necessário

        const resultado = await this.RepositorioCarrinho.salvar(carrinho); 
        return resultado;
    }
}

module.exports = AtualizarCarrinho;