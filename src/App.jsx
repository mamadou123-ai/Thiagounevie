import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; // N'oublie pas d'importer ton Footer
import Home from './pages/Home';
import Evenements from './pages/Evenements';
import Galerie from './pages/Galerie';

function App() {
  return (
    <Router>
      {/* On utilise flex-col et min-h-screen pour que le footer reste bien en bas */}
      <div className="min-h-screen bg-[#FDF2E9] flex flex-col">
        <Navbar />
        
        {/* Le contenu principal prend toute la place disponible */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/evenements" element={<Evenements />} />
            <Route path="/galerie" element={<Galerie />} />
          </Routes>
        </main>

        

        <Footer /> {/* Il doit être ici pour apparaître sur toutes les pages */}
      </div>
    </Router>
  );
}

export default App;


