import React from 'react';
import Hero from './Hero';
import Services from './Services';
import Features from './Features';
import ProductGrid from './ProductGrid';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Services />
      <Features />
      <ProductGrid />
    </>
  );
};

export default Home;