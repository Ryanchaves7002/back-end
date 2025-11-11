import {DeletarLivro} from "../../../Centro/Entidades/entidade.livro";

class DeletarLivro {
    constructor(Repositorio) {
        this.RepositorioLivro = Repositorio || RepositorioLivro;
    }

    async executar(idLivro) {
        const livro = await this.RepositorioLivro.buscarPorId(idLivro);
        
        if (!livro) {
            throw new Error(`Livro com ID ${idLivro} não encontrado.`);
        }
        
        // Regra de Negócio: Opcional - Verificar se há pedidos pendentes para este livro
        // const pedidosPendentes = await RepositorioPedidos.buscarPorLivro(idLivro);
        // if (pedidosPendentes.length > 0) {
        //     throw new Error("Não é possível deletar. Livro possui pedidos pendentes.");
        // }

        await this.RepositorioLivro.deletar(idLivro);
        return { mensagem: `Livro ${idLivro} deletado com sucesso.` };
    }
}

module.exports = DeletarLivro;