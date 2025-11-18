class RepositorioTransacao {
    constructor(bancoDeDados) {
        this.bancoDeDados = bancoDeDados;
    }

    iniciarTransacao() {
        return this.bancoDeDados.iniciarTransacao();
    }

    confirmarTransacao(transacao) {
        return this.bancoDeDados.confirmarTransacao(transacao);
    }

    reverterTransacao(transacao) {
        return this.bancoDeDados.reverterTransacao(transacao);
    }
}

module.exports = RepositorioTransacao;