import type { Aluno } from "../services/api";

interface ListaAlunosProps {
  alunos: Aluno[];
  onExcluir: (id: number) => void;
}

export function ListaAlunos({ alunos, onExcluir }: ListaAlunosProps) {
  if (alunos.length === 0) {
    return <p>Nenhum aluno cadastrado.</p>;
  }

  return (
    <table border={1} cellPadding={8} style={{ margin: "0 auto" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Email</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {alunos.map((aluno) => (
          <tr key={aluno.id}>
            <td>{aluno.id}</td>
            <td>{aluno.nome}</td>
            <td>{aluno.email}</td>
            <td>
              <button onClick={() => onExcluir(aluno.id)}>Excluir</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
