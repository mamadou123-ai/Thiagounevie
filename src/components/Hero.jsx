import React from 'react';

const PatternDivider = () => (
  <div className="h-10 bg-thiago-orange w-full flex items-center justify-center overflow-hidden border-y border-black/10">
    <div className="text-white/40 text-2xl tracking-[0.6em] font-bold whitespace-nowrap select-none">
      {"◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊-◊"}
    </div>
  </div>
);

const Hero = () => {
  return (
    <>
      <PatternDivider />
      <div className="relative h-[550px] w-full flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Montagne Thiago"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <h2 className="relative text-white text-6xl md:text-8xl font-black text-center drop-shadow-2xl px-4">
          Bienvenue à Thiago
        </h2>
      </div>
      <PatternDivider />
    </>
  );
};

export { Hero, PatternDivider };