import React from 'react';
import card1 from '../assets/Destination 1.png'; 
import card2 from '../assets/Destination.png';
import card3 from '../assets/Destination 2.png';
import spiralDecor from '../assets/spiraldecore.png';

const Destinations = () => {
  return (
    <section className="relative w-full max-w-[1102px] mx-auto mt-[120px] mb-[100px] px-6">
      
      <div className="absolute top-[280px] right-[-40px] z-0 pointer-events-none hidden lg:block">
        <img 
          src={spiralDecor} 
          alt="" 
          className="w-[96px] h-[252px] object-contain"
        />
      </div>

      {/* Header */}
      <div className="text-center mb-[60px] relative z-10">
        <h3 className="text-[#5E6282] font-poppins font-semibold text-[18px] uppercase tracking-wider mb-2">
          Top Selling
        </h3>
        <h2 className="text-[#14183E] font-volkhov font-bold text-[36px] md:text-[50px] leading-tight capitalize">
          Top Destinations
        </h2>
      </div>
      {/* card area */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 relative z-10 justify-items-center">
        
        <div className="transition-transform duration-300 hover:-translate-y-2">
          <img 
            src={card1} 
            alt="Rome, Italy" 
            className="w-[315px] h-[457px] shadow-[0px_100px_80px_rgba(0,0,0,0.02)] rounded-[24px] object-cover"
          />
        </div>

        <div className="transition-transform duration-300 hover:-translate-y-2">
          <img 
            src={card2} 
            alt="London, UK" 
            className="w-[315px] h-[457px] shadow-[0px_100px_80px_rgba(0,0,0,0.02)] rounded-[24px] object-cover"
          />
        </div>

        <div className="transition-transform duration-300 hover:-translate-y-2">
          <img 
            src={card3} 
            alt="Full Europe" 
            className="w-[315px] h-[457px] shadow-[0px_100px_80px_rgba(0,0,0,0.02)] rounded-[24px] object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default Destinations;