const sql = require('mssql');
const connection = require('../config/sqlserver');

class ConsultorServices {

  static async getConsultoresAtivos() {
    try {
      const conexao = new connection();
      await conexao.conectar();
      const query = 'SELECT * FROM VW_CRM_CONSULTORES ';

      const request = conexao.pool.request();

      const result = await request.query(query)

      return (await result).recordsets;
    } catch (error) {
      throw new Error(`Erro ao buscar os itens: ${error.message}`);
    }
  };

}

module.exports = ConsultorServices