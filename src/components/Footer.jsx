import React from 'react';
import { Link } from 'react-router-dom';
import logoEmbleme from '../assets/embleme.png'; 

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-thiago-dark text-white pt-20 pb-10 px-6 sm:px-12 border-t-8 border-thiago-bleu">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION PRINCIPALE : 4 COLONNES */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Colonne 1 : Identité */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src={logoEmbleme} alt="Logo" className="w-12 h-12 rounded-full border-2 border-thiago-orange bg-white p-1" />
              <h2 className="text-4xl font-black tracking-tighter uppercase">Thiago</h2>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Le portail officiel du village de Thiago. Un espace dédié à notre culture, notre histoire et le développement de notre communauté au Sénégal.
            </p>
            {/* Réseaux Sociaux avec de vraies icônes (via SVG) */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-thiago-orange transition-all duration-300">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.792 5 15.536 5H18V0h-3.977C10.538 0 9 2.1 9 5.142V8Z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-thiago-orange transition-all duration-300">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-thiago-orange transition-all duration-300">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>

          {/* Colonne 2 : Navigation Rapide */}
          <div className="lg:pl-10">
            <h3 className="text-xl font-bold mb-6 text-thiago-orange uppercase tracking-widest">Navigation</h3>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><Link to="/" className="hover:text-white transition-colors">Accueil</Link></li>
              <li><Link to="/histoire/village" className="hover:text-white transition-colors">Histoire & Patrimoine</Link></li>
              <li><Link to="/galerie" className="hover:text-white transition-colors">Galerie Photos</Link></li>
              <li><Link to="/evenements" className="hover:text-white transition-colors">Événements</Link></li>
            </ul>
          </div>

          {/* Colonne 3 : Liens Utiles */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-thiago-orange uppercase tracking-widest">Village</h3>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><Link to="/sports" className="hover:text-white transition-colors">Sports & Études</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Nous Contacter</Link></li>
              <li className="cursor-pointer hover:text-white">Administration</li>
              <li className="cursor-pointer hover:text-white">Donations</li>
            </ul>
          </div>

          {/* Colonne 4 : Newsletter / Contact Direct */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-thiago-orange uppercase tracking-widest">Restez Informé</h3>
            <div className="flex flex-col gap-4">
               <div className="flex bg-white/5 p-1 rounded-lg border border-white/10 focus-within:border-thiago-orange transition-all">
                  <input 
                    type="email" 
                    placeholder="Votre email" 
                    className="bg-transparent border-none outline-none px-3 py-2 text-sm w-full"
                  />
                  <button className="bg-thiago-orange px-4 py-2 rounded-md text-sm font-bold hover:bg-white hover:text-thiago-orange transition-all">OK</button>
               </div>
               <div className="text-sm text-gray-400 space-y-2">
                 <p className="flex items-center gap-2"><span className="text-thiago-orange">📍</span> Thiago, Région de Saint-Louis, Sénégal</p>
                 <p className="flex items-center gap-2"><span className="text-thiago-orange">📧</span> contact@thiago.sn</p>
               </div>
            </div>
          </div>

        </div>

        {/* SECTION BASSE : COPYRIGHT & LEGAL */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 font-medium">
          <p>© {currentYear} Thiago Village. Tous droits réservés.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;