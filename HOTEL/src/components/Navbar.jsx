import { Link } from "react-router-dom";
import { FaHotel } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link 
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-blue-900"
        >
          <FaHotel />
          Aurora Hotel
        </Link>

        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">

          <Link className="hover:text-blue-600 transition" to="/">
            Home
          </Link>

          <Link className="hover:text-blue-600 transition" to="/sobre">
            Sobre
          </Link>

          <Link className="hover:text-blue-600 transition" to="/produtos">
            Quartos
          </Link>

          <Link className="hover:text-blue-600 transition" to="/contato">
            Contato
          </Link>

          <Link className="hover:text-blue-600 transition" to="/faq">
            FAQ
          </Link>

        </div>

        <Link
          to="/contato"
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg transition"
        >
          Reservar
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;