import { Carrinho } from "../../../Centro/Entidades/entidade.carrinho";

class CriarCarrinho {
    constructor(Repositorio) {
        this.RepositorioCarrinho = Repositorio || RepositorioCarrinho;
    }

    async executar(dadosCarrinho) {
        // Exemplo: Verificar se o carrinho já existe (ex: por ID do usuário)
        // const carrinhoExistente = await this.RepositorioCarrinho.buscarPorUsuarioId(dadosCarrinho.usuarioId);
        // if (carrinhoExistente) {
        //     throw new Error("Carrinho para este usuário já existe.");
        // }

        const novoCarrinho = new Carrinho({
            id: Date.now().toString(),
            usuarioId: dadosCarrinho.usuarioId,
            itens: dadosCarrinho.itens || [],
            // ... outros campos
        });

        const resultado = await this.RepositorioCarrinho.adicionar(novoCarrinho);
        return resultado;
    }
}

module.exports = CriarCarrinho;