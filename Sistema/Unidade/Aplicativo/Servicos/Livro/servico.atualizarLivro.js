import { AtualizarLivro } from '../../../Centro/Entidades/entidade.livro';

class AtualizarLivro {
    constructor(Repositorio) {
        this.RepositorioLivro = Repositorio || RepositorioLivro;
    }

    async executar(idLivro, dadosParaAtualizar) {
        // Usado para atualizações parciais (PATCH)
        const livro = await this.RepositorioLivro.buscarPorId(idLivro);
        
        if (!livro) {
            throw new Error(`Livro com ID ${idLivro} não encontrado.`);
        }

        let atualizacaoRealizada = false;

        // Atualizar preço
        if (dadosParaAtualizar.preco !== undefined) {
            livro.preco = dadosParaAtualizar.preco;
            atualizacaoRealizada = true;
        }

        // Atualizar estoque
        if (dadosParaAtualizar.estoque !== undefined) {
            livro.estoque = dadosParaAtualizar.estoque;
            atualizacaoRealizada = true;
        }

        // Atualizar descrição/sinopse
        if (dadosParaAtualizar.descricao !== undefined) {
            livro.descricao = dadosParaAtualizar.descricao;
            atualizacaoRealizada = true;
        }

        if (!atualizacaoRealizada) {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioLivro.salvar(livro); 
        return resultado;
    }
}

module.exports = AtualizarLivro;