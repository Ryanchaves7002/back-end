import { Livro } from "../../../Centro/Entidades/entidade.livro";

class CriarLivro {
    constructor(Repositorio) {
        this.RepositorioLivro = Repositorio || RepositorioLivro;
    }

    async executar(dadosLivro) {
        // Validação: Verificar se o livro já existe pelo ISBN, que deve ser único
        const livroExistente = await this.RepositorioLivro.buscarPorISBN(dadosLivro.isbn);
        if (livroExistente) {
            throw new Error(`Livro com ISBN ${dadosLivro.isbn} já existe no sistema.`);
        }

        const novoLivro = new Livro({
            id: Date.now().toString(),
            titulo: dadosLivro.titulo,
            autor: dadosLivro.autor,
            isbn: dadosLivro.isbn,
            preco: dadosLivro.preco,
            estoque: dadosLivro.estoque || 0,
            // ... outros campos
        });

        const resultado = await this.RepositorioLivro.adicionar(novoLivro);
        return resultado;
    }
}

module.exports = CriarLivro;