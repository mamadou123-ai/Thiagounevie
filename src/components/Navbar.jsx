import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logoEmbleme from '../assets/embleme.png'; 

const Navbar = () => {
  // États pour gérer l'ouverture des menus déroulants
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSportsOpen, setIsSportsOpen] = useState(false);

  return (
    <nav className="w-full bg-thiago-white px-8 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
      
      {/* SECTION LOGO */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border-4 border-thiago-bleu shadow-md overflow-hidden">
          <img src={logoEmbleme} alt="Emblème Thiago" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-3xl font-black text-thiago-bleu tracking-tighter uppercase">Thiago</h1>
      </div>

      {/* SECTION NAVIGATION */}
      <div className="flex items-center gap-8">
        <ul className="hidden md:flex items-center gap-8 font-bold text-thiago-dark uppercase text-sm tracking-widest">
          <li><Link to="/" className="hover:text-thiago-orange transition-colors">Accueil</Link></li>
          
          {/* MENU DÉROULANT HISTOIRE */}
          <li 
            className="relative group cursor-pointer"
            onMouseEnter={() => setIsHistoryOpen(true)}
            onMouseLeave={() => setIsHistoryOpen(false)}
          >
            <div className={`flex items-center gap-1 transition-colors ${isHistoryOpen ? 'text-thiago-orange' : ''}`}>
              HISTOIRE
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform ${isHistoryOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {isHistoryOpen && (
              <ul className="absolute left-0 mt-2 w-64 bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-100 z-50 py-2">
                <li className="hover:bg-orange-50 transition-colors"><Link to="/histoire/village" className="block px-6 py-3 text-thiago-dark font-semibold">Village de Thiago</Link></li>
                <li className="hover:bg-orange-50 transition-colors"><Link to="/histoire/mosquee" className="block px-6 py-3 text-thiago-dark font-semibold">Grande Mosquée</Link></li>
                <li className="hover:bg-orange-50 transition-colors"><Link to="/histoire/gamou" className="block px-6 py-3 text-thiago-dark font-semibold">Gamou Thiago</Link></li>
              </ul>
            )}
          </li>

          {/* NOUVEAU MENU DÉROULANT SPORTS/ETUDES */}
          <li 
            className="relative group cursor-pointer"
            onMouseEnter={() => setIsSportsOpen(true)}
            onMouseLeave={() => setIsSportsOpen(false)}
          >
            <div className={`flex items-center gap-1 transition-colors ${isSportsOpen ? 'text-thiago-orange' : ''}`}>
              SPORTS/ETUDES
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform ${isSportsOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            {isSportsOpen && (
              <ul className="absolute left-0 mt-2 w-56 bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-100 z-50 py-2">
                <li className="hover:bg-orange-50 transition-colors">
                  <Link to="/sports/football" className="block px-6 py-3 text-thiago-dark font-semibold">Football</Link>
                </li>
                <li className="hover:bg-orange-50 transition-colors">
                  <Link to="/sports/lamb" className="block px-6 py-3 text-thiago-dark font-semibold">Lutte(Lamb)</Link>
                </li>
                <li className="hover:bg-orange-50 transition-colors">
                  <Link to="/etudes" className="block px-6 py-3 text-thiago-dark font-semibold">Etudes</Link>
                </li>
              </ul>
            )}
          </li>

          <li><Link to="/evenements" className="hover:text-thiago-orange transition-colors">Événements</Link></li>
          <li><Link to="/galerie" className="hover:text-thiago-orange transition-colors">Galerie</Link></li>
          <li className="cursor-pointer hover:text-thiago-orange">Contact</li>
        </ul>

        {/* BOUTON CONNEXION */}
        <button className="flex items-center justify-center w-12 h-12 rounded-full bg-thiago-dark text-white hover:bg-thiago-orange transition-all shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;