import {AtualizarOpiniao} from "../../../Centro/Entidades/entidade.opinioes";

class AtualizarOpiniao {
    constructor(Repositorio) {
        this.RepositorioOpiniao = Repositorio || RepositorioOpiniao;
    }

    async executar(idOpiniao, dadosParaAtualizar, usuarioQueAtualizaId) {
        // Usado para atualizações parciais (PATCH)
        const opiniao = await this.RepositorioOpiniao.buscarPorId(idOpiniao);
        
        if (!opiniao) {
            throw new Error(`Opinião com ID ${idOpiniao} não encontrada.`);
        }

        // Regra de Negócio: Somente o autor pode atualizar
        if (opiniao.usuarioId !== usuarioQueAtualizaId) {
            throw new Error("Ação não autorizada. Somente o autor pode atualizar esta opinião.");
        }

        let atualizacaoRealizada = false;

        // Atualizar nota
        if (dadosParaAtualizar.nota !== undefined) {
            if (dadosParaAtualizar.nota < 1 || dadosParaAtualizar.nota > 5) {
                 throw new Error("A nota deve estar entre 1 e 5.");
            }
            opiniao.nota = dadosParaAtualizar.nota;
            atualizacaoRealizada = true;
        }

        // Atualizar comentário
        if (dadosParaAtualizar.comentario !== undefined) {
            opiniao.comentario = dadosParaAtualizar.comentario;
            atualizacaoRealizada = true;
        }

        if (atualizacaoRealizada) {
            opiniao.dataAtualizacao = new Date();
        } else {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioOpiniao.salvar(opiniao); 
        return resultado;
    }
}

module.exports = AtualizarOpiniao;