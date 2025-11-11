import { Vendedor } from "../../../Centro/Entidades/entidade.vendedor";
const RepositorioVendedor = require('../Repositorio/RepositorioVendedor');

class AlterarVendedor {
    constructor(Repositorio) {
        this.RepositorioVendedor = Repositorio || RepositorioVendedor;
    }

    async executar(idVendedor, novosDados) {
        // Substituição completa do registro (PUT)
        const vendedorExistente = await this.RepositorioVendedor.buscarPorId(idVendedor);
        
        if (!vendedorExistente) {
            throw new Error(`Vendedor com ID ${idVendedor} não encontrado para alteração.`);
        }

        // Cria uma nova entidade Vendedor com os novos dados, mantendo o ID
        const vendedorAlterado = new Vendedor({
            id: idVendedor, // Mantém o ID existente
            nome: novosDados.nome,
            email: novosDados.email,
            documento: novosDados.documento,
            status: novosDados.status,
            telefone: novosDados.telefone,
            // Certifique-se de incluir *todos* os campos da entidade
        });

        const resultado = await this.RepositorioVendedor.substituir(vendedorAlterado);
        return resultado;
    }
}

module.exports = AlterarVendedor;