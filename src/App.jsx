import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Stats from './pages/Stats';
import Shop from './pages/Shop';
import News from './pages/News';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0c0c0e] text-white flex flex-col items-center p-4 md:p-8 font-sans selection:bg-fortnite-purple/40 selection:text-white relative overflow-x-hidden">
        
        {/* Global Background Glow */}
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_-20%,#31a6ff10,transparent_50%)] pointer-events-none" />
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_bottom_right,#8a2be208,transparent_40%)] pointer-events-none" />
        <header className="mb-4 text-center mt-4">
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-linear-to-r from-fortnite-blue via-fortnite-purple to-fortnite-yellow uppercase italic tracking-tighter drop-shadow-lg">
            FORTNITE <span className="text-white">TRACKER</span>
          </h1>
          <p className="text-gray-500 font-bold tracking-[0.5em] mt-2 italic uppercase text-[10px] md:text-sm">
            DOMINE O JOGO
          </p>
        </header>

        
        <Navbar />

        
        <Routes>
          <Route path="/" element={<Stats />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/news" element={<News />} />
        </Routes>
        
        <footer className="mt-auto py-8 text-gray-600 text-[10px] uppercase font-bold tracking-widest text-center">
          Desenvolvido por Samara • Dados da Fortnite-API
        </footer>

      </div>
    </Router>
  );
}