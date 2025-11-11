const RepositorioDocumento = require('../Repositorio/RepositorioDocumento');

class DeletarDocumento {
    constructor(Repositorio) {
        this.RepositorioDocumento = Repositorio || RepositorioDocumento;
    }

    async executar(idDocumento) {
        const documento = await this.RepositorioDocumento.buscarPorId(idDocumento);
        
        if (!documento) {
            throw new Error(`Documento com ID ${idDocumento} não encontrado.`);
        }
        
        // Regra de Negócio: Opcional - Verificar se é o único documento de identificação principal
        // if (documento.tipo === 'CPF' && RepositorioDocumento.countPrincipais(documento.usuarioId) === 1) {
        //     throw new Error("Não é possível deletar o único documento de identificação principal.");
        // }

        await this.RepositorioDocumento.deletar(idDocumento);
        return { mensagem: `Documento ${idDocumento} removido com sucesso.` };
    }
}

module.exports = DeletarDocumento;