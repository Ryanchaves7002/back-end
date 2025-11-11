import { CriarRepositorio } from "../../../Centro/Entidades/entidade.repositorio";


class CriarRepositorio {
    constructor(Repositorio) {
        this.RepositorioRepositorio = Repositorio || RepositorioRepositorio;
    }

    async executar(dadosRepositorio) {
        // Validação: Checar se o nome da conexão já existe
        const repoExistente = await this.RepositorioRepositorio.buscarPorNome(dadosRepositorio.nome);
        if (repoExistente) {
            throw new Error(`O nome de repositório "${dadosRepositorio.nome}" já está em uso.`);
        }

        const novoRepositorio = new Repositorio({
            id: Date.now().toString(),
            nome: dadosRepositorio.nome, // Ex: 'ConexaoPrincipal', 'LogsSecundarios'
            tipo: dadosRepositorio.tipo, // Ex: 'PostgreSQL', 'MongoDB', 'API'
            urlConexao: dadosRepositorio.urlConexao,
            status: "Ativo", 
            // **ATENÇÃO:** Credenciais devem ser salvas criptografadas ou em um vault externo.
            // credenciais: dadosRepositorio.credenciais,
            // ... outros campos
        });

        const resultado = await this.RepositorioRepositorio.adicionar(novoRepositorio);
        return resultado;
    }
}

module.exports = CriarRepositorio;