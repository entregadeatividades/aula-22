const alunoRepository = require("../repositories/alunoRepository");

function criar(nome, email, callback) {
  if (!nome || !email) {
    const erro = new Error("Nome e email são obrigatórios");
    erro.status = 400;
    return callback(erro);
  }

  alunoRepository.salvar(nome, email, (erro, resultado) => {
    if (erro) {
      const err = new Error("Erro ao salvar no banco de dados");
      err.status = 500;
      return callback(err);
    }

    callback(null, { mensagem: "Aluno cadastrado com sucesso!", id: resultado.insertId });
  });
}

function listar(callback) {
  alunoRepository.buscarTodos((erro, resultados) => {
    if (erro) {
      const err = new Error("Erro ao listar alunos");
      err.status = 500;
      return callback(err);
    }
    callback(null, resultados);
  });
}

function buscar(id, callback) {
  if (!id) {
    const erro = new Error("ID é obrigatório");
    erro.status = 400;
    return callback(erro);
  }

  alunoRepository.buscarPorId(id, (erro, resultados) => {
    if (erro) {
      const err = new Error("Erro ao buscar aluno");
      err.status = 500;
      return callback(err);
    }
    if (resultados.length === 0) {
      const err = new Error("Aluno não encontrado");
      err.status = 404;
      return callback(err);
    }
    callback(null, resultados[0]);
  });
}

function excluir(id, callback) {
  if (!id) {
    const erro = new Error("ID é obrigatório");
    erro.status = 400;
    return callback(erro);
  }

  alunoRepository.remover(id, (erro, resultado) => {
    if (erro) {
      const err = new Error("Erro ao excluir aluno");
      err.status = 500;
      return callback(err);
    }
    if (resultado.affectedRows === 0) {
      const err = new Error("Aluno não encontrado");
      err.status = 404;
      return callback(err);
    }
    callback(null, { mensagem: "Aluno excluído com sucesso!" });
  });
}

module.exports = { criar, listar, buscar, excluir };
