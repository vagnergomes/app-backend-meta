const express = require('express');
const router = express.Router();
const metasVendasController = require('../controllers/MetasVendasController');
const login = require('../middleware/login');

// APENAS O NIVEL ESPEICIFICADO PODE ACESSAR A ROTA
router.get('/metas-vendas-cliente/:consultor_cod/:cliente_cod/:unidade_cod/:ano_base', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL4"]), metasVendasController.getMetasPorClienteConsultor);
router.get('/metas-vendas-un-familia/:unidade_cod/:ano_base', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL4"]), metasVendasController.getMetasDaUnidadePorFamilia);
router.get('/metas-vendas-un-grupo/:unidade_cod/:ano_base/:familia', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL4"]), metasVendasController.getMetasDaUnidadePorGrupo);
router.get('/metas-vendas-consultor-familia/:unidade_cod/:consultor_cod/:ano_base', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL4"]), metasVendasController.getMetasDoConsultorPorFamilia);


router.post('/salvar-metas-cliente', login.obrigatorio, login.permissao(["APPS_ADMIN", "APPS_NIVEL0", "APPS_NIVEL4"]), metasVendasController.salvarMetasPorCliente);

module.exports = router