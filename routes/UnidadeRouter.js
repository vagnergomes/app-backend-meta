const express = require('express');
const router = express.Router();

const unidadeController = require('../controllers/UnidadeController');
const login = require('../middleware/login');

// APENAS O NIVEL ESPEICIFICADO PODE ACESSAR A ROTA
//router.get('/consultor', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0"]), consultorController.getConsultoresAtivos)

router.get('/unidade-consultores/:unidade_cod', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL4"]), unidadeController.getConsultoresPorUnidade)
module.exports = router