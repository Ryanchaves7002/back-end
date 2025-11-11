import { CriarCartao } from "../../../Centro/Entidades/entidade.cartao";


class CriarCartao {
    constructor(Repositorio) {
        this.RepositorioCartao = Repositorio || RepositorioCartao;
    }

    async executar(dadosCartao) {
        // **IMPORTANTE:** Em produção, o número do cartão (dadosCartao.numero) nunca deve ser salvo
        // diretamente no seu banco de dados. Use um serviço de tokenização (PCI compliance).
        if (!dadosCartao.token) {
            throw new Error("O token de pagamento é obrigatório para criar um cartão.");
        }
        if (!dadosCartao.usuarioId) {
            throw new Error("O 'usuarioId' é obrigatório para associar o cartão.");
        }

        const novoCartao = new Cartao({
            id: Date.now().toString(),
            usuarioId: dadosCartao.usuarioId,
            token: dadosCartao.token, // Token gerado pelo gateway de pagamento (o que será salvo)
            ultimosQuatroDigitos: dadosCartao.ultimosQuatroDigitos,
            bandeira: dadosCartao.bandeira,
            validade: dadosCartao.validade, // MM/AA
            nomeTitular: dadosCartao.nomeTitular,
            // ... outros campos
        });

        const resultado = await this.RepositorioCartao.adicionar(novoCartao);
        return resultado;
    }
}

module.exports = CriarCartao;