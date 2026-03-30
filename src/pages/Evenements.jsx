import React from 'react';

const Evenements = () => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold text-thiago-dark mb-10 text-center">Événements à Venir</h1>
      <div className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-thiago-orange">
        <h2 className="text-2xl font-bold text-thiago-dark">Grand Festival de Thiago</h2>
        <p className="text-orange-600 font-bold">15 Juin 2026</p>
        <p className="mt-2 text-gray-600">Rejoignez-nous pour une journée de danses traditionnelles et de partage.</p>
      </div>
    </div>
  );
};

export default Evenements;