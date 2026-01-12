const clientesServices = require('../services/ClientesServices');

class ClientesController {
    static async getAllClientes(req, res) {
        try {
            const coms = await clientesServices.getAllClientes();
            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }


    static async getClientesPorConsultor(req, res) {
        try {
            const { consultor_cod, unidade_cod } = req.params
            if (!consultor_cod) {
                return res.status(400).json({ mensagem: 'Parâmentro de consulta não encontrado: unidade_cod' });
            }

            const coms = await clientesServices.getClientesPorConsultor(consultor_cod, unidade_cod);

            res.status(200).json(coms);

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = ClientesController