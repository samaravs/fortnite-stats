import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation(); 
  
  return (
    <nav className="flex flex-wrap justify-center gap-2 md:gap-4 mb-4 glass p-1.5 rounded-full border-white/10 sticky top-6 z-50 shadow-2xl backdrop-blur-xl">
      <Link to="/" className="flex">
        <button className={`font-black uppercase italic tracking-wider text-[9px] md:text-xs px-6 py-2.5 rounded-full transition-all duration-300 ${location.pathname === '/' ? 'bg-fortnite-purple text-white shadow-lg shadow-fortnite-purple/40 translate-y-[-1px]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
          Estatísticas
        </button>
      </Link>
      
      <Link to="/shop" className="flex">
        <button className={`font-black uppercase italic tracking-wider text-[9px] md:text-xs px-6 py-2.5 rounded-full transition-all duration-300 ${location.pathname === '/shop' ? 'bg-fortnite-yellow text-black shadow-lg shadow-fortnite-yellow/20 translate-y-[-1px]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
          Loja do Dia
        </button>
      </Link>

      <Link to="/news" className="flex">
        <button className={`font-black uppercase italic tracking-wider text-[9px] md:text-xs px-6 py-2.5 rounded-full transition-all duration-300 ${location.pathname === '/news' ? 'bg-fortnite-blue text-white shadow-lg shadow-fortnite-blue/40 translate-y-[-1px]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
          Notícias
        </button>
      </Link>
    </nav>
  );
};

export default Navbar;
