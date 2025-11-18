class RepositorioItemCompra {
    constructor(db) {
        this.db = db;
    }

    async criar(item) {
        const resultado = await this.db.query(
            'INSERT INTO itens_compra (nome, descricao, quantidade, contrato_id) VALUES (?, ?, ?, ?)',
            [item.nome, item.descricao, item.quantidade, item.contrato_id]
        );
        return resultado.insertId;
    }

    async buscarPorId(id) {
        const [resultado] = await this.db.query(
            'SELECT * FROM itens_compra WHERE id = ?',
            [id]
        );
        return resultado;
    }

    async atualizar(id, item) {
        await this.db.query(
            'UPDATE itens_compra SET nome = ?, descricao = ?, quantidade = ? WHERE id = ?',
            [item.nome, item.descricao, item.quantidade, id]
        );
    }

    async deletar(id) {
        await this.db.query(
            'DELETE FROM itens_compra WHERE id = ?',
            [id]
        );
    }

    async listarPorContratoId(contratoId) {
        const [resultado] = await this.db.query(
            'SELECT * FROM itens_compra WHERE contrato_id = ?',
            [contratoId]
        );
        return resultado;
    }
}

module.exports = RepositorioItemCompra;