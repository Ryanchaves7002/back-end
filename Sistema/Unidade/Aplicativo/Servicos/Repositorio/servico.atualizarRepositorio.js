import {AtualizarRepositorio} from "../../../Centro/Entidades/entidade.repositorio";

class AtualizarRepositorio {
    constructor(Repositorio) {
        this.RepositorioRepositorio = Repositorio || RepositorioRepositorio;
    }

    async executar(idRepositorio, dadosParaAtualizar) {
        // Usado para atualizações parciais (PATCH)
        const repositorio = await this.RepositorioRepositorio.buscarPorId(idRepositorio);
        
        if (!repositorio) {
            throw new Error(`Repositório com ID ${idRepositorio} não encontrado.`);
        }

        let atualizacaoRealizada = false;

        // Atualizar URL de conexão
        if (dadosParaAtualizar.urlConexao !== undefined) {
            repositorio.urlConexao = dadosParaAtualizar.urlConexao;
            atualizacaoRealizada = true;
        }

        // Atualizar status (Ativo/Inativo)
        if (dadosParaAtualizar.status !== undefined) {
            repositorio.status = dadosParaAtualizar.status;
            atualizacaoRealizada = true;
        }

        // Atualizar credenciais (deve ser tratado com segurança)
        if (dadosParaAtualizar.credenciais !== undefined) {
            // Lógica de criptografia e atualização
            // repositorio.credenciais = criptografar(dadosParaAtualizar.credenciais);
            atualizacaoRealizada = true;
        }

        if (!atualizacaoRealizada) {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioRepositorio.salvar(repositorio); 
        return resultado;
    }
}

module.exports = AtualizarRepositorio;