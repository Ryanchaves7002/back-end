const RepositorioDocumento = require('../Repositorio/RepositorioDocumento');

class AtualizarDocumento {
    constructor(Repositorio) {
        this.RepositorioDocumento = Repositorio || RepositorioDocumento;
    }

    async executar(idDocumento, dadosParaAtualizar) {
        // Usado para atualizações parciais (PATCH)
        const documento = await this.RepositorioDocumento.buscarPorId(idDocumento);
        
        if (!documento) {
            throw new Error(`Documento com ID ${idDocumento} não encontrado.`);
        }

        let atualizacaoRealizada = false;

        // Atualizar data de emissão
        if (dadosParaAtualizar.dataEmissao !== undefined) {
            documento.dataEmissao = dadosParaAtualizar.dataEmissao;
            atualizacaoRealizada = true;
        }

        // Atualizar órgão emissor
        if (dadosParaAtualizar.orgaoEmissor !== undefined) {
            documento.orgaoEmissor = dadosParaAtualizar.orgaoEmissor;
            atualizacaoRealizada = true;
        }

        if (!atualizacaoRealizada) {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioDocumento.salvar(documento); 
        return resultado;
    }
}

module.exports = AtualizarDocumento;