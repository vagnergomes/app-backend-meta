const jwt = require('jsonwebtoken');
const ActiveDirectory = require('activedirectory2');
const dotenv = require('dotenv');
dotenv.config();


// Configuração do Active Directory
const config = {
    url: process.env.AD_URL,
    baseDN: process.env.AD_BASE_DN,
    username: process.env.AD_USER,
    password: process.env.AD_PASSWORD
};
const ad = new ActiveDirectory(config);

const usuarioService = require('../services/UsuarioServices');

// Função para autenticar no AD
function autenticarAD(username, password) {
    return new Promise((resolve, reject) => {
        ad.authenticate(username, password, (err, auth) => {
            if (err) {
                return reject("Erro na autenticação: " + err);
            }
            if (auth) {
                // Buscar os grupos do usuário
                ad.getGroupMembershipForUser(username, async (err, groups) => {
                    let permissao = "APPS_NIVELZ";
                    if (err) {
                        return reject(err);
                    }
                    if (!groups) {
                        return resolve({ usuario_id: [], username, grupos_ad: [], permissao, perfils_tca: [], unidades_tca: [], sap_cod_vendedor: [], sap_id_antigo: [] });
                    }

                    const dadosUsuarioTCA = await usuarioService.getDadosUsuario(username);

                    // Normaliza: pode vir como [ [ {...}, {...} ] ] ou diretamente [ {...}, {...} ]
                    let items = [];
                    if (Array.isArray(dadosUsuarioTCA) && dadosUsuarioTCA.length === 1 && Array.isArray(dadosUsuarioTCA[0])) {
                        items = dadosUsuarioTCA[0];
                    } else if (Array.isArray(dadosUsuarioTCA)) {
                        items = dadosUsuarioTCA.flat(); // tenta achatar níveis
                    } else if (dadosUsuarioTCA && Array.isArray(dadosUsuarioTCA.rows)) {
                        items = dadosUsuarioTCA.rows.flat();
                    } else {
                        items = [];
                    }

                    // Extrai PERFIL_ID e USUARIO_EMAIL com nomes alternativos (maiúsculas/minúsculas)
                    const usuarioIdFrom = (r) => (r?.USUARIO_ID ?? r?.usuario_id ?? r?.usuarioId ?? null);
                    const perfilIdFrom = (r) => (r?.PERFIL_ID ?? r?.perfil_id ?? r?.perfilId ?? null);
                    const unidadeCodFrom = (r) => (r?.UNIDADE_COD ?? r?.unidade_cod ?? r?.unidadeCod ?? null);
                    const unidadeNomeFrom = (r) => (r?.UNIDADE_NOME ?? r?.unidade_nome ?? r?.unidadeNome ?? null);
                    const sapCodVendedorFrom = (r) => (r?.SAP_COD_VENDEDOR ?? r?.sap_cod_vendedor ?? r?.sapCodVendedor ?? null);
                    const sapIdAntigoFrom = (r) => (r?.SAP_ID_ANTIGO ?? r?.sap_id_antigo ?? r?.sapIdAntigo ?? null);

                    const lista_usuario_id = Array.from(new Set(
                        items
                            .map(usuarioIdFrom)
                            .filter(v => v !== undefined && v !== null)
                    ));

                    const perfils_tca = Array.from(new Set(
                        items
                            .map(perfilIdFrom)
                            .filter(v => v !== undefined && v !== null)
                    ));

                    const unidades_tca = Array.from(
                        new Map(
                            items
                                .map(r => ({
                                    cod: unidadeCodFrom(r),
                                    nome: unidadeNomeFrom(r)
                                }))
                                .filter(u => u.cod !== undefined && u.cod !== null && u.nome !== undefined && u.nome !== null)
                                .map(u => [u.cod, { cod: String(u.cod).trim(), nome: String(u.nome).trim() }])
                        ).values()
                    );

                    const lista_sap_cod_vend = Array.from(new Set(
                        items
                            .map(sapCodVendedorFrom)
                            .filter(v => v !== undefined && v !== null)
                    ));

                    const lista_sap_id_antigo = Array.from(new Set(
                        items
                            .map(sapIdAntigoFrom)
                            .filter(v => v !== undefined && v !== null)
                    ));


                    if (perfils_tca.includes(2) || perfils_tca.includes(3)) {
                        permissao = "APPS_ADMIN";
                    } else if (perfils_tca.includes(4)) {
                        permissao = "APPS_NIVEL4";
                    } else if (perfils_tca.includes(5)) {
                        permissao = "APPS_NIVEL5";
                    } else if (perfils_tca.includes(6)) {
                        permissao = "APPS_NIVEL6";
                    } else if (perfils_tca.includes(7)) {
                        permissao = "APPS_NIVEL7";
                    } else if (perfils_tca.includes(8)) {
                        permissao = "APPS_NIVEL8";
                    } else {
                        permissao = "APPS_NIVELZ"
                    }

                    const listaGruposAD = groups.map((g) => g.cn);


                    return resolve({ usuario_id: lista_usuario_id[0], username, grupos_ad: [], permissao, perfils_tca, unidades_tca, sap_cod_vendedor: lista_sap_cod_vend, sap_id_antigo: lista_sap_id_antigo });
                })
            } else {
                return reject("Autenticação falhou no AD");
            }
        });
    });
}

// Função para gerar o token JWT
function gerarJWT(username, permissao) {

    const usuario_ = { username };
    const permissao_ = { permissao }

    //return jwt.sign(usuario: payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRATION });

    const token = jwt.sign({
        id_usuario: usuario_,
        perm_usuario: permissao,
    }, process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRATION
        })
    return token
}

// Método de login (chamado pela rota)
exports.login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Usuário e senha são obrigatórios.' });
    }

    try {
        // Autenticar usuário no Active Directory
        const info = await autenticarAD(username, password);
        // Gerar o token JWT
        const permissao = info.permissao

        const token = gerarJWT(username, permissao);
        // Retornar o token JWT
        return res.json({ message: info, token });
    } catch (err) {
        return res.status(401).json({ message: 'Erro de autenticação', error: err });
    }
};

// Método para verificar o token JWT (chamado pela rota /refresh-token)
exports.refreshToken = (req, res) => {
    const token = req.headers['authorization']?.split(' ')[1]; // Pega o token do cabeçalho

    if (!token) {
        return res.status(403).json({ message: 'Token de autenticação não fornecido.' });
    }

    // Verificar o token
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Token inválido' });
        }
        res.json({ message: 'Acesso concedido', user: decoded.username });
    });
};
