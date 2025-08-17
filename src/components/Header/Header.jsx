import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">
          <Link to="/">Abogado Wilson</Link>
        </div>
        <nav className="hidden md:flex space-x-8">
          <Link to="/servicios" className="text-gray-600 hover:text-gray-800">Servicios</Link>
          <Link to="/blog" className="text-gray-600 hover:text-gray-800">Blog</Link>
          <Link to="/contacto" className="text-gray-600 hover:text-gray-800">Contacto</Link>
        </nav>
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-gray-800 focus:outline-none">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden px-6 pt-2 pb-4"
        >
          <Link to="/servicios" className="block text-gray-600 hover:text-gray-800 py-2">Servicios</Link>
          <Link to="/blog" className="block text-gray-600 hover:text-gray-800 py-2">Blog</Link>
          <Link to="/contacto" className="block text-gray-600 hover:text-gray-800 py-2">Contacto</Link>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
