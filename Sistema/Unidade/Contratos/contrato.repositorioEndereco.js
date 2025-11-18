class RepositorioEndereco {
    constructor(bancoDeDados) {
        this.bancoDeDados = bancoDeDados;
    }

    async obterEnderecoPorContratoId(contratoId) {
        const query = 'SELECT * FROM enderecos WHERE contrato_id = ?';
        const [rows] = await this.bancoDeDados.execute(query, [contratoId]);
        return rows;
    }

    async adicionarEndereco(contratoId, endereco) {
        const query = 'INSERT INTO enderecos (contrato_id, rua, cidade, estado, cep) VALUES (?, ?, ?, ?, ?)';
        const { rua, cidade, estado, cep } = endereco;
        const [result] = await this.bancoDeDados.execute(query, [contratoId, rua, cidade, estado, cep]);
        return result.insertId;
    }

    async atualizarEndereco(enderecoId, endereco) {
        const query = 'UPDATE enderecos SET rua = ?, cidade = ?, estado = ?, cep = ? WHERE id = ?';
        const { rua, cidade, estado, cep } = endereco;
        await this.bancoDeDados.execute(query, [rua, cidade, estado, cep, enderecoId]);
    }

    async removerEndereco(enderecoId) {
        const query = 'DELETE FROM enderecos WHERE id = ?';
        await this.bancoDeDados.execute(query, [enderecoId]);
    }
}

module.exports = RepositorioEndereco;