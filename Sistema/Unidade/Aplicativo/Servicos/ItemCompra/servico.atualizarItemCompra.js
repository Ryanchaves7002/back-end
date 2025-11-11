import {AtualizarItemCompra} from "../../../Centro/Entidades/entidade.itemcompra";

class AtualizarItemCompra {
    constructor(Repositorio) {
        this.RepositorioItemCompra = Repositorio || AtualizarItemCompra;
    }

    async executar(idItemCompra, dadosParaAtualizar) {
        // Usado para atualizações parciais (PATCH), mais comum em itens que ainda estão no carrinho
        const item = await this.RepositorioItemCompra.buscarPorId(idItemCompra);
        
        if (!item) {
            throw new Error(`Item de compra com ID ${idItemCompra} não encontrado.`);
        }

        let atualizacaoRealizada = false;

        // O campo mais comum de atualização é a quantidade
        if (dadosParaAtualizar.quantidade !== undefined) {
            if (dadosParaAtualizar.quantidade <= 0) {
                 // Se for zero ou negativo, o serviço de deletar deve ser chamado
                 throw new Error("Quantidade inválida. Use o serviço de deletar para remover o item.");
            }
            item.quantidade = dadosParaAtualizar.quantidade;
            atualizacaoRealizada = true;
        }

        if (!atualizacaoRealizada) {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioItemCompra.salvar(item); 
        return resultado;
    }
}

export default AtualizarItemCompra;