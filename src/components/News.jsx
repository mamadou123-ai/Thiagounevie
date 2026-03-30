import React from 'react';
import { Link } from 'react-router-dom';

const NewsCard = ({ date, title, text, image }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform hover:scale-105 border border-gray-100">
    <img src={image} alt={title} className="w-full h-56 object-cover" />
    <div className="p-6">
      <p className="text-orange-500 text-sm font-bold uppercase mb-2">{date}</p>
      <h4 className="text-2xl font-black text-thiago-dark leading-tight">{title}</h4>
      <p className="text-gray-600 mt-3 text-base leading-relaxed">{text}</p>
    </div>
  </div>
);

const News = () => {
  const articles = [
    { id: 1, date: "1 mai 2024", title: "Lorem ipsum dolor", text: "sit amet, consectetur adipiscing elit.", image: "https://images.unsplash.com/photo-1523050853023-8360ceb5d8ec?q=80&w=400" },
    { id: 2, date: "1 mai 2024", title: "Lorem ipsum dolor", text: "sit amet, consectetur adipiscing elit.", image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=400" },
    { id: 3, date: "1 mai 2024", title: "Lorem ipsum-dolor", text: "sit-amet, consectetur adipiscing elit.", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=400" },
  ];

  // Images pour la partie galerie (doivent être dans public/assets/galerie/)
  const galleryPreview = [
    { id: 1, fileName: "photo-1.png" },
    { id: 2, fileName: "photo-2.jfif" },
    { id: 3, fileName: "photo-3.jfif" },
  ];

  return (
    <div className="bg-thiago-bg"> {/* Le fond global pour toute la page */}
      
      {/* SECTION ACTUALITÉS */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-5xl font-black text-thiago-dark text-center mb-16 tracking-tighter uppercase italic">Dernières actualités</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {articles.map(art => <NewsCard key={art.id} {...art} />)}
          </div>
          <div className="flex justify-center mt-12 pb-10 border-b border-gray-200/50">
            <button className="bg-thiago-dark text-white px-12 py-4 rounded-full font-black text-lg hover:bg-orange-950 transition-all shadow-xl">
              Voir toutes les actualités
            </button>
          </div>
        </div>
      </section>

      {/* SECTION GALERIE (Même background) */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-5xl font-black text-thiago-dark text-center mb-16 tracking-tighter uppercase italic">Galerie du Village</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryPreview.map((img, index) => (
              <Link 
                to="/galerie" 
                key={img.id} 
                className="relative h-80 rounded-2xl overflow-hidden group shadow-lg border-4 border-white"
              >
                <img 
                  src={`/assets/galerie/${img.fileName}`} 
                  alt="Aperçu" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                
                {/* Effet au survol + badge "+40" sur la 3ème image */}
                <div className={`absolute inset-0 transition-all duration-500 ${index === 2 ? 'bg-black/40' : 'bg-black/0 group-hover:bg-black/20'}`}>
                  {index === 2 && (
                    <div className="flex items-center justify-center h-full">
                      <span className="text-white font-black text-3xl drop-shadow-lg tracking-wider">+ 40 Images</span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center mt-16">
            <Link 
              to="/galerie" 
              className="bg-thiago-dark text-white px-12 py-4 rounded-full font-black text-lg hover:bg-thiago-orange transition-all shadow-xl"
            >
              Voir toutes les images
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;