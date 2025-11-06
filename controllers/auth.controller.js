const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const User = require("../models/user.model");

/**
 * REGISTER - Registrar novo usuário
 * POST /auth/register
 */
const register = async (req, res) => {
  try {
    // 1. Pega email e senha do corpo da requisição
    const { email, password } = req.body;

    // 2. Valida se campos existem
    if (!email || !password) {
      return res.status(400).json({
        message: "Email e senha são obrigatórios",
      });
    }

    // 3. Verifica se email já está cadastrado
    const existingUser = User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        message: "Email já cadastrado",
      });
    }

    // 4. Criptografa a senha do usuário
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5. Cria o usuário com senha criptografada
    const user = User.create(email, hashedPassword);

    // 6. Retorna sucesso
    return res.status(201).json({
      message: "Usuário registrado com sucesso",
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Erro no registro:", error);
    return res.status(500).json({
      message: "Erro ao registrar usuário",
    });
  }
};

/**
 * LOGIN - Autenticar usuário e gerar token
 * POST /auth/login
 */
const login = async (req, res) => {
  try {
    // Pega email e senha do corpo da requisição
    const { email, password } = req.body;


    if (!email || !password) {
      return res.status(400).json({
        message: "Email e senha são obrigatórios",
      });
    }

    const user = User.findByEmail(email);

    // Verifica se usuário existe
    if (!user) {
      return res.status(401).json({
        message: "Email ou senha incorretos",
      });
    }

    // 5. Compara senha fornecida com hash armazenado
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Email ou senha incorretos",
      });
    }

    // 6. Gera token JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email }, // Payload
      process.env.JWT_SECRET, // Chave secreta
      { expiresIn: process.env.JWT_EXPIRES_IN || "24h" }
    );

    // 7. Retorna o token
    return res.status(200).json({
      accessToken: token,
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Erro no login:", error);
    return res.status(500).json({
      message: "Erro ao fazer login",
    });
  }
};

module.exports = {
  register,
  login,
};
