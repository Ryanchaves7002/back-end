import{ DeletarCompra} from "../../../Centro/Entidades/entidade.compra";

class DeletarCompra {
    constructor(Repositorio) {
        this.RepositorioCompra = Repositorio || RepositorioCompra;
    }

    async executar(idCompra) {
        const compra = await this.RepositorioCompra.buscarPorId(idCompra);
        
        if (!compra) {
            throw new Error(`Compra com ID ${idCompra} não encontrada.`);
        }
        
        // Regra de Negócio: Impedir o cancelamento se o status for 'Entregue'
        if (compra.status === 'Entregue') {
            throw new Error("Não é possível deletar/cancelar uma compra que já foi entregue.");
        }

        await this.RepositorioCompra.deletar(idCompra);
        return { mensagem: `Compra ${idCompra} deletada/cancelada com sucesso.` };
    }
}

module.exports = DeletarCompra;