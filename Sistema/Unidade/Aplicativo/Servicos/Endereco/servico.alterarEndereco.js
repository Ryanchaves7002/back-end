import { AlterarEndereco } from "../../../Centro/Entidades/entidade.endereco";

class AlterarEndereco {
    constructor(Repositorio) {
        this.RepositorioEndereco = Repositorio || RepositorioEndereco;
    }

    async executar(idEndereco, novosDados) {
        // Substituição completa do registro (PUT)
        const enderecoExistente = await this.RepositorioEndereco.buscarPorId(idEndereco);
        
        if (!enderecoExistente) {
            throw new Error(`Endereço com ID ${idEndereco} não encontrado para alteração.`);
        }

        // Cria uma nova entidade Endereco com os novos dados, mantendo o ID
        const enderecoAlterado = new Endereco({
            id: idEndereco, // Mantém o ID existente
            proprietarioId: novosDados.proprietarioId,
            logradouro: novosDados.logradouro,
            numero: novosDados.numero,
            complemento: novosDados.complemento || '',
            bairro: novosDados.bairro,
            cidade: novosDados.cidade,
            estado: novosDados.estado,
            cep: novosDados.cep,
            principal: novosDados.principal || false,
            // Certifique-se de incluir *todos* os campos da entidade
        });

        const resultado = await this.RepositorioEndereco.substituir(enderecoAlterado);
        return resultado;
    }
}

module.exports = AlterarEndereco;