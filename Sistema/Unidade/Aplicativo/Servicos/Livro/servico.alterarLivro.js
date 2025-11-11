import {AlterarLivro} from "../../../Centro/Entidades/entidade.livro";


class AlterarLivro {
    constructor(Repositorio) {
        this.RepositorioLivro = Repositorio || RepositorioLivro;
    }

    async executar(idLivro, novosDados) {
        // Substituição completa do registro (PUT)
        const livroExistente = await this.RepositorioLivro.buscarPorId(idLivro);
        
        if (!livroExistente) {
            throw new Error(`Livro com ID ${idLivro} não encontrado para alteração.`);
        }

        // Cria uma nova entidade Livro com os novos dados, mantendo o ID
        const livroAlterado = new Livro({
            id: idLivro, // Mantém o ID existente
            titulo: novosDados.titulo,
            autor: novosDados.autor,
            isbn: novosDados.isbn,
            preco: novosDados.preco,
            estoque: novosDados.estoque,
            // Certifique-se de incluir *todos* os campos da entidade
        });

        const resultado = await this.RepositorioLivro.substituir(livroAlterado);
        return resultado;
    }
}

module.exports = AlterarLivro;