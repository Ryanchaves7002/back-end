import { AlterarItem } from "../../../Centro/Entidades/entidade.item";


class AlterarItem {
    constructor(Repositorio) {
        this.RepositorioItem = Repositorio || RepositorioItem;
    }

    async executar(idItem, novosDados) {
        // Substituição completa do registro (PUT)
        const itemExistente = await this.RepositorioItem.buscarPorId(idItem);
        
        if (!itemExistente) {
            throw new Error(`Item com ID ${idItem} não encontrado para alteração.`);
        }

        // Cria uma nova entidade Item com os novos dados, mantendo o ID
        const itemAlterado = new Item({
            id: idItem, // Mantém o ID existente
            codigo: novosDados.codigo,
            nome: novosDados.nome,
            descricao: novosDados.descricao,
            preco: novosDados.preco,
            estoque: novosDados.estoque,
            ativo: novosDados.ativo,
            // Certifique-se de incluir *todos* os campos da entidade
        });

        const resultado = await this.RepositorioItem.substituir(itemAlterado);
        return resultado;
    }
}

module.exports = AlterarItem;