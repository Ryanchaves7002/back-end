import{DeletarEndereco} from "../../../Centro/Entidades/entidade.endereco";

class DeletarEndereco {
    constructor(Repositorio) {
        this.RepositorioEndereco = Repositorio || RepositorioEndereco;
    }

    async executar(idEndereco) {
        const endereco = await this.RepositorioEndereco.buscarPorId(idEndereco);
        
        if (!endereco) {
            throw new Error(`Endereço com ID ${idEndereco} não encontrado.`);
        }
        
        // Regra de Negócio: Não permitir deletar se for o endereço principal e houver apenas um
        const enderecosDoProprietario = await this.RepositorioEndereco.buscarPorProprietario(endereco.proprietarioId);
        
        if (endereco.principal && enderecosDoProprietario.length <= 1) {
            throw new Error("Não é possível deletar o único endereço principal do proprietário.");
        }

        await this.RepositorioEndereco.deletar(idEndereco);
        return { mensagem: `Endereço ${idEndereco} deletado com sucesso.` };
    }
}

module.exports = DeletarEndereco;