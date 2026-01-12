// services/UsuarioService.js

const sql = require('mssql');
const connection = require('../config/sqlserver');


class MetasVendasServices {

    static async getMetasPorClienteConsultor(consultor, cliente, unidade, ano) {
        const NOME_DA_SP = 'SP_BUSCAR_METAS_POR_CLIENTE_CONSULTOR';

        try {
            const conexao = new connection();
            await conexao.conectar();
            const request = conexao.pool.request();

            request.input('ConsultorCod', sql.VarChar(20), consultor);
            request.input('ClienteCod', sql.VarChar(20), cliente);
            request.input('UnidadeCod', sql.VarChar(20), unidade);
            request.input('AnoBase', sql.Int, ano);

            const result = await request.execute(NOME_DA_SP);

            return result.recordset;

        } catch (error) {

            throw error;
        }
    }

    static async getMetasDaUnidadePorFamilia(unidade, ano) {
        const NOME_DA_SP = 'SP_BUSCAR_METAS_DA_UNIDADE_POR_FAMILIA';

        try {
            const conexao = new connection();
            await conexao.conectar();
            const request = conexao.pool.request();

            request.input('UnidadeCod', sql.VarChar(20), unidade);
            request.input('AnoBase', sql.Int, ano);

            const result = await request.execute(NOME_DA_SP);

            return result.recordset;

        } catch (error) {
            throw error;
        }
    }

    static async getMetasDaUnidadePorGrupo(unidade, ano, familia) {
        const NOME_DA_SP = 'SP_BUSCAR_METAS_DA_UNIDADE_POR_GRUPO';

        try {
            const conexao = new connection();
            await conexao.conectar();
            const request = conexao.pool.request();

            request.input('UnidadeCod', sql.VarChar(20), unidade);
            request.input('AnoBase', sql.Int, ano);
            request.input('Familia', sql.VarChar(30), familia);

            const result = await request.execute(NOME_DA_SP);

            return result.recordset;

        } catch (error) {
            throw error;
        }
    }

    static async getMetasDoConsultorPorFamilia(unidade, consultor, ano) {
        const NOME_DA_SP = 'SP_BUSCAR_METAS_DO_CONSULTOR_POR_FAMILIA';

        try {
            const conexao = new connection();
            await conexao.conectar();
            const request = conexao.pool.request();

            request.input('UnidadeCod', sql.VarChar(20), unidade);
            request.input('ConsultorCod', sql.VarChar(20), consultor);
            request.input('AnoBase', sql.Int, ano);

            const result = await request.execute(NOME_DA_SP);

            return result.recordset;

        } catch (error) {
            throw error;
        }
    }

    // Exemplo conceitual da rota /api/salvar-metas no Node.js
    static async salvarMetasPorCliente(consultorId, consultorCod, clienteId, clienteCod, unidadeCod, anoBase, metas) {
        const NOME_DA_SP = 'SP_SALVAR_METAS_POR_CLIENTE';
        const conexao = new connection();
        await conexao.conectar();

        try {

            // Loop através de todas as metas que o usuário preencheu/modificou
            for (const meta of metas) {

                // Verifica se o ValorMeta é positivo (para não salvar metas zeradas)
                if (meta.ValorMeta >= 0) {
                    const request = conexao.pool.request();
                    request.input('ConsultorID', sql.Int, consultorId)
                    request.input('ConsultorCod', sql.VarChar(20), consultorCod)
                    request.input('ClienteID', sql.Int, clienteId)
                    request.input('ClienteCod', sql.VarChar(20), clienteCod)
                    request.input('UnidadeCod', sql.VarChar(20), unidadeCod)
                    request.input('AnoBase', sql.Int, anoBase)
                    request.input('IDMetaRef', sql.Int, meta.IDMetaRef) // FK da tabela de referência
                    request.input('ValorMeta', sql.Decimal(18, 2), meta.ValorMeta)

                    await request.execute(NOME_DA_SP);
                }
                // Opcional: Se ValorMeta for 0 e o registro existir (usando meta.idRegistroSalvo),
                // posso executar um DELETE aqui para limpar metas zeradas.
            }
            return { message: "Metas salvas com sucesso!" };

        } catch (error) {

            throw new Error("Falha no salvamento.");
        }
    }

}

module.exports = MetasVendasServices;
