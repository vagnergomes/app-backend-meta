// oracledb.js

const oracledb = require('oracledb');
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT; // Define o formato de saída como objetos (mais parecido com o mssql)

// Configurações de conexão com o Oracle
const config = {
  user: process.env.ORACLE_DB_USER,
  password: process.env.ORACLE_DB_PASSWORD,
  // Para conexões simples (sem TNSNAMES.ORA): host:port/service_name
  connectString: `${process.env.ORACLE_DB_HOST}:${process.env.ORACLE_DB_PORT}/${process.env.ORACLE_DB_SERVICE}`,
  poolMin: 10,  // Mínimo de conexões no pool
  poolMax: 10,  // Máximo de conexões no pool
  poolIncrement: 0, // Não aumentar o pool automaticamente
};

class oracleDB {
  constructor() {
    this.config = config;
    this.pool = null;
  }

  /**
   * Inicializa o pool de conexões.
   * Em Node.js, a inicialização do pool é um passo único e essencial.
   */
  async conectar() {
    try {
      // 1. Cria o pool de conexões
      this.pool = await oracledb.createPool(this.config);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Fecha o pool de conexões.
   */
  async fecharConexao() {
    try {
      if (this.pool) {
        // 2. Termina o pool
        await this.pool.close();
        this.pool = null;
      }
    } catch (error) {
      throw error;
    }
  }

  /**
   * Executa uma consulta SQL. Obtém uma conexão do pool automaticamente.
   * @param {string} sqlQuery A query SQL a ser executada.
   * @returns {object} O resultado da consulta.
   */
  async query(sqlQuery) {
    let connection;
    try {
      if (!this.pool) {
        throw new Error("O pool de conexões não foi inicializado. Chame 'conectar()' primeiro.");
      }
      
      // 3. Obtém uma conexão do pool
      connection = await this.pool.getConnection();

      // 4. Executa a query
      const result = await connection.execute(sqlQuery);
      
      // O oracledb retorna um objeto com 'rows' (os dados)
      return result.rows; 
      
    } catch (error) {
      throw error;
    } finally {
      // 5. SEMPRE fecha/retorna a conexão para o pool
      if (connection) {
        try {
          await connection.close();
        } catch (error) {
        }
      }
    }
  }
}

module.exports = oracleDB;