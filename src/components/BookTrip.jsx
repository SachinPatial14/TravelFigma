import React from 'react';
import greeceCard from '../assets/greeceimg.png'; 
import icon1 from '../assets/Group 7.png';
import icon2 from '../assets/Group 12.png';
import icon3 from '../assets/Group 11.png';

const BookTrip = () => {
  const steps = [
    {
      id: 1,
      icon: icon1,
      title: "Choose Destination",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
      color: "bg-[#F0BB1F]"
    },
    {
      id: 2,
      icon: icon2,
      title: "Make Payment",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
      color: "bg-[#F15A2B]"
    },
    {
      id: 3,
      icon: icon3,
      title: "Reach Airport on Selected Date",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
      color: "bg-[#006380]"
    }
  ];

  return (
    <section className="relative w-full max-w-[1114px] mx-auto mt-[150px] mb-[100px] px-6 lg:px-0">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-0">
        
        <div className="w-full lg:w-[511px]">
          <h3 className="text-[#5E6282] font-poppins font-semibold text-[18px] mb-4 text-center lg:text-left">
            Easy and Fast
          </h3>
          
          <h2 className="text-[#14183E] font-volkhov font-bold text-[36px] md:text-[50px] leading-[1.2] capitalize mb-8 text-center lg:text-left">
            Book Your Next Trip <br className="hidden md:block" /> In 3 Easy Steps
          </h2>
          {/* book steps */}
          <div className="flex flex-col gap-8 max-w-[395px] mx-auto lg:mx-0">
            {steps.map((step) => (
              <div key={step.id} className="flex items-start gap-5">
                <div className={`${step.color} w-[47px] h-[48px] rounded-[13px] flex shrink-0 items-center justify-center`}>
                  <img src={step.icon} alt="" className="w-5 h-5 object-contain" />
                </div>
                
                <div className="flex flex-col">
                  <h4 className="text-[#5E6282] font-bold text-[16px] mb-1">
                    {step.title}
                  </h4>
                  <p className="text-[#5E6282] font-normal text-[16px] leading-[124.5%]">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full lg:w-[485px] flex justify-center lg:justify-end">
          <div className="absolute top-[-50px] right-[20px] w-[354px] h-[354px] bg-[#59B1E6] opacity-40 blur-[75px] -z-10"></div>
          
          <img 
            src={greeceCard} 
            alt="Trip to Greece Card" 
            className="w-full max-w-[485px] h-auto object-contain drop-shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
};

export default BookTrip;