const { Op } = require('sequelize');
const { Nota, Usuario, Tag } = require('../model/modelos.js');
// cria e já exporta a função que será responsável pela criação de nota
exports.cria_get = async function (req, res) {
    const usuarios = await Usuario.findAll();
    const tags = await Tag.findAll();
    const contexto = {
        titulo_pagina: "Criação de Nota",
        usuarios: usuarios.map((u) => u.dataValues),
        tags: tags.map((t) => t.dataValues),
    }
    // renderiza o arquivo dentro da pasta view
    res.render('criaNota', contexto);
}

// cria e já exporta a função que será responsável pela criação de nota
exports.cria_post = async function (req, res) {
    let usuarioId = req.body.usuario_id ? Number(req.body.usuario_id) : null;
    if (!usuarioId) {
        const primeiroUsuario = await Usuario.findOne();
        if (primeiroUsuario) {
            usuarioId = primeiroUsuario.id;
        }
    }

    // cria a nota
    const nova_nota = {
        titulo: req.body.titulo,
        texto: req.body.texto,
        importancia: Number(req.body.importancia),
        usuario_id: usuarioId,
        // não precisamos passar o campo 'lida' por ter valor padrão
    }
    const nota = await Nota.create(nova_nota);

    if (req.body.tags) {
        const tagIds = Array.isArray(req.body.tags) ? req.body.tags.map(Number) : [Number(req.body.tags)];
        await nota.addTags(tagIds);
    }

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

    const usuario = await nota.getUsuario();
    const tags = await nota.getTags();

    const contexto = {
        titulo_pagina: "Consulta a Nota",
        id: nota.id,
        titulo: nota.titulo,
        texto: nota.texto,
        importancia: nota.importancia,
        usuario: usuario ? usuario.dataValues : null,
        tags: tags.map((tag) => tag.dataValues),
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

// cria e já exporta a função responsável pelo povoamento inicial do banco de dados
exports.cria_dados = async function (req, res) {
    const [alice] = await Usuario.findOrCreate({
        where: { email: 'alice@email.com.br' },
        defaults: { nome: 'Alice', sobrenome: 'Costa', email: 'alice@email.com.br' },
    });
    const [ricardo] = await Usuario.findOrCreate({
        where: { email: 'ricardo@email.com.br' },
        defaults: { nome: 'Ricardo', sobrenome: 'Silva', email: 'ricardo@email.com.br' },
    });
    const [mariana] = await Usuario.findOrCreate({
        where: { email: 'mariana@email.com.br' },
        defaults: { nome: 'Mariana', sobrenome: 'Oliveira', email: 'mariana@email.com.br' },
    });

    const [trabalho] = await Tag.findOrCreate({
        where: { tag: 'Trabalho' },
        defaults: { tag: 'Trabalho', cor: '#0dbeffff' },
    });
    const [pessoal] = await Tag.findOrCreate({
        where: { tag: 'Pessoal' },
        defaults: { tag: 'Pessoal', cor: '#ffc043ff' },
    });
    const [urgente] = await Tag.findOrCreate({
        where: { tag: 'Urgente' },
        defaults: { tag: 'Urgente', cor: '#ff3033ff' },
    });

    const notasIniciais = [
        {
            titulo: 'Comprar mantimentos',
            texto: 'Leite, pão, ovos, frutas e vegetais',
            importancia: 1,
            lida: true,
            usuario_id: alice.id,
            tags: [pessoal],
        },
        {
            titulo: 'Reunião com a equipe',
            texto: 'Discutir o progresso do projeto e próximos passos',
            importancia: 5,
            lida: false,
            usuario_id: alice.id,
            tags: [trabalho, urgente],
        },
        {
            titulo: 'Ligar para o encanador',
            texto: 'Agendar conserto do vazamento na cozinha',
            importancia: 4,
            lida: false,
            usuario_id: alice.id,
            tags: [pessoal, urgente],
        },
        {
            titulo: 'Consulta médica',
            texto: 'Check-up anual às 10h',
            importancia: 4,
            lida: false,
            usuario_id: ricardo.id,
            tags: [pessoal],
        },
        {
            titulo: 'Preparar apresentação',
            texto: 'Criar slides para a conferência de tecnologia',
            importancia: 5,
            lida: false,
            usuario_id: ricardo.id,
            tags: [trabalho],
        },
        {
            titulo: 'Renovar seguro do carro',
            texto: 'Verificar opções e renovar antes do vencimento',
            importancia: 3,
            lida: false,
            usuario_id: ricardo.id,
            tags: [urgente],
        },
        {
            titulo: 'Planejar viagem',
            texto: 'Reservar voos e hotéis para as férias de verão',
            importancia: 2,
            lida: false,
            usuario_id: mariana.id,
            tags: [pessoal],
        },
        {
            titulo: 'Pagar contas',
            texto: 'Energia, água, internet e telefone',
            importancia: 4,
            lida: false,
            usuario_id: mariana.id,
            tags: [urgente],
        },
        {
            titulo: 'Aula de yoga',
            texto: 'Participar da aula online às 18h',
            importancia: 1,
            lida: false,
            usuario_id: mariana.id,
            tags: [pessoal],
        },
    ];

    for (const dados of notasIniciais) {
        const [nota] = await Nota.findOrCreate({
            where: { titulo: dados.titulo },
            defaults: {
                titulo: dados.titulo,
                texto: dados.texto,
                importancia: dados.importancia,
                lida: dados.lida,
                usuario_id: dados.usuario_id,
            },
        });
        await nota.addTags(dados.tags);
    }

    res.redirect('/');
}

// cria e já exporta a função responsável pela exibição de relatórios dinâmicos
exports.relatorio = async function (req, res) {
    const totalUsuarios = await Usuario.count();
    const totalNotas = await Nota.count();
    const totalTags = await Tag.count();

    const usuarios = await Usuario.findAll();
    const notasPorUsuario = [];
    for (const usuario of usuarios) {
        const quantidade = await usuario.countNota();
        notasPorUsuario.push({
            nome: usuario.nome,
            quantidade: quantidade,
        });
    }

    const tags = await Tag.findAll();
    const notasPorTag = [];
    for (const tag of tags) {
        const quantidade = await tag.countNota();
        notasPorTag.push({
            tag: tag.tag,
            cor: tag.cor,
            quantidade: quantidade,
        });
    }

    const contexto = {
        titulo_pagina: "Relatório de Dados Cadastrados",
        totalUsuarios: totalUsuarios,
        totalNotas: totalNotas,
        totalTags: totalTags,
        notasPorUsuario: notasPorUsuario,
        notasPorTag: notasPorTag,
    };

    res.render('relatorio', contexto);
}

// cria e já exporta a função responsável pela consulta às notas mais importantes
exports.importantes = async function (req, res) {
    const notas = await Nota.findAll({
        attributes: ['id', 'titulo', 'importancia'],
        where: {
            importancia: { [Op.between]: [4, 5] },
        },
    });

    const contexto = {
        titulo_pagina: "Notas com Maior Importância",
        notas: notas.map((nota) => nota.dataValues),
    };

    res.render('notasImportantes', contexto);
}