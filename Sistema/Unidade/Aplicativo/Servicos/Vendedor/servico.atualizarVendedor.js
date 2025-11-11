import { AtualizarVendedor } from "../../../Centro/Entidades/entidade.vendedor";

class AtualizarVendedor {
    constructor(Repositorio) {
        this.RepositorioVendedor = Repositorio || RepositorioVendedor;
    }

    async executar(idVendedor, dadosParaAtualizar) {
        // Usado para atualizações parciais (PATCH)
        const vendedor = await this.RepositorioVendedor.buscarPorId(idVendedor);
        
        if (!vendedor) {
            throw new Error(`Vendedor com ID ${idVendedor} não encontrado.`);
        }

        let atualizacaoRealizada = false;

        // Atualizar status (Aprovar/Rejeitar/Ativar)
        if (dadosParaAtualizar.status !== undefined) {
            vendedor.status = dadosParaAtualizar.status;
            atualizacaoRealizada = true;
        }

        // Atualizar telefone
        if (dadosParaAtualizar.telefone !== undefined) {
            vendedor.telefone = dadosParaAtualizar.telefone;
            atualizacaoRealizada = true;
        }
        
        // Atualizar comissão
        if (dadosParaAtualizar.comissao !== undefined) {
            vendedor.comissao = dadosParaAtualizar.comissao;
            atualizacaoRealizada = true;
        }

        if (!atualizacaoRealizada) {
            throw new Error("Nenhum dado válido fornecido para atualização.");
        }

        const resultado = await this.RepositorioVendedor.salvar(vendedor); 
        return resultado;
    }
}

module.exports = AtualizarVendedor;