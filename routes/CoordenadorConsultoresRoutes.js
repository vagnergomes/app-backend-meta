const express = require('express');
const router = express.Router();
const clientesController = require('../controllers/ClientesController');
const login = require('../middleware/login');


// APENAS O NIVEL ESPEICIFICADO PODE ACESSAR A ROTA
router.get('/coord-consultores', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_CC"]), clientesController.getAllClientes);

module.exports = router