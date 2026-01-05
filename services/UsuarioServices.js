const sql = require('mssql');
const connection = require('../config/sqlserver');

class UsuarioServices {

  static async getDadosUsuario(email) {
    try {
      const conexao = new connection();
      await conexao.conectar();
      const query = 'SELECT  *  FROM VW_TCA_USUARIOS where USUARIO_EMAIL = @email';

      const request = conexao.pool.request();
      request.input('email', sql.VarChar, email);

      const result = await request.query(query)

      return (await result).recordsets;
    } catch (error) {
      throw new Error(`Erro ao buscar os itens: ${error.message}`);
    }
  };

}

module.exports = UsuarioServices