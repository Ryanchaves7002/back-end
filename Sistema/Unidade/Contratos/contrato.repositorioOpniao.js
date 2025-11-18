class RepositorioOpniao {
    constructor(bancoDeDados) {
        this.bancoDeDados = bancoDeDados;
    }

    async adicionarOpniao(opniao) {
        const query = 'INSERT INTO opnioes (contrato_id, usuario_id, comentario, avaliacao) VALUES (?, ?, ?, ?)';
        const values = [opniao.contrato_id, opniao.usuario_id, opniao.comentario, opniao.avaliacao];
        return this.bancoDeDados.execute(query, values);
    }

    async obterOpnioesPorContrato(contratoId) {
        const query = 'SELECT * FROM opnioes WHERE contrato_id = ?';
        const values = [contratoId];
        return this.bancoDeDados.execute(query, values);
    }

    async atualizarOpniao(opniaoId, comentario, avaliacao) {
        const query = 'UPDATE opnioes SET comentario = ?, avaliacao = ? WHERE id = ?';
        const values = [comentario, avaliacao, opniaoId];
        return this.bancoDeDados.execute(query, values);
    }

    async removerOpniao(opniaoId) {
        const query = 'DELETE FROM opnioes WHERE id = ?';
        const values = [opniaoId];
        return this.bancoDeDados.execute(query, values);
    }
}

module.exports = RepositorioOpniao; 