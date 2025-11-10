import{ CriarCompra} from "../../../Centro/Entidades/entidade.compra";


class CriarCompra {
    constructor(Repositorio) {
        this.RepositorioCompra = Repositorio || RepositorioMemoriaCompra;
    }

    async executar(dadosCompra) {
        // Validação: Verificar se o usuário existe, se o carrinho está válido, etc.
        if (!dadosCompra.usuarioId || !dadosCompra.itens) {
            throw new Error("Dados de compra incompletos. 'usuarioId' e 'itens' são obrigatórios.");
        }

        const novaCompra = new Compra({
            id: Date.now().toString(),
            usuarioId: dadosCompra.usuarioId,
            data: new Date(),
            valorTotal: dadosCompra.valorTotal,
            status: "Processando", 
            itens: dadosCompra.itens,
            // ... outros campos
        });

        const resultado = await this.RepositorioCompra.adicionar(novaCompra);
        return resultado;
    }
}

module.exports = CriarCompra;