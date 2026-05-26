const express = require("express");
const cors = require("cors");
const alunoController = require("./controllers/alunoController");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API funcionando com MySQL!");
});

app.get("/alunos", alunoController.listar);
app.get("/alunos/:id", alunoController.buscar);
app.post("/alunos", alunoController.cadastrar);
app.delete("/alunos/:id", alunoController.excluir);

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});
