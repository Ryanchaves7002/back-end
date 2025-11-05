const RepositorioMemoriaUsuario = require('../Credenciamentos/repositorioUsuario');
const CriarUsuario = require('../Aplicativo/Servicos/criarUsuarios');
const UsuarioController = require('../Controles/controleusuario');

const repositorioMemoriaUsuario = new RepositorioMemoriaUsuario();
const criarUsuarioCasoDeUso = new CriarUsuario(repositorioMemoriaUsuario);
const usuarioController = new UsuarioController(criarUsuarioCasoDeUso);

(async () => {
    await controller.criar({
        nome: 'Francisco Thales',
        email: 'thales@email.com',
        telefone: "85999999999",
        dataNascimento: "1990-06-15"
    });
    await controller.criar({
        nome: "Outro Usuário",
        email: "outro@email.com",
        telefone: "85988888888",
        dataNascimento: "2001-02 - 20",
    });
})();