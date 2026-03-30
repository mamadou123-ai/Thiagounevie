import React, { useState, useMemo } from 'react';
import { PatternDivider } from '../components/Hero';

const Galerie = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  // Utilisation de useMemo pour s'assurer que la liste ne change pas à chaque rendu
  const galerieData = useMemo(() => {
    const rawData = [
      //evenement
      { id: 1, fileName: "photo-1.png" },
      { id: 2, fileName: "photo-2.jfif" },
      { id: 3, fileName: "photo-3.jfif" },
      { id: 4, fileName: "photo-4.jpg" },
      { id: 5, fileName: "photo-5.jpg" },
      { id: 6, fileName: "photo-6.jpg" },
      { id: 7, fileName: "photo-7.jpg" },
      { id: 8, fileName: "photo-8.jpg" },
      { id: 9, fileName: "photo-9.jpg" },
      { id: 14, fileName: "photo-14.jpg" },
      { id: 15, fileName: "photo-15.jpg" },
      { id: 16, fileName: "photo-16.jpg" },
      { id: 24, fileName: "photo-25.jpeg" },
      { id: 25, fileName: "photo-26.jpeg" },


      //Etudes
      { id: 11, fileName: "photo-11.jpg" },
      { id: 12, fileName: "photo-12.jpg" },
      { id: 17, fileName: "photo-17.jpg" },
      { id: 18, fileName: "photo-18.jpg" },
      { id: 13, fileName: "photo-13.jpg" },
      { id: 34, fileName: "photo-37.jpeg" },
      { id: 35, fileName: "photo-33.jpeg" },

      //sport
      { id: 10, fileName: "photo-10.jpg" },
      { id: 20, fileName: "photo-20.jpg" },
      { id: 21, fileName: "photo-21.jpg" },
      { id: 22, fileName: "photo-23.jpeg" },
      { id: 23, fileName: "photo-24.jpeg" },
      { id: 26, fileName: "photo-27.jpeg" },
      { id: 28, fileName: "photo-29.jpeg" },
      { id: 36, fileName: "photo-41.jpg" },



      //Nature
      { id: 19, fileName: "photo-19.jpg" },
      { id: 19, fileName: "photo-19.jpg" },
      { id: 27, fileName: "photo-28.jpeg" },
      { id: 32, fileName: "photo-32.jpeg" },
      { id: 33, fileName: "photo-40.jpeg" },

      //armmee
      { id: 29, fileName: "photo-30.jpeg" },
      { id: 30, fileName: "photo-38.jpeg" },
      { id: 31, fileName: "photo-39.jpeg" },

    ];

    // PROTECTION ANTI-DOUBLONS : 
    // On ne garde que les éléments qui ont un nom de fichier unique
    const uniqueFiles = [];
    const seen = new Set();

    rawData.forEach(item => {
      if (!seen.has(item.fileName)) {
        seen.add(item.fileName);
        uniqueFiles.push(item);
      }
    });

    return uniqueFiles;
  }, []);

  return (
    <div className="min-h-screen bg-thiago-bg">
      <div className="py-16 px-6 text-center">
        <h1 className="text-6xl font-black text-thiago-dark uppercase tracking-tighter">Galerie</h1>
        <p className="text-thiago-orange font-bold mt-2 uppercase tracking-widest">Patrimoine de Thiago</p>
      </div>

      <PatternDivider />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galerieData.map((img) => (
            <div 
              key={img.id} 
              onClick={() => setSelectedImg(img.fileName)}
              className="relative shadow-md rounded-lg overflow-hidden border-2 border-white bg-white group h-64 cursor-pointer"
            >
              <img
                src={`/assets/galerie/${img.fileName}`}
                alt={`Thiago - ${img.fileName}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  // Si l'image n'existe pas physiquement dans le dossier public, on cache le bloc
                  e.target.closest('.relative').style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 font-bold border-2 border-white px-4 py-2 rounded-full transition-opacity">
                  Agrandir
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImg(null)}
        >
          <button className="absolute top-5 right-5 text-white text-5xl font-light hover:text-thiago-orange">&times;</button>
          
          <img 
            src={`/assets/galerie/${selectedImg}`} 
            alt="Plein écran" 
            className="max-w-full max-h-[90vh] rounded shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()} // Empêche la fermeture si on clique sur l'image elle-même
          />
        </div>
      )}

      <PatternDivider />
    </div>
  );
};

export default Galerie;