import { 
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-blue-950 text-white py-10">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-2xl font-bold mb-4">
            Aurora Hotel
          </h2>

          <p className="text-gray-300">
            Conforto, elegância e experiências inesquecíveis
            para tornar sua viagem especial.
          </p>
        </div>


        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contato
          </h3>

          <p className="flex items-center gap-2 mb-2">
            <FaPhone />
            (11) 99999-9999
          </p>

          <p className="flex items-center gap-2 mb-2">
            <FaEnvelope />
            contato@aurorahotel.com
          </p>

          <p className="flex items-center gap-2">
            <FaMapMarkerAlt />
            São Paulo - SP
          </p>

        </div>


        <div>

          <h3 className="text-xl font-semibold mb-4">
            Redes Sociais
          </h3>

          <div className="flex gap-5 text-2xl">

            <FaInstagram className="hover:text-yellow-400 cursor-pointer transition"/>
            <FaFacebook className="hover:text-yellow-400 cursor-pointer transition"/>
            <FaWhatsapp className="hover:text-yellow-400 cursor-pointer transition"/>

          </div>

        </div>


      </div>


      <div className="text-center mt-8 border-t border-gray-700 pt-5 text-gray-400">

        © 2026 Aurora Hotel. Todos os direitos reservados.

      </div>


    </footer>
  );
}

export default Footer;