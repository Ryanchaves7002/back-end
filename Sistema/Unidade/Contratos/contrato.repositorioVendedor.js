class RepositorioVendedor {
    constructor() {
        this.vendedores = [];
    }

    adicionarVendedor(vendedor) {
        this.vendedores.push(vendedor);
    }

    obterVendedores() {
        return this.vendedores;
    }

    encontrarVendedorPorId(id) {
        return this.vendedores.find(vendedor => vendedor.id === id);
    }

    removerVendedorPorId(id) {
        this.vendedores = this.vendedores.filter(vendedor => vendedor.id !== id);
    }
}

module.exports = RepositorioVendedor;