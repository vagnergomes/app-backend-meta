const ComissaoServices = require('../services/ComissaoServices');

class ComissaoController {
    static async getAllComissao(req, res) {
        try {
            const coms = await ComissaoServices.getAllComissao();
            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = ComissaoController