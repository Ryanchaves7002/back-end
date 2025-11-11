import { CriarOpiniao } from "../../../Centro/Entidades/entidade.opiniao";

class CriarOpiniao {
    constructor(Repositorio) {
        this.RepositorioOpiniao = Repositorio || RepositorioOpiniao;
    }

    async executar(dadosOpiniao) {
        // Validação: Checar se o usuário já deixou uma opinião para este item (se for a regra de negócio)
        const opiniaoExistente = await this.RepositorioOpiniao.buscarPorUsuarioEItem(dadosOpiniao.usuarioId, dadosOpiniao.itemId);
        if (opiniaoExistente) {
            throw new Error("Este usuário já enviou uma opinião para este item. Considere atualizar a opinião existente.");
        }

        if (dadosOpiniao.nota < 1 || dadosOpiniao.nota > 5) {
             throw new Error("A nota deve estar entre 1 e 5.");
        }

        const novaOpiniao = new Opiniao({
            id: Date.now().toString(),
            usuarioId: dadosOpiniao.usuarioId,
            itemId: dadosOpiniao.itemId, // ID do Livro, Produto, Vendedor, etc.
            nota: dadosOpiniao.nota,
            comentario: dadosOpiniao.comentario || '',
            dataCriacao: new Date(),
            // ... outros campos
        });

        const resultado = await this.RepositorioOpiniao.adicionar(novaOpiniao);
        return resultado;
    }
}

module.exports = CriarOpiniao;