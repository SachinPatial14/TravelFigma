import React, { useState } from 'react';
import logo from '../assets/Logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Desitnations', href: '#' },
    { name: 'Hotels', href: '#' },
    { name: 'Flights', href: '#' },
    { name: 'Bookings', href: '#' },
    { name: 'Login', href: '#' },
  ];

  return (
    <nav className="relative z-50 flex items-center justify-between mx-auto mt-[20px] lg:mt-[47px] w-full max-w-[1160px] h-[40px] px-4 lg:px-0">
      {/* Logo */}
      <div className="flex-shrink-0">
        <img 
          src={logo} 
          alt="Jadoo Logo" 
          className="h-[28px] md:h-[34px] w-auto" 
        />
      </div>

      <div className="hidden lg:flex items-center gap-[60px]">
        <ul className="flex items-center gap-[40px] text-[#212832] font-medium text-[17px] font-['Google_Sans']">
          {navLinks.map((link) => (
            <li key={link.name} className="cursor-pointer hover:text-[#DF6951] transition-colors">
              {link.name}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-[30px]">
          <button className="px-[22px] py-[9px] border border-[#212832] rounded-[5px] text-[17px] font-medium hover:bg-[#212832] hover:text-white transition-all duration-300">
            Sign up
          </button>

          <div className="flex items-center gap-1 cursor-pointer group">
            <span className="text-[17px] font-medium uppercase text-[#212832]">EN</span>
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
              <path d="M1 1L5 5L9 1" stroke="#212832" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      <div className="lg:hidden flex items-center">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-[#212832] focus:outline-none"
        >
          {isOpen ? (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      <div className={`fixed inset-0 bg-white z-[100] transform ${isOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out lg:hidden`}>
        <div className="flex flex-col p-8">
          <div className="flex justify-between items-center mb-12">
            <img src={logo} alt="Logo" className="h-[30px]" />
            <button onClick={() => setIsOpen(false)}>
              <svg className="w-8 h-8 text-[#212832]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <ul className="flex flex-col gap-6 text-[22px] font-medium text-[#212832]">
            {navLinks.map((link) => (
              <li key={link.name} onClick={() => setIsOpen(false)} className="hover:text-[#DF6951]">
                {link.name}
              </li>
            ))}
            <li className="mt-4">
               <button className="w-full py-4 border border-[#212832] rounded-[10px] text-center">
                 Sign up
               </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;