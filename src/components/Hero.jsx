import React from 'react';
import Navbar from './Navbar';
import HeroContent from './HeroContent';
import decor from '../assets/Decore.png';

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-white">
      <img 
        src={decor} 
        className="absolute top-0 right-0 z-0 pointer-events-none w-[60%] md:w-auto" 
        alt="" 
      />
      
      <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-4">
        <Navbar /> 
        <HeroContent />
      </div>
    </section>
  );
}

export default Hero;