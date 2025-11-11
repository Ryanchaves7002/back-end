import{ AtualizarItem} from "../../../Centro/Entidades/entidade.item";

class AtualizarItem {
    constructor(Repositorio) {
        this.RepositorioItem = Repositorio || RepositorioItem;
    }

    async executar(idItem, dadosParaAtualizar) {
        // Usado para atualizações parciais (PATCH)
        const item = await this.RepositorioItem.buscarPorId(idItem);
        
        if (!item) {
            throw new Error(`Item com ID ${idItem} não encontrado.`);
        }

        let atualizacaoRealizada = false;

        // Atualizar preço
        if (dadosParaAtualizar.preco !== undefined) {
            item.preco = dadosParaAtualizar.preco;
            atualizacaoRealizada = true;
        }

        // Atualizar estoque
        if (dadosParaAtualizar.estoque !== undefined) {
            item.estoque = dadosParaAtualizar.estoque;
            atualizacaoRealizada = true;
        }
        
        // Atualizar status de ativo
        if (dadosParaAtualizar.ativo !== undefined) {
            item.ativo = dadosParaAtualizar.ativo;
            atualizacaoRealizada = true;
        }

        if (!atualizacaoRealizada) {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioItem.salvar(item); 
        return resultado;
    }
}

module.exports = AtualizarItem;