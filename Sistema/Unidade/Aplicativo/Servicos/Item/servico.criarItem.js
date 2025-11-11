import { CriarItem } from "../../../Centro/Entidades/entidade.item";

class CriarItem {
    constructor(Repositorio) {
        this.RepositorioItem = Repositorio || RepositorioItem;
    }

    async executar(dadosItem) {
        // Validação: Checar se o código do item é único
        const itemExistente = await this.RepositorioItem.buscarPorCodigo(dadosItem.codigo);
        if (itemExistente) {
            throw new Error(`Item com código "${dadosItem.codigo}" já existe.`);
        }

        const novoItem = new Item({
            id: Date.now().toString(),
            codigo: dadosItem.codigo,
            nome: dadosItem.nome,
            descricao: dadosItem.descricao,
            preco: dadosItem.preco,
            estoque: dadosItem.estoque || 0,
            ativo: true,
            // ... outros campos
        });

        const resultado = await this.RepositorioItem.adicionar(novoItem);
        return resultado;
    }
}

module.exports = CriarItem;