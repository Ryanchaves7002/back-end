class RepositoroMemoriaCompra{
    constructor(){
        this.compras=[];
        this.idAtual=1;
    }
    async criar(compraData){
        const id=this.idAtual++;
        const compra={id,...compraData};
        this.compras.push(compra);
        return compra;
    }
    async buscarPorId(id){
        return this.compras.find(compra=>compra.id===id);
    }
    async listar(){
        return this.compras;
    }
    async atualizar(id,dadosAtualizados){
        const compra=await this.buscarPorId(id);
        if(!compra) throw new Error('Compra não encontrada');
        Object.assign(compra,dadosAtualizados);
        return compra;
    }
    async deletar(id){
        const index=this.compras.findIndex(compra=>compra.id===id);
        if(index===-1) throw new Error('Compra não encontrada');
        this.compras.splice(index,1);
    }   
}

module.exports = RepositoroMemoriaCompra;