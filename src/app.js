const express = require("express");
const cors = require("cors");

// Importa as rotas
const authRoutes = require("./routes/auth.routes");
const itemRoutes = require("./routes/item.routes");

// Cria a aplicação Express
const app = express();

// Permite receber JSON no corpo das requisições
app.use(express.json());

// Permite requisições de outros domínios (frontend)
app.use(cors());

// Rota de teste (opcional - para verificar se está funcionando - recomendada uma vez pelo prof Alan)
app.get("/", (req, res) => {
  res.json({
    message: "😛 API To-Do List está funcionando!",
    endpoints: {
      auth: "/auth/register e /auth/login",
      items: "/items (requer autenticação)",
    },
  });
});

app.use("/auth", authRoutes);

app.use("/items", itemRoutes);

// Se nenhuma rota corresponder, retorna 404
app.use((req, res) => {
  res.status(404).json({ message: "Rota não encontrada" });
});

module.exports = app;
