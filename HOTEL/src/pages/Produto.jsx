import Container from "../components/Container";
import Section from "../components/Section";
import Title from "../components/Title";
import Card from "../components/Card";

import quartos from "../data/quartos";


function Produtos(){

return(

<Section>

<Container>

<Title>
Nossos Quartos
</Title>


<div className="
grid
sm:grid-cols-2
lg:grid-cols-4
gap-6
">


{
quartos.map((quarto)=>(

<Card

key={quarto.id}

imagem={quarto.imagem}

titulo={quarto.titulo}

descricao={quarto.descricao}

preco={quarto.preco}

/>

))

}


</div>


</Container>

</Section>

)

}


export default Produtos;