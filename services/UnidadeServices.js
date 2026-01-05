const sql = require('mssql');
const connection = require('../config/sqlserver');

class UnidadeServices {

  static async getConsultoresPorUnidade(unidade_cod) {
    try {
      const conexao = new connection();
      await conexao.conectar();
      const query = 'SELECT  *  FROM VW_TCA_USUARIOS WHERE PERFIL_ID = 5 AND SAP_COD_VENDEDOR IS NOT NULL AND UNIDADE_COD = @unidade_cod'; // cod 5 apenas para perfil de consultores.

      const request = conexao.pool.request();
      request.input('unidade_cod', sql.VarChar, unidade_cod);

      const result = await request.query(query)

      return (await result).recordsets;
    } catch (error) {
      throw new Error(`Erro ao buscar os itens: ${error.message}`);
    }
  };

}

module.exports = UnidadeServices