import React from 'react';
import heroNewImage from '../assets/heroimg.png'; 

const HeroContent = () => {
  return (
    <main className="relative z-10 flex flex-col lg:flex-row items-center justify-between mx-auto mt-10 md:mt-16 lg:mt-[60px] w-full max-w-[1200px]">
      
      <div className="flex-1 max-w-[630px] z-20 text-center lg:text-left order-2 lg:order-1">
        <h3 className="text-[#DF6951] font-bold text-[16px] md:text-[20px] uppercase tracking-wider mb-4 lg:mb-6">
          Best Destinations around the world
        </h3>
        
        <h1 className="text-[#181E4B] font-serif font-bold text-[40px] md:text-[60px] lg:text-[84px] leading-[1.1] lg:leading-[89px] tracking-[-0.04em] mb-6">
          Travel, enjoy <br /> 
          <span className="relative inline-block">
            and live a new
            <svg className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-[8px] md:h-[12px]" viewBox="0 0 385 12" fill="none">
               <path d="M3 9C118.957 2.33229 247.427 -1.85281 382 9" stroke="#DF6951" strokeWidth="6" strokeLinecap="round"/>
            </svg>
          </span> <br />
          and full life
        </h1>

        <p className="text-[#5E6282] text-[14px] md:text-[16px] leading-[24px] md:leading-[30px] font-medium mb-8 lg:mb-10 max-w-[477px] mx-auto lg:mx-0">
          Built Wicket longer admire do barton vanity itself do in it. 
          Preferred to sportsmen it engrossed listening.
        </p>

        <div className="flex flex-row items-center justify-center lg:justify-start gap-4 md:gap-10">
          <button className="bg-[#F1A501] text-white px-6 md:px-9 py-3 md:py-4 rounded-xl shadow-lg hover:bg-[#e09600] transition-all font-semibold text-sm md:text-base">
            Find out more
          </button>
          
          <button className="flex items-center gap-2 md:gap-4 group">
            <div className="w-[40px] h-[40px] md:w-[52px] md:h-[52px] bg-[#DF6951] rounded-full flex items-center justify-center shadow-md">
              <svg width="12" height="14" viewBox="0 0 15 18" fill="white">
                <path d="M15 9L0 17.6603L0 0.339745L15 9Z" fill="white"/>
              </svg>
            </div>
            <span className="text-[#686D77] font-medium text-sm md:text-[17px]">Play Demo</span>
          </button>
        </div>
      </div>
       {/* hero-image */}
      <div className="flex-1 flex justify-center lg:justify-end mb-10 lg:mb-0 order-1 lg:order-2">
        <img 
          src={heroNewImage} 
          alt="Traveler" 
          className="w-[85%] md:w-[70%] lg:w-full h-auto max-w-[700px] object-contain drop-shadow-xl" 
        />
      </div>
    </main>
  );
};

export default HeroContent;