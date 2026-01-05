const express = require('express');
const router = express.Router();

const culturasController = require('../controllers/CulturasController');
const login = require('../middleware/login');

// APENAS O NIVEL ESPEICIFICADO PODE ACESSAR A ROTA
router.get('/culturas/:ano_base', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0"]), culturasController.getCulturasByAnoBase)

module.exports = router