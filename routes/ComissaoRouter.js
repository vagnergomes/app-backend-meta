const express = require('express');
const router = express.Router();
const ComissaoController = require('../controllers/ComissaoController');
const login = require('../middleware/login');

// APENAS O NIVEL ESPEICIFICADO PODE ACESSAR A ROTA
router.get('/comissao', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL1"]), ComissaoController.getAllComissao);

module.exports = router