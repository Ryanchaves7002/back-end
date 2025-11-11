import {DeletarItemCompra} from '../../../Centro/Entidades/entidade.itemcompra';

class DeletarItemCompra {
    constructor(Repositorio) {
        this.RepositorioItemCompra = Repositorio || DeletarItemCompra;
    }

    async executar(idItemCompra) {
        const item = await this.RepositorioItemCompra.buscarPorId(idItemCompra);
        
        if (!item) {
            throw new Error(`Item de compra com ID ${idItemCompra} não encontrado.`);
        }
        
        // Regra de Negócio: Deletar itens de compra geralmente só é permitido
        // se a compra principal ainda estiver em um status de rascunho ou carrinho.
        // Se a compra já foi finalizada/paga, a remoção é feita via estorno/cancelamento.

        // Exemplo de verificação (requer acesso ao repositório de Compra):
        // const compra = await RepositorioCompra.buscarPorId(item.compraId);
        // if (compra.status !== 'Carrinho') {
        //     throw new Error("Não é possível deletar itens de compras finalizadas.");
        // }


        await this.RepositorioItemCompra.deletar(idItemCompra);
        return { mensagem: `Item ${item.nomeProduto} (ID: ${idItemCompra}) removido da compra.` };
    }
}

module.exports = DeletarItemCompra;