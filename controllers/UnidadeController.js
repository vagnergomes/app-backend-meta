const unidadeServices = require('../services/UnidadeServices');

class unidadeController {


    static async getConsultoresPorUnidade(req, res) {
        try {
            const { unidade_cod } = req.params
            if (!unidade_cod) {
                return res.status(400).json({ mensagem: 'Parâmentro de consulta não encontrado: unidade_cod' });
            }

            const coms = await unidadeServices.getConsultoresPorUnidade(unidade_cod);

            res.status(200).json(coms);

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}


module.exports = unidadeController