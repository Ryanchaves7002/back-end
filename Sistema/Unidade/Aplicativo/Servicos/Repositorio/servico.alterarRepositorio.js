import { AlterarRepositorio } from "../../../Centro/Entidades/entidade.repositorio";


class AlterarRepositorio {
    constructor(Repositorio) {
        this.RepositorioRepositorio = Repositorio || RepositorioRepositorio;
    }

    async executar(idRepositorio, novosDados) {
        // Substituição completa do registro (PUT)
        const repoExistente = await this.RepositorioRepositorio.buscarPorId(idRepositorio);
        
        if (!repoExistente) {
            throw new Error(`Repositório com ID ${idRepositorio} não encontrado para alteração.`);
        }

        // Cria uma nova entidade Repositorio com os novos dados, mantendo o ID
        const repositorioAlterado = new Repositorio({
            id: idRepositorio, // Mantém o ID existente
            nome: novosDados.nome,
            tipo: novosDados.tipo,
            urlConexao: novosDados.urlConexao,
            status: novosDados.status,
            // Credenciais e outros campos...
            // Certifique-se de incluir *todos* os campos da entidade
        });

        const resultado = await this.RepositorioRepositorio.substituir(repositorioAlterado);
        return resultado;
    }
}

module.exports = AlterarRepositorio;