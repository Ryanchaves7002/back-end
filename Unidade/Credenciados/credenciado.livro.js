 class RepositorioMemoriaLivro extends RepositorioLivro {
    constructor(livroProps) {
        this.livrosId = livroProps.livrosId;
    }
    async salvar(livroProps) {
        this.livros.push(livroProps);
    }
    deletar(livroProps) {
        this.livros = this.livros.filter(livro => livro.id !== livroProps.id);
    }
    alterar(livroProps) {
        const index = this.livros.findIndex(livro => livro.id === livroProps.id);
    }
    listar() {
        return this.livros;
    }
 }