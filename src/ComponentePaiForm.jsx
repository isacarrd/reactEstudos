import { useState } from "react";
import FormularioFilho from "./FormularioFIlho";

export default function ComponentePaiForm() {
  const [nomeRecebido, setNomeRecebido] = useState("Fulano");
  const [idadeRecebida, setIdadeRecebida] = useState("0");

  // recebe uma variável
  function receberDadosFilho(caixaDoFilho) {
    setNomeRecebido(caixaDoFilho.nomeDigitado);
    setIdadeRecebida(caixaDoFilho.idadeDigitada);
  }

  return (
    <div>
      <h1>
        {nomeRecebido}, {idadeRecebida} anos
      </h1>

      {/* Passamos a ponte para o Filho */}
      <FormularioFilho aoEnviarDados={receberDadosFilho} />
    </div>
  );
}
