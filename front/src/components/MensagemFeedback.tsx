interface MensagemFeedbackProps {
  texto: string;
  tipo?: "sucesso" | "erro";
}

export function MensagemFeedback({ texto, tipo = "sucesso" }: MensagemFeedbackProps) {
  if (!texto) return null;

  return (
    <p
      style={{
        color: tipo === "sucesso" ? "green" : "red",
        fontWeight: "bold",
      }}
    >
      {texto}
    </p>
  );
}
