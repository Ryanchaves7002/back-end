import { CriarEndereco} from "../../../Centro/Entidades/entidade.endereco";

class CriarEndereco {
    constructor(Repositorio) {
        this.RepositorioEndereco = Repositorio || RepositorioEndereco;
    }

    async executar(dadosEndereco) {
        // Validação: Garantir que o CEP e o ID do proprietário foram fornecidos
        if (!dadosEndereco.cep || !dadosEndereco.proprietarioId) {
            throw new Error("Dados de endereço incompletos. 'cep' e 'proprietarioId' são obrigatórios.");
        }

        const novoEndereco = new Endereco({
            id: Date.now().toString(),
            proprietarioId: dadosEndereco.proprietarioId, // Pode ser usuarioId ou vendedorId
            logradouro: dadosEndereco.logradouro,
            numero: dadosEndereco.numero,
            complemento: dadosEndereco.complemento || '',
            bairro: dadosEndereco.bairro,
            cidade: dadosEndereco.cidade,
            estado: dadosEndereco.estado,
            cep: dadosEndereco.cep,
            principal: dadosEndereco.principal || false, // Se é o endereço principal
        });

        const resultado = await this.RepositorioEndereco.adicionar(novoEndereco);
        return resultado;
    }
}

module.exports = CriarEndereco;