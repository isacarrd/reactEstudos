
import Botao from "./Botao";

function OnClick() {
  function handleEvent() {
    alert("Minhas costas doem muito mano.");
  }

  return (
    <div>
      <h1>Método com Evento</h1>
      <Botao aoClicar={handleEvent} />
    </div>
  );
}

export default OnClick;
