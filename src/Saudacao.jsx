export default function Saudacao({ nome = "pivete" }) {
  
  function gerarSaudacao(algumNome) {
    return `Saudação meu ${algumNome}!`;
  }
  return (
    <>
      <p>{gerarSaudacao(nome)}</p>
    </>
  )
}