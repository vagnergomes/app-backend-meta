const sql = require('mssql');
const connection = require('../config/sqlserver');

class CulturasServices {

  static async getCulturasByAnoBase(ano_base) {
    try {
      const conexao = new connection();
      await conexao.conectar();
      const query = 'SELECT DISTINCT COD, NOME_CULTURA, ABREVIACAO, SAFRA_TIPO, ANO_BASE   FROM TB_CULTURAS where ano_base = @ano_base';

      const request = conexao.pool.request();
      request.input('ano_base', sql.VarChar, ano_base);

      const result = await request.query(query)

      return (await result).recordsets;
    } catch (error) {
      throw new Error(`Erro ao buscar os itens: ${error.message}`);
    }
  };

}

module.exports = CulturasServices