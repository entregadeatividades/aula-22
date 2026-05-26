const alunoService = require("../services/alunoService");

function cadastrar(req, res) {
  const { nome, email } = req.body;

  alunoService.criar(nome, email, (erro, resultado) => {
    if (erro) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }

    res.status(201).json(resultado);
  });
}

function listar(req, res) {
  alunoService.listar((erro, resultado) => {
    if (erro) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
    res.json(resultado);
  });
}

function buscar(req, res) {
  const { id } = req.params;

  alunoService.buscar(id, (erro, resultado) => {
    if (erro) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
    res.json(resultado);
  });
}

function excluir(req, res) {
  const { id } = req.params;

  alunoService.excluir(id, (erro, resultado) => {
    if (erro) {
      return res.status(erro.status || 500).json({ erro: erro.message });
    }
    res.json(resultado);
  });
}

module.exports = { cadastrar, listar, buscar, excluir };
