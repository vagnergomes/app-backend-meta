
const culturasServices = require('../services/CulturasServices');


class CulturasController {

    static async getCulturasByAnoBase(req, res) {
        try {
            const { ano_base } = req.params
            if (!ano_base) {
                return res.status(400).json({ mensagem: 'Parâmentro de consulta não encontrado: ANO BASE' });
            }

            const coms = await culturasServices.getCulturasByAnoBase(ano_base);

            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = CulturasController