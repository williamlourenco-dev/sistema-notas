const Nota = require('../model/modelos.js');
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
    // cria a nota nota
    const nova_nota = {
        titulo: req.body.titulo,
        texto: req.body.texto,
        importancia: Number(req.body.importancia),
        // não precisamos passar o campo 'lida' por ter valor padrão
    }
    await Nota.create(nova_nota)
    // redireciona para a página principal
    res.redirect('/')
}

// função auxiliar para atualizar o status de leitura da nota
async function alteraStatus(id, lida) {
    await Nota.update(
        { lida: lida },
        { where: { id: id } },
    );
}

// cria e já exporta a função que será responsável pela consulta a nota
exports.consulta = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    var nota = await Nota.findByPk(id)
    await Nota.update(
        { lida: true },
        { where: { id: id } },
    )
    contexto = {
        titulo_pagina: "Consulta a Nota",
        id: nota.id,
        titulo: nota.titulo,
        texto: nota.texto,
        importancia: nota.importancia,
    }
    // renderiza o arquivo dentro da pasta view
    res.render('consultaNota', contexto)
}

// cria e já exporta a função que será responsável pela alteração de nota
exports.altera_get = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id

    var nota = await Nota.findByPk(id)

    contexto = {
        titulo_pagina: "Altera a Nota",
        id: nota.id,
        titulo: nota.titulo,
        texto: nota.texto,
        importancia: nota.importancia,
        lida: nota.lida
    }

    // renderiza o arquivo dentro da pasta view
    res.render('alteraNota', contexto)
}

// cria e já exporta a função que será responsável pela alteração de nota
exports.altera_post = async function (req, res) {
    // cria nota com dados do formulário
    const nova_nota = {
        titulo: req.body.titulo,
        texto: req.body.texto,
        importancia: Number(req.body.importancia),
        lida: req.body.lida === 'on' ? true : false
    }
    // atualiza a nota com os dados do formulário
    await Nota.update(
        nova_nota,
        { where: { id: req.body.id } },
    )
    // redireciona para a página principal
    res.redirect('/')
}

// cria e já exporta a função que será responsável pela exclusão da nota
exports.deleta = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    await Nota.destroy({
        where: { id: id },
    });
    // redireciona para a página principal
    res.redirect('/');
}

// cria e já exporta a função que será responsável por marcar a nota como lida
exports.lida = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    await alteraStatus(id, true);
    // redireciona para a página principal
    res.redirect('/');
}

// cria e já exporta a função que será responsável por marcar a nota como não lida
exports.naolida = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    await alteraStatus(id, false);
    // redireciona para a página principal
    res.redirect('/');
}