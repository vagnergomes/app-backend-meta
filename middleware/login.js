const jwt = require('jsonwebtoken');

exports.obrigatorio = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decode;
    next();
  } catch (error) {
    return res.status(401).send({ mensagem: 'Falha na autenticação' });
  }
}

exports.opcional = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    const decode = jwt.verify(token, process.env.JWT_KEY);
    req.usuario = decode;
    next();
  } catch (error) {
    next();
  }
}

exports.permissao = (rolesPermitidas = []) => {
  return (req, res, next) => {
    try {
      const token = req.headers.authorization.split(" ")[1];
      const decode = jwt.verify(token, process.env.JWT_SECRET);

      req.usuario = decode;

      // Se permissões vierem como string, normaliza para array
      const userPermissions = Array.isArray(decode.perm_usuario)
        ? decode.perm_usuario
        : [decode.perm_usuario];

      const temPermissao = userPermissions.some((p) =>
        rolesPermitidas.includes(p)
      );


      if (!temPermissao) {
        return res.status(403).send({ mensagem: "Acesso negado." });
      }

      next();
    } catch (error) {
      return res.status(401).send({ mensagem: "Falha na autenticação" });
    }
  }
};