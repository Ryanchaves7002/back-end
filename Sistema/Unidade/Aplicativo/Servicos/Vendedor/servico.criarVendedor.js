import { CriarVendedor } from "../../../Centro/Entidades/entidade.vendedor";

class CriarVendedor {
    constructor(Repositorio) {
        this.RepositorioVendedor = Repositorio || RepositorioVendedor;
    }

    async executar(dadosVendedor) {
        // Validação: Verificar se o e-mail ou CNPJ/CPF já estão em uso por outro vendedor
        const vendedorExistente = await this.RepositorioVendedor.buscarPorEmailOuDocumento(dadosVendedor.email, dadosVendedor.documento);
        if (vendedorExistente) {
            throw new Error("Vendedor com este e-mail ou documento já está cadastrado.");
        }

        const novoVendedor = new Vendedor({
            id: Date.now().toString(),
            nome: dadosVendedor.nome,
            email: dadosVendedor.email,
            documento: dadosVendedor.documento, // CPF ou CNPJ
            status: "Pendente", // Ex: pendente de aprovação
            dataCadastro: new Date(),
            // ... outros campos
        });

        const resultado = await this.RepositorioVendedor.adicionar(novoVendedor);
        return resultado;
    }
}

module.exports = CriarVendedor;