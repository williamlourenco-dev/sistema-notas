// Neste arquivo serão definidos todos os modelos de dados da aplicação
class Nota {
    constructor(chave, titulo, texto, lida = false) {
        this._chave = chave;
        this._titulo = titulo;
        this._texto = texto;
        this._lida = Boolean(lida);
    }
    get chave() {
        return this._chave;
    }
    get titulo() {
        return this._titulo;
    }
    get texto() {
        return this._texto;
    }
    get lida() {
        return this._lida;
    }
    set titulo(novoTitulo) {
        this._titulo = novoTitulo;
    }
    set texto(novoTexto) {
        this._texto = novoTexto;
    }
    set lida(novoLida) {
        this._lida = Boolean(novoLida);
    }
}
module.exports = Nota