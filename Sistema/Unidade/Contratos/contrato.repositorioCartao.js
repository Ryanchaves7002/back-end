class RepositorioMemoriaCartao {
    constructor() {
        this.cartoes = [];
    }
    async criar(cartao) {
        this.cartoes.push(cartao);
        return cartao;
    }
    async buscarPorId(id) {
        return this.cartoes.find(cartao => cartao.id === id);
    }
    async listar() {
        return this.cartoes;
    }
    async atualizar(id, dadosAtualizados) {
        const cartao = await this.buscarPorId(id);
        if (!cartao) throw new Error('Cartão não encontrado');
        Object.assign(cartao, dadosAtualizados);
        return cartao;
    }
    async deletar(id) {
        const index = this.cartoes.findIndex(cartao => cartao.id === id);
        if (index === -1) throw new Error('Cartão não encontrado');
        this.cartoes.splice(index, 1);
    }
}
module.exports = RepositorioMemoriaCartao;
