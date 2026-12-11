var express = require('express');
var router = express.Router();
var controllerNota = require('../controller/controllerNota.js')

/* GET Cria Nota. */
router.get('/cria', controllerNota.cria_get);

/* POST Cria Nota. */
router.post('/cria', controllerNota.cria_post)

/* GET Consulta Nota. */
router.get('/consulta/:id', controllerNota.consulta);

/* GET Altera Nota. */
router.get('/altera/:id', controllerNota.altera_get);

/* POST Altera Nota. */
router.post('/altera/:id', controllerNota.altera_post);

/* GET Exclui Nota. */
router.get('/deleta/:id', controllerNota.deleta);

/* GET Nota Lida. */
router.get('/lida/:id', controllerNota.lida);

/* GET Nota Não Lida. */
router.get('/naolida/:id', controllerNota.naolida);

/* GET Povoar Banco de Dados. */
router.get('/criadados', controllerNota.cria_dados);

/* GET Relatório de Dados Cadastrados. */
router.get('/relatorio', controllerNota.relatorio);

/* GET Notas Mais Importantes. */
router.get('/importantes', controllerNota.importantes);

module.exports = router;