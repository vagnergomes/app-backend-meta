const ClienteCulturasServices = require('../services/ClienteCulturasServices');
const clienteCulturasServices = require('../services/ClienteCulturasServices');

class ClienteCulturaController {

    static async getClienteCulturas(req, res) {
        try {
            const coms = await clienteCulturasServices.getClienteCulturas();
            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async getClienteCulturasByCod(req, res) {
        try {
            const { ano_base, cod } = req.params
            const coms = await clienteCulturasServices.getClienteCulturasByCod(ano_base, cod);
            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async salvar(req, res) {
        const { cod_cliente, cod_cultura } = req.body
        try {
            if (!cod_cliente || !cod_cultura) {
                return res.status(400).json({ mensagem: 'Preencha todos os campos.' });
            }

            const res_id = await ClienteCulturasServices.salvar(req);

            if (res_id && res_id > 0) {
                res.status(201).json({ message: 'Salvo com sucesso.' })
            } else {
                res.status(500).json({ erro: 'Erro ao salvar: ', res_id });
            }
        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    }

    static async delete(req, res) {
        const { id } = req.params;
        try {
            if (!id) {
                return res.status(400).json({ mensagem: 'Item não encontrado.' });
            };
            const result = await ClienteCulturasServices.deletar(id);

            if (result.rowsAffected[0] > 0) {
                return res.status(200).json({ mensagem: 'Excluído com sucesso.' });
            } else {
                return res.status(500).json({ erro: result });
            }
        } catch (erro) {
            res.status(500).json({ mensagem: erro.mensagem });
        }
    }
}

module.exports = ClienteCulturaController