const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/UsuarioController');
const login = require('../middleware/login');


// APENAS O NIVEL ESPEICIFICADO PODE ACESSAR A ROTA
router.get('/dados-usuario-logado', login.obrigatorio, usuarioController.getDadosUsuario);

module.exports = router