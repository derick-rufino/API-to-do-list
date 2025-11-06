const jwt = require("jsonwebtoken");
require("dotenv").config();

/**
 * Middleware para verificar JWT
 * Protege rotas privadas
 */
const verifyJWT = (req, res, next) => {
  // 1. Pega o token do header Authorization
  const authHeader = req.headers["authorization"];

  // 2. Verifica se o token foi fornecido
  if (!authHeader) {
    return res.status(401).json({
      message: "Token não fornecido",
    });
  }

  // 3. O token vem no formato "Bearer TOKEN_AQUI"
  // Precisamos remover a palavra "Bearer "
  const token = authHeader.split(" ")[1]; // Pega apenas o token

  if (!token) {
    return res.status(401).json({
      message: "Token não fornecido",
    });
  }

  // 4. Verifica se o token é válido
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verifica o token

    // 5. Adiciona os dados do usuário na requisição
    // Agora qualquer controller pode acessar req.userId
    req.userId = decoded.userId;
    req.userEmail = decoded.email;

    // 6. Chama next() para continuar para o próximo middleware/controller
    next();
  } catch (error) {
    // Token inválido, expirado ou assinado com secret errado
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expirado",
      });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(403).json({
        message: "Token inválido",
      });
    }

    return res.status(403).json({
      message: "Falha na autenticação",
    });
  }
};

module.exports = verifyJWT;
