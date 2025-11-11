import { AtualizarEndereco } from "../../../Centro/Entidades/entidade.endereco";

class AtualizarEndereco {
    constructor(Repositorio) {
        this.RepositorioEndereco = Repositorio || RepositorioEndereco;
    }

    async executar(idEndereco, dadosParaAtualizar) {
        // Usado para atualizações parciais (PATCH)
        const endereco = await this.RepositorioEndereco.buscarPorId(idEndereco);
        
        if (!endereco) {
            throw new Error(`Endereço com ID ${idEndereco} não encontrado.`);
        }

        let atualizacaoRealizada = false;

        // Atualizar número
        if (dadosParaAtualizar.numero !== undefined) {
            endereco.numero = dadosParaAtualizar.numero;
            atualizacaoRealizada = true;
        }

        // Atualizar complemento
        if (dadosParaAtualizar.complemento !== undefined) {
            endereco.complemento = dadosParaAtualizar.complemento;
            atualizacaoRealizada = true;
        }

        // Mudar status de principal
        if (dadosParaAtualizar.principal !== undefined) {
            endereco.principal = dadosParaAtualizar.principal;
            // É necessário uma lógica extra aqui para desmarcar outros endereços como principais
            atualizacaoRealizada = true;
        }

        if (!atualizacaoRealizada) {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioEndereco.salvar(endereco); 
        return resultado;
    }
}

module.exports = AtualizarEndereco;