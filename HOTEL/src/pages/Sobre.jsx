import Container from "../components/Container";
import Section from "../components/Section";
import Title from "../components/Title";

import equipe1 from "../assets/equipe2.jpg";
import equipe2 from "../assets/equipe1.jpg";
import equipe3 from "../assets/equipe4.jpg";
import equipe4 from "../assets/equipe3.jpg";

function Sobre() {
  const equipe = [
    {
      cargo: "Gerente",
      imagem: equipe1,
    },
    {
      cargo: "Recepcionista",
      imagem: equipe2,
    },
    {
      cargo: "Chef",
      imagem: equipe3,
    },
    {
      cargo: "Administrador",
      imagem: equipe4,
    },
  ];

  return (
    <>
      <Section>
        <Container>

          <Title>
            Sobre o Aurora Hotel
          </Title>

          <div className="space-y-8 text-gray-700 text-lg">

            <div>
              <h2 className="text-2xl font-bold text-blue-950">
                Nossa História
              </h2>

              <p>
                Fundado em 2010, o Aurora Hotel nasceu com o objetivo
                de oferecer uma hospedagem confortável e sofisticada,
                proporcionando experiências únicas aos seus hóspedes.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-blue-950">
                Missão
              </h2>

              <p>
                Oferecer serviços de excelência, garantindo conforto,
                qualidade e momentos especiais para nossos clientes.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-blue-950">
                Visão
              </h2>

              <p>
                Ser referência nacional em hospitalidade e atendimento.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-blue-950">
                Valores
              </h2>

              <p>
                Qualidade, respeito, inovação, segurança e dedicação.
              </p>
            </div>

          </div>

        </Container>
      </Section>

      <Section className="bg-gray-100">
        <Container>

          <Title>
            Nossa Equipe
          </Title>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

            {equipe.map((pessoa) => (
              <div
                key={pessoa.cargo}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition"
              >

                <img
                  src={pessoa.imagem}
                  alt={pessoa.cargo}
                  className="h-32 w-32 object-cover rounded-full mx-auto mb-4"
                />

                <h3 className="font-bold text-xl text-blue-950">
                  {pessoa.cargo}
                </h3>

              </div>
            ))}

          </div>

        </Container>
      </Section>
    </>
  );
}

export default Sobre;