import { DeletarItem } from "../../../Centro/Entidades/entidade.item";

class DeletarItem {
    constructor(Repositorio) {
        this.RepositorioItem = Repositorio || RepositorioItem;
    }

    async executar(idItem) {
        const item = await this.RepositorioItem.buscarPorId(idItem);
        
        if (!item) {
            throw new Error(`Item com ID ${idItem} não encontrado.`);
        }
        
        // Regra de Negócio: Se o item tiver transações ou referências ativas, é comum apenas DESATIVAR.
        if (item.ativo) {
            item.ativo = false; // Desativa o item em vez de deletar permanentemente
            await this.RepositorioItem.salvar(item);
            return { mensagem: `Item ${item.nome} desativado com sucesso.` };
        }

        // Se a regra de negócio permitir a exclusão física:
        // await this.RepositorioItem.deletar(idItem);
        // return { mensagem: `Item ${idItem} deletado permanentemente.` };
    }
}

module.exports = DeletarItem;