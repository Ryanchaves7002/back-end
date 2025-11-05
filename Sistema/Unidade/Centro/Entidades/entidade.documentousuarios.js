export class DocumentoUsuario {
  constructor(
    iddocumentousuario,
    tipodedocumento,
    numerodedocumento
  ) {
    // se não passar id, gera automático
    this.iddocumentousuario = iddocumentousuario || Date.now(); 
    this.tipodedocumento = tipodedocumento;
    this.numerodedocumento = numerodedocumento;
  }
}
