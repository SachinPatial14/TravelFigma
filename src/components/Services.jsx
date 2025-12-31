import React from 'react';
import group4 from '../assets/Group 4.png';
import activeRectangle from '../assets/Rectangle 157.png';
import weatherIcon from '../assets/Group 48.png';
import flightsIcon from '../assets/Group 51.png';
import localIcon from '../assets/Group 50.png';
import customIcon from '../assets/Group 49.png';

const Services = () => {
  const serviceData = [
    {
      title: "Calculated Weather",
      desc: "Built Wicket longer admire do barton vanity itself do in it.",
      icon: weatherIcon,
      active: false
    },
    {
      title: "Best Flights",
      desc: "Engrossed listening. Park gate sell they west hard for the.",
      icon: flightsIcon,
      active: true 
    },
    {
      title: "Local Events",
      desc: "Barton vanity itself do in it. Preferd to men it engrossed listening.",
      icon: localIcon,
      active: false
    },
    {
      title: "Customization",
      desc: "We deliver outsourced aviation services for military customers",
      icon: customIcon,
      active: false
    }
  ];

  return (
    <section className="relative w-full max-w-[1228px] mx-auto mt-[100px] mb-[100px] px-6">
      
      <div className="absolute top-0 right-[-20px] lg:right-[-50px] z-0 pointer-events-none">
        <img 
          src={group4} 
          alt="" 
          className="w-[100px] md:w-[153px] h-auto opacity-100"
        />
      </div>

      <div className="text-center mb-16 lg:mb-24">
        <h3 className="text-[#5E6282] font-google font-semibold text-[18px] uppercase tracking-widest mb-3">
          CATEGORY
        </h3>
        <h2 className="text-[#14183E] font-volkhov font-bold text-[36px] md:text-[50px] leading-tight capitalize">
          We Offer Best Services
        </h2>
      </div>
       {/* services */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
        {serviceData.map((service, index) => (
          <div key={index} className="relative group flex flex-col items-center">
            
            {service.active && (
              <div className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 z-0 hidden sm:block">
                <img 
                  src={activeRectangle} 
                  alt="" 
                  className="w-[80px] md:w-[100px] h-[80px] md:h-[100px]"
                />
              </div>
            )}

            <div className={`
              relative z-10 flex flex-col items-center text-center p-8 md:p-10 transition-all duration-500 w-full
              ${service.active 
                ? "bg-white shadow-[0px_40px_90px_rgba(0,0,0,0.06)] rounded-[36px]" 
                : "bg-transparent hover:bg-white hover:shadow-2xl rounded-[36px] cursor-pointer"}
            `}>
              
              <div className="relative h-[80px] w-full flex items-center justify-center mb-8">
                <img 
                  src={service.icon} 
                  alt={service.title} 
                  className="object-contain max-h-full transition-transform duration-300 group-hover:scale-110" 
                />
              </div>

              <h4 className="text-[#1E1D4C] font-bold text-[20px] mb-4">
                {service.title}
              </h4>

              <p className="text-[#5E6282] font-medium text-[16px] leading-[26px] max-w-[180px]">
                {service.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;