import{ DeletarRepositorio} from "../../../Centro/Entidades/entidade.repositorio";

class DeletarRepositorio {
    constructor(Repositorio) {
        this.RepositorioRepositorio = Repositorio || RepositorioRepositorio;
    }

    async executar(idRepositorio) {
        const repositorio = await this.RepositorioRepositorio.buscarPorId(idRepositorio);
        
        if (!repositorio) {
            throw new Error(`Repositório com ID ${idRepositorio} não encontrado.`);
        }
        
        // Regra de Negócio: Não deletar o repositório principal
        if (repositorio.nome === 'ConexaoPrincipal') {
            throw new Error("Não é permitido deletar o repositório principal do sistema.");
        }

        await this.RepositorioRepositorio.deletar(idRepositorio);
        return { mensagem: `Repositório ${repositorio.nome} deletado com sucesso.` };
    }
}

module.exports = DeletarRepositorio;