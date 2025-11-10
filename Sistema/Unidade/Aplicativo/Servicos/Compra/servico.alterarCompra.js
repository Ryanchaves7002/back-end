import {AlterarCompra } from "../../Centro/Entidades/entidade.compra";

class AlterarCompra {
    constructor(Repositorio) {
        this.RepositorioCompra = Repositorio || RepositorioCompra;
    }
x
    async executar(idCompra, novosDados) {
        // Substituição completa do registro (PUT)
        const compraExistente = await this.RepositorioCompra.buscarPorId(idCompra);
        
        if (!compraExistente) {
            throw new Error(`Compra com ID ${idCompra} não encontrada para alteração.`);
        }

        // Cria uma nova entidade Compra com os novos dados, mantendo o ID
        const compraAlterada = new Compra({
            id: idCompra, // Mantém o ID existente
            usuarioId: novosDados.usuarioId,
            data: novosDados.data || new Date(),
            valorTotal: novosDados.valorTotal,
            status: novosDados.status,
            itens: novosDados.itens,
            // Certifique-se de preencher todos os campos
        });

        const resultado = await this.RepositorioCompra.substituir(compraAlterada);
        return resultado;
    }
}

module.exports = AlterarCompra;