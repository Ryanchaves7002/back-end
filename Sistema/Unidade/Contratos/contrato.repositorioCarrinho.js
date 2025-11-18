class RepositorioMemoriaCarrinho {
    constructor() {
        this.carrinhos = new Map();
        this.idAtual = 1;
    }
    
    async criar(carrinhoData) { 
        const id = this.idAtual++;
        const carrinho = { id, ...carrinhoData };
        this.carrinhos.set(id, carrinho);
        return carrinho;
    }
    
    async buscarPorId(id) {
        return this.carrinhos.get(id);
    }
    
    async listar() {
        return Array.from(this.carrinhos.values());
    }
    
    async atualizar(id, dadosAtualizados) {
        const carrinho = await this.buscarPorId(id);
        if (!carrinho) throw new Error('Carrinho não encontrado');
        Object.assign(carrinho, dadosAtualizados);
        this.carrinhos.set(id, carrinho);
        return carrinho;
    }
    
    async deletar(id) {
        if (!this.carrinhos.has(id)) throw new Error('Carrinho não encontrado');
        this.carrinhos.delete(id);
    }
}

module.exports = RepositorioMemoriaCarrinho;    