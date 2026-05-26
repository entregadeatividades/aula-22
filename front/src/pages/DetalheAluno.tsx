import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { buscarAluno, type Aluno } from "../services/api";

export function DetalheAluno() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [aluno, setAluno] = useState<Aluno | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!id) return;
    buscarAluno(Number(id))
      .then((dados) => setAluno(dados))
      .catch(() => setErro("Aluno não encontrado."));
  }, [id]);

  if (erro) return <p>{erro}</p>;
  if (!aluno) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Detalhe do Aluno</h1>
      <p>
        <strong>ID:</strong> {aluno.id}
      </p>
      <p>
        <strong>Nome:</strong> {aluno.nome}
      </p>
      <p>
        <strong>Email:</strong> {aluno.email}
      </p>
      <button onClick={() => navigate("/alunos")}>Voltar</button>
    </div>
  );
}
