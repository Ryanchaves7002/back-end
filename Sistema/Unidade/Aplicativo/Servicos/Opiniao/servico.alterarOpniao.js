import { AlterarOpiniao } from "../../../Centro/Entidades/entidade.opiniao";

class AlterarOpiniao {
    constructor(Repositorio) {
        this.RepositorioOpiniao = Repositorio || RepositorioOpiniao;
    }

    async executar(idOpiniao, novosDados, usuarioQueAlteraId) {
        // Substituição completa do registro (PUT)
        const opiniaoExistente = await this.RepositorioOpiniao.buscarPorId(idOpiniao);
        
        if (!opiniaoExistente) {
            throw new Error(`Opinião com ID ${idOpiniao} não encontrada para alteração.`);
        }
        
        // Regra de Negócio: Somente o autor pode alterar (se o ID do usuário não estiver sendo alterado)
        if (opiniaoExistente.usuarioId !== usuarioQueAlteraId) {
            throw new Error("Ação não autorizada. Somente o autor pode alterar esta opinião.");
        }
        
        if (novosDados.nota < 1 || novosDados.nota > 5) {
             throw new Error("A nota deve estar entre 1 e 5.");
        }

        // Cria uma nova entidade Opiniao com os novos dados, mantendo o ID
        const opiniaoAlterada = new Opiniao({
            id: idOpiniao, // Mantém o ID existente
            usuarioId: opiniaoExistente.usuarioId, // Preserva o autor original
            itemId: opiniaoExistente.itemId, // Preserva o item avaliado
            nota: novosDados.nota,
            comentario: novosDados.comentario || '',
            dataCriacao: opiniaoExistente.dataCriacao,
            dataAtualizacao: new Date(),
            // Certifique-se de incluir *todos* os campos da entidade
        });

        const resultado = await this.RepositorioOpiniao.substituir(opiniaoAlterada);
        return resultado;
    }
}

module.exports = AlterarOpiniao;