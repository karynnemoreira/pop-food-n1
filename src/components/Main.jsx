import { useState } from "react";

function Main() {
  //Sintaxe do hook useSTate
  // const [estado, setEstado] = useState("valor inicial")

  const [imagem, setImagem] = useState(
    "https://images.vexels.com/media/users/3/299356/isolated/lists/136fe26b3c01db8f07c397f49c69ef64-recipiente-de-refrigerante-de-cinema.png"
  );

  const [produto, setProduto] = useState("Refrigerante")

  return (
    <main>
      <section>
        <article>
          <img
            src="https://images.vexels.com/media/users/3/230822/isolated/lists/65845480abeca8fa8de29d0a91765177-desenho-animado-de-batata-frita.png"
            alt="Imagem de batata frita"
          />
          <h2> Batata Frita</h2>
          <h3> R$ 12,00 </h3>
        </article>

        <article>
          <img src={imagem} alt="" />
          <h2> {produto} </h2>
          <h2>R$ 8,00</h2>
        </article>
      </section>
    </main>
  );
}
export default Main;
