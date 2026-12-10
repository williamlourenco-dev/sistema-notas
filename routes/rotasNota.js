var express = require('express');
var router = express.Router();
var controllerNota = require('../controller/controllerNota.js')

/* GET Cria Nota. */
router.get('/cria', controllerNota.cria_get);

/* POST Cria Nota. */
router.post('/cria', controllerNota.cria_post)

/* GET Consulta Nota. */
router.get('/consulta/:chave_nota', controllerNota.consulta);

/* GET Altera Nota. */
router.get('/altera/:chave_nota', controllerNota.altera_get);

/* POST Altera Nota. */
router.post('/altera/:chave_nota', controllerNota.altera_post);

/* GET Confirma Exclusão da Nota. */
router.get('/deleta/:chave_nota', controllerNota.deleta_get);

/* POST Exclui Nota. */
router.post('/deleta/:chave_nota', controllerNota.deleta_post);

/* GET Nota Lida. */
router.get('/lida/:chave_nota', controllerNota.lida);

/* GET Nota Não Lida. */
router.get('/naolida/:chave_nota', controllerNota.naolida);

module.exports = router;