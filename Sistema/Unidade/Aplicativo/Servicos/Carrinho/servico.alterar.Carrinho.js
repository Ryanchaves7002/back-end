import { Carrinho } from "../../../Centro/Entidades/entidade.carrinho";

class AlterarCarrinho {
    constructor(Repositorio) {
        this.RepositorioCarrinho = Repositorio || RepositorioCarrinho;
    }

    async executar(idCarrinho, novosDados) {
        // A lógica de "Alterar" (ou substituir) geralmente lida com a **substituição completa** (PUT)
        const carrinhoExistente = await this.RepositorioCarrinho.buscarPorId(idCarrinho);
        
        if (!carrinhoExistente) {
            throw new Error(`Carrinho com ID ${idCarrinho} não encontrado para alteração.`);
        }

        // Cria uma nova entidade com os dados fornecidos, mantendo o ID
        const carrinhoAlterado = new Carrinho({
            id: idCarrinho, // Mantém o ID existente
            usuarioId: novosDados.usuarioId,
            itens: novosDados.itens || [],
            // Certifique-se de incluir *todos* os campos necessários para uma substituição completa
        });

        const resultado = await this.RepositorioCarrinho.substituir(carrinhoAlterado);
        return resultado;
    }
}

module.exports = AlterarCarrinho;