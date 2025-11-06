const express = require("express");
const itemController = require("../../controllers/item.controller");
const verifyJWT = require("../../middleware/auth.middleware");

// Cria o router
const router = express.Router();

/**
 * GET /items
 * Lista todas as tarefas do usuário autenticado
 * Headers: Authorization: Bearer <token>
 */
router.get("/", verifyJWT, itemController.getAllItems);

/**
 * POST /items
 * Cria uma nova tarefa
 */
router.post("/", verifyJWT, itemController.createItem);

/**
 * PUT /items/:id
 * Atualiza uma tarefa existente
 */
router.put("/:id", verifyJWT, itemController.updateItem);

/* DELETE /items/:id */
router.delete("/:id", verifyJWT, itemController.deleteItem);

module.exports = router;
