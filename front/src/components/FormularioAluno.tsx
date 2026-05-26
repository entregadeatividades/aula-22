import { useState } from "react";
import { MensagemFeedback } from "./MensagemFeedback";
import { cadastrarAluno } from "../services/api";

export function FormularioAluno() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState<"sucesso" | "erro">("sucesso");

  const handleSubmit = async () => {
    if (!nome || !email) {
      setMensagem("Preencha todos os campos.");
      setTipoMensagem("erro");
      return;
    }

    try {
      const resposta = await cadastrarAluno(nome, email);
      setMensagem(resposta.mensagem);
      setTipoMensagem("sucesso");
      setNome("");
      setEmail("");
    } catch {
      setMensagem("Erro ao cadastrar aluno.");
      setTipoMensagem("erro");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Digite o nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <br />
      <br />
      <input
        type="email"
        placeholder="Digite o email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />
      <button onClick={handleSubmit}>Cadastrar</button>
      <MensagemFeedback texto={mensagem} tipo={tipoMensagem} />
    </div>
  );
}
