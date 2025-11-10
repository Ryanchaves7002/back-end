import{DeletarCarrinho} from "../../../Centro/Entidades/entidade.carrinho";

class DeletarCarrinho {
    constructor(Repositorio) {
        this.RepositorioCarrinho = Repositorio || RepositorioCarrinho;
    }

    async executar(idCarrinho) {
        const carrinho = await this.RepositorioCarrinho.buscarPorId(idCarrinho);
        if (!carrinho) {
            throw new Error(`Carrinho com ID ${idCarrinho} não encontrado.`);
        }

        await this.RepositorioCarrinho.deletar(idCarrinho);
        return { mensagem: `Carrinho ${idCarrinho} deletado com sucesso.` };
    }
}

module.exports = DeletarCarrinho;