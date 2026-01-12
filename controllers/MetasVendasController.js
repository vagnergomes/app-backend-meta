const metasVendasServices = require('../services/MetasVendasServices');

class MetasVendasController {
    static async getMetasPorClienteConsultor(req, res) {
        try {
            const { consultor_cod, cliente_cod, unidade_cod, ano_base } = req.params
            const coms = await metasVendasServices.getMetasPorClienteConsultor(consultor_cod, cliente_cod, unidade_cod, ano_base);

            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async getMetasDaUnidadePorFamilia(req, res) {
        try {
            const { unidade_cod, ano_base } = req.params
            const coms = await metasVendasServices.getMetasDaUnidadePorFamilia(unidade_cod, ano_base);
            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async getMetasDaUnidadePorGrupo(req, res) {
        try {
            const { unidade_cod, ano_base, familia } = req.params
            const coms = await metasVendasServices.getMetasDaUnidadePorGrupo(unidade_cod, ano_base, familia);
            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async getMetasDoConsultorPorFamilia(req, res) {
        try {
            const { unidade_cod, consultor_cod, ano_base } = req.params
            const coms = await metasVendasServices.getMetasDoConsultorPorFamilia(unidade_cod, consultor_cod, ano_base);
            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }


    static async salvarMetasPorCliente(req, res) {
        try {
            const { consultorId, consultorCod, clienteId, clienteCod, unidadeCod, anoBase, metas } = req.body;
            const resultado = await metasVendasServices.salvarMetasPorCliente(consultorId, consultorCod, clienteId, clienteCod, unidadeCod, anoBase, metas);
            res.status(200).json({ mensagem: 'Metas salvas com sucesso', resultado: resultado });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }


}

module.exports = MetasVendasController