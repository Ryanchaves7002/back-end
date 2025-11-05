class ContratoRepositorioLivro{
  salvar(livroProps) {
       throw new Error("Método 'salvar()' não implementado.");
    }

    deletar(livroProps) {
        
    }

    alterar(livroProps) {
    
    }

    listar() {
        return this.livros;
    }
}
module.exports = ContratoRepositorioLivro;