const items = [];

/**
 * Cria uma nova tarefa
 * @param {number} userId - ID do usuário dono da tarefa
 * @param {string} title - Título da tarefa
 * @param {string} description - Descrição da tarefa
 * @returns {object} - Tarefa criada
 */
const create = (userId, title, description) => {
  const id = Date.now(); // ID único baseado em timestamp

  const item = {
    id,
    userId, // Vincula tarefa ao usuário
    title,
    description: description || "", // Descrição opcional
    completed: false, // Inicia como não concluída
    createdAt: new Date().toISOString(),
  };

  items.push(item);
  return item;
};

/**
 * Busca todas as tarefas de um usuário
 * @param {number} userId - ID do usuário
 * @returns {array} - Array de tarefas do usuário
 */
const findByUserId = (userId) => {
  return items.filter((item) => item.userId === userId);
};

/**
 * Busca uma tarefa específica por ID
 * @param {number} id - ID da tarefa
 * @returns {object|null} - Tarefa encontrada ou null
 */
const findById = (id) => {
  return items.find((item) => item.id === id) || null;
};

/**
 * Atualiza uma tarefa existente
 * @param {number} id - ID da tarefa
 * @param {object} updates - Objeto com campos a atualizar
 * @returns {object|null} - Tarefa atualizada ou null
 */
const update = (id, updates) => {
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return null; // Tarefa não encontrada
  }

  // Atualiza apenas os campos fornecidos
  items[index] = {
    ...items[index],
    ...updates,
    id: items[index].id, // Garante que ID não seja alterado
    userId: items[index].userId, // Garante que dono não seja alterado
    updatedAt: new Date().toISOString(),
  };

  return items[index];
};

/**
 * Deleta uma tarefa
 * @param {number} id - ID da tarefa
 * @returns {boolean} - true se deletado, false se não encontrado
 */
const deleteItem = (id) => {
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return false; // Tarefa não encontrada
  }

  items.splice(index, 1); // Remove do array
  return true;
};

// Exporta os métodos
module.exports = {
  create,
  findByUserId,
  findById,
  update,
  delete: deleteItem, // 'delete' é palavra reservada, por isso usamos 'deleteItem'
};