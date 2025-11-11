const RepositorioVendedor = require('../Repositorio/RepositorioVendedor');

class DeletarVendedor {
    constructor(Repositorio) {
        this.RepositorioVendedor = Repositorio || RepositorioVendedor;
    }

    async executar(idVendedor) {
        const vendedor = await this.RepositorioVendedor.buscarPorId(idVendedor);
        
        if (!vendedor) {
            throw new Error(`Vendedor com ID ${idVendedor} não encontrado.`);
        }
        
        // Regra de Negócio: Em vez de deletar, é comum apenas **desativar** vendedores.
        if (vendedor.status === 'Ativo') {
            vendedor.status = 'Inativo';
            await this.RepositorioVendedor.salvar(vendedor);
            return { mensagem: `Vendedor ${idVendedor} desativado com sucesso.` };
        }

        // Se a regra for a exclusão física do registro (mais raro para dados de parceiros):
        // await this.RepositorioVendedor.deletar(idVendedor);
        // return { mensagem: `Vendedor ${idVendedor} deletado com sucesso.` };

        return { mensagem: `Vendedor ${idVendedor} já estava inativo/pendente.` };
    }
}

module.exports = DeletarVendedor;