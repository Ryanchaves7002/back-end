import{ AtualizarCompra} from "../../../Centro/Entidades/entidade.compra";

class AtualizarCompra {
    constructor(Repositorio) {
        this.RepositorioCompra = Repositorio || RepositorioCompra;
    }

    async executar(idCompra, dadosParaAtualizar) {
        // Usado para atualizações parciais (ex: mudar o status da entrega)
        const compra = await this.RepositorioCompra.buscarPorId(idCompra);
        
        if (!compra) {
            throw new Error(`Compra com ID ${idCompra} não encontrada.`);
        }

        let atualizacaoRealizada = false;

        if (dadosParaAtualizar.status !== undefined) {
            compra.status = dadosParaAtualizar.status;
            atualizacaoRealizada = true;
        }

        // Adicione outros campos que podem ser atualizados parcialmente
        if (dadosParaAtualizar.codigoRastreio !== undefined) {
            compra.codigoRastreio = dadosParaAtualizar.codigoRastreio;
            atualizacaoRealizada = true;
        }

        if (!atualizacaoRealizada) {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioCompra.salvar(compra); 
        return resultado;
    }
}

module.exports = AtualizarCompra;