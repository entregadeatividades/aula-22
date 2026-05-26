const conexao = require("../db");

function salvar(nome, email, callback) {
  const sql = "INSERT INTO alunos (nome, email) VALUES (?, ?)";
  conexao.query(sql, [nome, email], callback);
}

function buscarTodos(callback) {
  const sql = "SELECT * FROM alunos";
  conexao.query(sql, callback);
}

function buscarPorId(id, callback) {
  const sql = "SELECT * FROM alunos WHERE id = ?";
  conexao.query(sql, [id], callback);
}

function remover(id, callback) {
  const sql = "DELETE FROM alunos WHERE id = ?";
  conexao.query(sql, [id], callback);
}

module.exports = { salvar, buscarTodos, buscarPorId, remover };
