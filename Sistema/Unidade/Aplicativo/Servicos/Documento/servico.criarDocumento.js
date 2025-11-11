import { Documento } from "../../Centro/Entidades/entidade.documento";
const RepositorioDocumento = require('../Repositorio/RepositorioDocumento');

class CriarDocumento {
    constructor(Repositorio) {
        this.RepositorioDocumento = Repositorio || RepositorioDocumento;
    }

    async executar(dadosDocumento) {
        // Validação: Verificar se o documento (ex: CPF) já está associado a outra pessoa
        const documentoExistente = await this.RepositorioDocumento.buscarPorNumero(dadosDocumento.numero);
        if (documentoExistente) {
            throw new Error(`Documento ${dadosDocumento.numero} já está em uso.`);
        }

        const novoDocumento = new Documento({
            id: Date.now().toString(),
            usuarioId: dadosDocumento.usuarioId, // A quem o documento pertence
            tipo: dadosDocumento.tipo,          // Ex: 'CPF', 'RG'
            numero: dadosDocumento.numero,
            dataEmissao: dadosDocumento.dataEmissao,
            // ... outros campos
        });

        const resultado = await this.RepositorioDocumento.adicionar(novoDocumento);
        return resultado;
    }
}

module.exports = CriarDocumento;