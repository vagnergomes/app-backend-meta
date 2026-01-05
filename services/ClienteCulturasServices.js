
const sql = require('mssql');
const connection = require('../config/sqlserver');

const ClienteCultura = require('../models/ClienteCulturas')

class ClienteCulturasServices {

  static async getAllClienteCulturas() {
    try {
      const conexao = new connection();
      await conexao.conectar();
      const rows = conexao.query('SELECT * FROM VW_CLIENTE_CULTURAS');

      return (await rows).recordsets;
    } catch (error) {
      throw new Error(`Erro ao buscar todos os itens: ${error.message}`);
    }
  };

  static async getClienteCulturasByCod(ano_base, cod_cliente) {
    try {
      const conexao = new connection();
      await conexao.conectar();

      const query = 'SELECT * ' +
        ' FROM VW_CLIENTE_CULTURAS WHERE cod_cliente = @cod_cliente AND ano_base = @ano_base';

      const request = conexao.pool.request();
      request.input('cod_cliente', sql.VarChar, cod_cliente);
      request.input('ano_base', sql.VarChar, ano_base);

      const result = await request.query(query)

      return result.recordset;
    } catch (error) {
      throw new Error(`Erro ao buscar todos os itens: ${error.message}`);
    }
  }


  static async salvar(req) {
    const { cod_consultor, cod_cliente, cod_cultura, cultura, cod_unidade, unidade,
      data, area, ano_base, safra_tipo, safra_base, cod_pai, revisao, cod_cultura_rev,
      cultura_rev, area_rev, data_rev } = req.body
    const conexao = new connection();
    try {

      await conexao.conectar();
      const new_cultura = new ClienteCultura(req.body);
      //const query = 'INSERT INTO Usuario (nome, email, senha) OUTPUT INSERTED.id Values(@nome,@email,@senha)';
      const query =
        'BEGIN TRANSACTION; ' +
        ' INSERT INTO TB_CLIENTE_CULTURAS ' +
        '  (cod_consultor, cod_cliente, cod_cultura, cultura, cod_unidade, unidade, data, area, ano_base, safra_tipo, safra_base, cod_pai, revisao, cod_cultura_rev, cultura_rev, area_rev, data_rev) ' +
        ' Values( ' +
        '  @cod_consultor,@cod_cliente,@cod_cultura,@cultura,@cod_unidade,@unidade,@data,@area,@ano_base,@safra_tipo,@safra_base,@cod_pai,@revisao,@cod_cultura_rev,@cultura_rev,@area_rev,@data_rev); SELECT SCOPE_IDENTITY() AS ID; COMMIT;';
      const request = conexao.pool.request();
      request.input('cod_consultor', sql.VarChar, new_cultura.cod_consultor);
      request.input('cod_cliente', sql.VarChar, new_cultura.cod_cliente);
      request.input('cod_cultura', sql.VarChar, new_cultura.cod_cultura);
      request.input('cultura', sql.VarChar, new_cultura.cultura);
      request.input('cod_unidade', sql.VarChar, new_cultura.cod_unidade);
      request.input('unidade', sql.VarChar, new_cultura.unidade);
      request.input('data', sql.VarChar, new_cultura.data);
      request.input('area', sql.Float, new_cultura.area);
      request.input('ano_base', sql.VarChar, new_cultura.ano_base);
      request.input('safra_tipo', sql.VarChar, new_cultura.safra_tipo);
      request.input('safra_base', sql.VarChar, new_cultura.safra_base);
      request.input('cod_pai', sql.VarChar, new_cultura.cod_pai);
      request.input('revisao', sql.VarChar, new_cultura.revisao);
      request.input('cod_cultura_rev', sql.VarChar, new_cultura.cod_cultura_rev);
      request.input('cultura_rev', sql.VarChar, new_cultura.cultura_rev);
      request.input('area_rev', sql.Float, new_cultura.area_rev);
      request.input('data_rev', sql.VarChar, new_cultura.data_rev);

      const result = await request.query(query);
      return result.recordset[0].ID;
    } catch (error) {
      throw new Error(`Erro ao salvar: ${error.message}`)
    } finally {
      await conexao.desconectar?.(); // Certifique-se de encerrar a conexão se necessário
    }
  };

  // deleta na tabela usuario e usuario_roles
  static async deletar(id) {

    try {
      const conexao = new connection();
      await conexao.conectar();
      const query = 'DELETE from TB_CLIENTE_CULTURAS WHERE id = @id;';

      const request = conexao.pool.request();
      request.input('id', sql.Int, id);
      const result = await request.query(query);

      if (result.affectedRows === 0) {
        throw new Error('Item não encontrado.');
      };

      return result;

    } catch (error) {
      throw new Error(`Erro ao deletar. ${error.message}`);
    }
  }

  // Outros métodos de serviço, como criar, atualizar ou deletar usuário.
}

module.exports = ClienteCulturasServices;
