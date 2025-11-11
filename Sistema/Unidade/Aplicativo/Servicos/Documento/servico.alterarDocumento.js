import { Documento } from "../../Centro/Entidades/entidade.documento";
const RepositorioDocumento = require('../Repositorio/RepositorioDocumento');

class AlterarDocumento {
    constructor(Repositorio) {
        this.RepositorioDocumento = Repositorio || RepositorioDocumento;
    }

    async executar(idDocumento, novosDados) {
        // Substituição completa do registro (PUT)
        const documentoExistente = await this.RepositorioDocumento.buscarPorId(idDocumento);
        
        if (!documentoExistente) {
            throw new Error(`Documento com ID ${idDocumento} não encontrado para alteração.`);
        }

        // Cria uma nova entidade Documento com os novos dados, mantendo o ID
        const documentoAlterado = new Documento({
            id: idDocumento, // Mantém o ID existente
            usuarioId: novosDados.usuarioId, 
            tipo: novosDados.tipo,
            numero: novosDados.numero,
            dataEmissao: novosDados.dataEmissao,
            // Certifique-se de incluir *todos* os campos da entidade
        });

        const resultado = await this.RepositorioDocumento.substituir(documentoAlterado);
        return resultado;
    }
}

module.exports = AlterarDocumento;