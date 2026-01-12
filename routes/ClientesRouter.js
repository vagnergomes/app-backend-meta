const express = require('express');
const router = express.Router();
const clientesController = require('../controllers/ClientesController');
const login = require('../middleware/login');

// APENAS O NIVEL ESPEICIFICADO PODE ACESSAR A ROTA
router.get('/clientes', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0"]), clientesController.getAllClientes);
router.get('/consultor-clientes-tca/:consultor_cod/:unidade_cod', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL4"]), clientesController.getClientesPorConsultor)

module.exports = router