import {AlterarItemCompra} from "../../../Centro/Entidades/entidade.itemcompra";


class AlterarItemCompra {
    constructor(Repositorio) {
        this.RepositorioItemCompra = Repositorio || RepositorioItemCompra;
    }

    async executar(idItemCompra, novosDados) {
        // Substituição completa do registro (PUT)
        const itemExistente = await this.RepositorioItemCompra.buscarPorId(idItemCompra);
        
        if (!itemExistente) {
            throw new Error(`Item de compra com ID ${idItemCompra} não encontrado para alteração.`);
        }

        // Cria uma nova entidade ItemCompra com os novos dados, mantendo o ID
        const itemAlterado = new ItemCompra({
            id: idItemCompra, // Mantém o ID existente
            compraId: novosDados.compraId,
            produtoId: novosDados.produtoId,
            nomeProduto: novosDados.nomeProduto,
            precoUnitario: novosDados.precoUnitario,
            quantidade: novosDados.quantidade,
            // Certifique-se de incluir *todos* os campos da entidade
        });

        const resultado = await this.RepositorioItemCompra.substituir(itemAlterado);
        return resultado;
    }
}

module.exports = AlterarItemCompra;