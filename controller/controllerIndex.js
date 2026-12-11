// importação dos operadores e modelos do Sequelize
const { Op } = require('sequelize');
const { Nota } = require('../model/modelos.js');
// cria e já exporta a função que será responsável pela tela principal
exports.tela_principal = async function (req, res) {
    const pesquisa = req.body && req.body.pesquisa ? req.body.pesquisa.trim() : '';

    // lista todas as notas ou filtra pelo título utilizando o método findAll e Op.substring do Sequelize
    const notas = pesquisa
        ? await Nota.findAll({
            where: {
                titulo: { [Op.substring]: pesquisa },
            },
        })
        : await Nota.findAll();

    const contexto = {
        titulo_pagina: "Gerenciador de Notas de Texto",
        notas: notas,
        pesquisa: pesquisa,
    }
    // renderiza o arquivo index.hbs, dentro da pasta view
    res.render('index', contexto);
}

exports.sobre = async function (req, res) {
    const contexto = {
        titulo_pagina: "Sobre o Aplicativo",
    }
    // renderiza o arquivo sobre.hbs, dentro da pasta view
    res.render('sobre', contexto);
}