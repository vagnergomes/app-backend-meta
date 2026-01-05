const express = require('express');
const router = express.Router();

const clienteCulturasController = require('../controllers/ClienteCulturasController');
const login = require('../middleware/login');

// APENAS O NIVEL ESPEICIFICADO PODE ACESSAR A ROTA
router.get('/cliente-culturas/:ano_base/:cod', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL1"]), clienteCulturasController.getClienteCulturasByCod)
router.post('/cliente-culturas', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL0"]), clienteCulturasController.salvar)
router.delete('/cliente-culturas/:id', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL1"]), clienteCulturasController.delete)

module.exports = router