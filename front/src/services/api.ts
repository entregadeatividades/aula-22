import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001",
});

export interface Aluno {
  id: number;
  nome: string;
  email: string;
}

export interface CadastroResposta {
  mensagem: string;
  id: number;
}

export async function cadastrarAluno(
  nome: string,
  email: string
): Promise<CadastroResposta> {
  const resposta = await api.post<CadastroResposta>("/alunos", {
    nome,
    email,
  });
  return resposta.data;
}

export async function listarAlunos(): Promise<Aluno[]> {
  const resposta = await api.get<Aluno[]>("/alunos");
  return resposta.data;
}

export async function buscarAluno(id: number): Promise<Aluno> {
  const resposta = await api.get<Aluno>(`/alunos/${id}`);
  return resposta.data;
}

export async function excluirAluno(id: number): Promise<void> {
  await api.delete(`/alunos/${id}`);
}
