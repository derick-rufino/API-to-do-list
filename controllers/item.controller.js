const Item = require("../models/item.model");

/**
 * GET ALL - Lista todas as tarefas do usuário autenticado
 * GET /items
 */
const getAllItems = (req, res) => {
  try {
    // userId vem do middleware verifyJWT
    const userId = req.userId;

    // Busca apenas as tarefas deste usuário
    const items = Item.findByUserId(userId);

    return res.status(200).json(items);
  } catch (error) {
    console.error("Erro ao listar tarefas:", error);
    return res.status(500).json({
      message: "Erro ao listar tarefas",
    });
  }
};

/**
 * CREATE - Cria uma nova tarefa
 * POST /items
 * Body: { title, description }
 */
const createItem = (req, res) => {
  try {
    const userId = req.userId; // Do middleware
    const { title, description } = req.body;

    // Validação básica
    if (!title) {
      return res.status(400).json({
        message: "Título é obrigatório",
      });
    }

    // Cria a tarefa vinculada ao usuário
    const item = Item.create(userId, title, description);

    return res.status(201).json(item);
  } catch (error) {
    console.error("Erro ao criar tarefa:", error);
    return res.status(500).json({
      message: "Erro ao criar tarefa",
    });
  }
};

/**
 * UPDATE - Atualiza uma tarefa existente
 * PUT /items/:id
 * Body: { title?, description?, completed? }
 */
const updateItem = (req, res) => {
  try {
    const userId = req.userId;
    const itemId = parseInt(req.params.id); // ID vem da URL
    const updates = req.body;

    // Busca a tarefa
    const item = Item.findById(itemId);

    // Verifica se existe
    if (!item) {
      return res.status(404).json({
        message: "Tarefa não encontrada",
      });
    }

    // SEGURANÇA: Verifica se a tarefa pertence ao usuário
    if (item.userId !== userId) {
      return res.status(403).json({
        message: "Você não tem permissão para editar esta tarefa",
      });
    }

    // Atualiza a tarefa
    const updatedItem = Item.update(itemId, updates);

    return res.status(200).json(updatedItem);
  } catch (error) {
    console.error("Erro ao atualizar tarefa:", error);
    return res.status(500).json({
      message: "Erro ao atualizar tarefa",
    });
  }
};

/**
 * DELETE - Deleta uma tarefa
 * DELETE /items/:id
 */
const deleteItem = (req, res) => {
  try {
    const userId = req.userId;
    const itemId = parseInt(req.params.id);

    // Busca a tarefa
    const item = Item.findById(itemId);

    // Verifica se existe
    if (!item) {
      return res.status(404).json({
        message: "Tarefa não encontrada",
      });
    }

    // SEGURANÇA: Verifica se a tarefa pertence ao usuário
    if (item.userId !== userId) {
      return res.status(403).json({
        message: "Você não tem permissão para deletar esta tarefa",
      });
    }

    // Deleta a tarefa
    Item.delete(itemId);

    return res.status(200).json({
      message: "Tarefa deletada com sucesso",
    });
  } catch (error) {
    console.error("Erro ao deletar tarefa:", error);
    return res.status(500).json({
      message: "Erro ao deletar tarefa",
    });
  }
};

module.exports = {
  getAllItems,
  createItem,
  updateItem,
  deleteItem,
};
