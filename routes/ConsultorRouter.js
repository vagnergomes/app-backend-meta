const express = require('express');
const router = express.Router();

const consultorController = require('../controllers/ConsultorController');
const login  = require('../middleware/login');

// APENAS O NIVEL ESPEICIFICADO PODE ACESSAR A ROTA
router.get('/consultor', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0"]), consultorController.getConsultoresAtivos)


module.exports = router