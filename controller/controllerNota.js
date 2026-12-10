// importação da classe que gerencia as notas na memória
const notas = require('../model/notaMemoria.js')
// cria e já exporta a função que será responsável pela criação de nota
exports.cria_get = async function (req, res) {
    contexto = {
        titulo_pagina: "Criação de Nota",
    }
    // renderiza o arquivo dentro da pasta view
    res.render('criaNota', contexto);
}

// cria e já exporta a função que será responsável pela criação de nota
exports.cria_post = async function (req, res) {
    // obtém as informações do formulário
    var chave = req.body.chave
    var titulo = req.body.titulo
    var texto = req.body.texto
    var importancia = Number(req.body.importancia)

    // cria a nota nota
    await notas.cria(chave, titulo, texto, importancia);

    // redireciona para a página principal
    res.redirect('/');
}

// função auxiliar para atualizar o status de leitura da nota
async function alteraStatus(chave, lida) {
    var nota = await notas.consulta(chave);
    await notas.atualiza(nota.chave, nota.titulo, nota.texto, lida, nota.importancia);
    return nota;
}

// cria e já exporta a função que será responsável pela consulta a nota
exports.consulta = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    var nota = await alteraStatus(chave, true);

    contexto = {
        titulo_pagina: "Consulta a Nota",
        chave: nota.chave,
        titulo: nota.titulo,
        texto: nota.texto,
        importancia: nota.importancia,
    }
    // renderiza o arquivo dentro da pasta view
    res.render('consultaNota', contexto);
}

// cria e já exporta a função que será responsável pela alteração de nota
exports.altera_get = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave);
    contexto = {
        titulo_pagina: "Altera a Nota",
        chave: nota.chave,
        titulo: nota.titulo,
        texto: nota.texto,
        lida: nota.lida,
        importancia: nota.importancia,
    }
    // renderiza o arquivo dentro da pasta view
    res.render('alteraNota', contexto);
}

// cria e já exporta a função que será responsável pela alteração de nota
exports.altera_post = async function (req, res) {
    // obtem as informações do formulário
    var chave = req.body.chave
    var titulo = req.body.titulo
    var texto = req.body.texto
    var lida = Boolean(req.body.lida)
    var importancia = Number(req.body.importancia)

    // atualiza a nota com a chave
    await notas.atualiza(chave, titulo, texto, lida, importancia);

    // redireciona para a página principal
    res.redirect('/');
}

// cria e já exporta a função que será responsável pela confirmação de exclusão da nota
exports.deleta_get = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave);
    contexto = {
        titulo_pagina: "Confirma Exclusão da Nota",
        chave: nota.chave,
        titulo: nota.titulo,
    }
    // renderiza o arquivo dentro da pasta view
    res.render('deletaNota', contexto);
}

// cria e já exporta a função que será responsável pela exclusão da nota
exports.deleta_post = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    await notas.deleta(chave);
    // redireciona para a página principal
    res.redirect('/');
}

// cria e já exporta a função que será responsável por marcar a nota como lida
exports.lida = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    await alteraStatus(chave, true);
    // redireciona para a página principal
    res.redirect('/');
}

// cria e já exporta a função que será responsável por marcar a nota como não lida
exports.naolida = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    await alteraStatus(chave, false);
    // redireciona para a página principal
    res.redirect('/');
}