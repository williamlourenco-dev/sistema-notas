// Neste arquivo serão definidos todos os modelos de dados da aplicação
class Nota {
    constructor(chave, titulo, texto, lida = false, importancia = 1) {
        this._chave = chave;
        this._titulo = titulo;
        this._texto = texto;
        this._lida = Boolean(lida);
        this._importancia = Number(importancia);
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
    get importancia() {
        return this._importancia;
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
    set importancia(novaImportancia) {
        this._importancia = Number(novaImportancia);
    }
}
module.exports = Nota