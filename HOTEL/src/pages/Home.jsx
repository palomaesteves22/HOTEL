import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Container from "../components/Container";
import Section from "../components/Section";
import Title from "../components/Title";
import Card from "../components/Card";
import Footer from "../components/Footer";

import quartos from "../data/quartos";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Section>
        <Container>

          <Title>
            Conheça nossas acomodações
          </Title>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {quartos.slice(0, 4).map((quarto) => (
              <Card
                key={quarto.id}
                imagem={quarto.imagem}
                titulo={quarto.titulo}
                descricao={quarto.descricao}
                preco={quarto.preco}
              />
            ))}

          </div>

        </Container>
      </Section>

      <Section className="bg-gray-100">
        <Container>

          <div className="text-center">

            <h2 className="text-4xl font-bold text-blue-950 mb-5">
              Uma experiência inesquecível
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto">
              No Aurora Hotel você encontra conforto,
              segurança e serviços exclusivos para aproveitar
              cada momento da sua estadia.
            </p>

          </div>

        </Container>
      </Section>

    </>
  );
}

export default Home;