import { useState } from "react";

export default function FormularioFilho(props) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");

  function enviarParaComponentePai() {
    // "caixa" com as informações
    const dadosUsuario = {
      nomeDigitado: nome,
      idadeDigitada: idade,
    };
    // enviamos as informações de uma vez só
    props.aoEnviarDados(dadosUsuario);
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Digite seu nome aqui"
        value={nome}
        onChange={(evento) => setNome(evento.target.value)}
      />
      <input
        type="text"
        placeholder="Digite sua idade aqui"
        value={idade}
        onChange={(evento) => setIdade(evento.target.value)}
      />
      <button onClick={enviarParaComponentePai}>Enviar Valor para o Pai</button>
    </div>
  );
}
