class UsuarioController {
      constructor(criarUsuarioCasoDeUso){
            this.criarUsuario = criarUsuarioCasoDeUso;
        }
        async criar(req){
            try{
                const usuario = await this.criarUsuario.executar(req);
                console.log('Usuário criado com sucesso:', usuario);
            } catch(error){
                console.error('Erro ao criar usuário:', error.message);
            }
        }
}
module.exports = UsuarioController;