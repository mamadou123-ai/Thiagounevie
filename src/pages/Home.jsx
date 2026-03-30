import React from 'react';
import { Hero, PatternDivider } from '../components/Hero';
import News from '../components/News';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <HomeContent />
    </div>
  );
};

const HomeContent = () => (
  <>
    <Hero />
    <News />
    <PatternDivider />
  </>
);

export default Home;