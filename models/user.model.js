// Aqui serão armazenados os usuários em memória
const users = [];

/**
 * Cria um novo usuário
 * @param {string} email - Email do usuário
 * @param {string} hashedPassword - Senha criptografada com bcrypt
 * @returns {object} - Usuário criado (sem a senha)
 */
const create = (email, hashedPassword) => {
  // Gera um ID único usando timestamp
  const id = Date.now();

  // Cria o objeto do usuário
  const user = {
    id,
    email,
    password: hashedPassword, // Senha já está em hash
    createdAt: new Date().toISOString(),
  };

  users.push(user);

  // Retorna usuário sem a senha (segurança)
  return {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
  };
};

/**
 * Busca usuário por email
 * @param {string} email - Email para buscar
 * @returns {object|null} - Usuário encontrado ou null
 */
const findByEmail = (email) => {
  return users.find((user) => user.email === email) || null;
};

/**
 * Busca usuário por ID
 * @param {number} id - ID do usuário
 * @returns {object|null} - Usuário encontrado ou null
 */
const findById = (id) => {
  return users.find((user) => user.id === id) || null;
};

// Exporta os métodos para serem usados em outros arquivos
module.exports = {
  create,
  findByEmail,
  findById,
};