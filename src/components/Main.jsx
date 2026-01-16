import { useState } from "react";

function Main() {
  const [imagem, setImagem] = useState(
    "https://icon-library.com/images/hamburger.ico.ico",
  );

  const [nome, setNome] = useState("X.Tudo");

  const [preco, setPreco] = useState(23.99);

  //Sintaxe Arrow Function:   const nomeDaFuncao = () => {}

  //Função para trocar a imagem
  const trocarImagem = () => {
    setImagem("https://cdn-icons-png.flaticon.com/256/5965/5965330.png");
  };

  //Função para trocar o nome
  const trocarNome = () => {
    setNome("Sorvete");
  };

  return (
    <main>
      <section>
        <article>
          <img src={imagem} alt={nome} />
          <h2> {nome} </h2>
          <h3> R$ {preco} </h3>
          <button onClick={trocarImagem}>Trocar Imagem</button>
          <button onClick={trocarNome}> Trocar Nome</button>

          <button
            onClick={() => {
              setPreco(14.95);
            }}
          >
            Trocar Preço
          </button>
        </article>
      </section>
    </main>
  );
}
export default Main;
