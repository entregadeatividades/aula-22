import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { listarAlunos, excluirAluno, type Aluno } from "../services/api";
import { ListaAlunos } from "../components/ListaAlunos";
import { MensagemFeedback } from "../components/MensagemFeedback";

export function Listagem() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [mensagem, setMensagem] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    listarAlunos()
      .then((dados) => setAlunos(dados))
      .catch(() => setMensagem("Erro ao carregar alunos."))
      .finally(() => setCarregando(false));
  }, []);

  const handleExcluir = async (id: number) => {
    try {
      await excluirAluno(id);
      setAlunos((prev) => prev.filter((a) => a.id !== id));
      setMensagem("Aluno excluído com sucesso.");
    } catch {
      setMensagem("Erro ao excluir aluno.");
    }
  };

  if (carregando) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Listagem de Alunos</h1>
      <p>
        <button onClick={() => navigate("/cadastro")}>Novo Aluno</button>
      </p>
      <MensagemFeedback texto={mensagem} />
      <ListaAlunos alunos={alunos} onExcluir={handleExcluir} />
    </div>
  );
}
