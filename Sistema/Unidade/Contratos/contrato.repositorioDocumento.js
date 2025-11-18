class RepositorioDocumento {
    constructor() {
        this.documentos = [];
    }

    async criar(documento) {
        this.documentos.push(documento);
        return documento;
    }

    async listar() {
        return this.documentos;
    }

    async buscarPorId(id) {
        return this.documentos.find(doc => doc.id === id);
    }

    async atualizar(id, dadosAtualizados) {
        const documento = await this.buscarPorId(id);
        if (documento) {
            Object.assign(documento, dadosAtualizados);
            return documento;
        }
        throw new Error('Documento não encontrado');
    }

    async deletar(id) {
        const indice = this.documentos.findIndex(doc => doc.id === id);
        if (indice !== -1) {
            this.documentos.splice(indice, 1);
            return true;
        }
        throw new Error('Documento não encontrado');
    }
}
module.exports = RepositorioDocumento;