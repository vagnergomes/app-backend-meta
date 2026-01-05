
const usuarioServices = require('../services/UsuarioServices');

class UsuarioController {

    static async getDadosUsuario(req, res) {
        try {
            const { email } = req.body
            if (!email) {
                return res.status(400).json({ mensagem: 'Parâmentro de consulta não encontrado: email' });
            }
            const coms = await usuarioServices.getDadosUsuario(email);

            res.status(200).json(coms);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = UsuarioController