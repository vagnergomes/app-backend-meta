const consultorServices = require('../services/ConsultorServices');

class ConsultorController {
    static async getConsultoresAtivos(req, res) {
        try {
            const coms = await consultorServices.getConsultoresAtivos();

            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

}


module.exports = ConsultorController