import { CriarItemCompra } from "../../../Centro/Entidades/entidade.itemcompra";

class CriarItemCompra {
    constructor(Repositorio) {
        this.RepositorioItemCompra = Repositorio || CriarItemCompra;
    }

    async executar(dadosItem) {
        // Validação: Garantir que os IDs necessários foram fornecidos
        if (!dadosItem.compraId || !dadosItem.produtoId || !dadosItem.quantidade || dadosItem.quantidade <= 0) {
            throw new Error("Dados de item de compra incompletos ou inválidos.");
        }

        const novoItem = new ItemCompra({
            id: Date.now().toString(),
            compraId: dadosItem.compraId, // ID da Compra à qual este item pertence
            produtoId: dadosItem.produtoId,
            nomeProduto: dadosItem.nomeProduto, // O nome do produto no momento da compra (para histórico)
            precoUnitario: dadosItem.precoUnitario, // O preço no momento da compra (imutável)
            quantidade: dadosItem.quantidade,
            // ... outros campos
        });

        const resultado = await this.RepositorioItemCompra.adicionar(novoItem);
        return resultado;
    }
}

module.exports = CriarItemCompra;