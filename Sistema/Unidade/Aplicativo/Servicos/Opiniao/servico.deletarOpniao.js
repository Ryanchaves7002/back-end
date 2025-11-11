import{DeletarOpiniao} from "../../../Centro/Entidades/entidade.opinioes";

class DeletarOpiniao {
    constructor(Repositorio) {
        this.RepositorioOpiniao = Repositorio || RepositorioOpiniao;
    }

    async executar(idOpiniao, usuarioQueDeletaId) {
        const opiniao = await this.RepositorioOpiniao.buscarPorId(idOpiniao);
        
        if (!opiniao) {
            throw new Error(`Opinião com ID ${idOpiniao} não encontrada.`);
        }
        
        // Regra de Negócio: Somente o autor ou um administrador pode deletar a opinião
        if (opiniao.usuarioId !== usuarioQueDeletaId /* && usuarioQueDeletaId não é admin */) {
            throw new Error("Ação não autorizada. Somente o autor pode deletar esta opinião.");
        }

        await this.RepositorioOpiniao.deletar(idOpiniao);
        return { mensagem: `Opinião ${idOpiniao} deletada com sucesso.` };
    }
}

module.exports = DeletarOpiniao;