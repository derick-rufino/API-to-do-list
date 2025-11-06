require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 3000;

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Acesse no navegador: http://localhost:${PORT}`);
});
