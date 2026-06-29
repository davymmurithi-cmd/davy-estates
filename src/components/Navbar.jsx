import { Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/40 border-b border-yellow-500/10 px-8 md:px-16 py-5 flex justify-between items-center">
      {/* Logo + Hidden Admin Access */}
      <div className="relative group flex items-center">
        <h1 className="text-2xl font-bold tracking-wider bg-gradient-to-r from-yellow-200 to-yellow-500 bg-clip-text text-transparent cursor-default select-none">
          DAVY ESTATES
        </h1>

        {/* Hidden Padlock */}
        <button
          onClick={() => navigate("/admin")}
          className="absolute -right-8 opacity-0 group-hover:opacity-100 transition duration-300 hover:scale-110"
        >
          <Lock size={16} className="text-yellow-500" />
        </button>
      </div>

      <ul className="hidden md:flex gap-8 text-gray-300">
        <li>
          <a href="#home" className="hover:text-yellow-500 transition">
            Home
          </a>
        </li>

        <li>
          <a href="#buyers" className="hover:text-yellow-500 transition">
            Buyers
          </a>
        </li>

        <li>
          <a href="#properties" className="hover:text-yellow-500 transition">
            Properties
          </a>
        </li>

        <li>
          <a href="#news" className="hover:text-yellow-500 transition">
            News
          </a>
        </li>

        <li>
          <a href="#contact" className="hover:text-yellow-500 transition">
            Contact
          </a>
        </li>
      </ul>

      <a
        href="#contact"
        className="px-6 py-3 rounded-full bg-gradient-to-r from-yellow-700 to-yellow-500 shadow-lg shadow-yellow-500/20 hover:scale-105 transition"
      >
        Book Viewing
      </a>
    </nav>
  );
}

export default Navbar;