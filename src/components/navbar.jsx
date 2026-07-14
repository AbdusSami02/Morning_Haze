import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className=" fixed top-0 left-0 right-0 bg-[#F1F0E4] backdrop-blur-md  text-[#408175]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full ">
            <img
              src="./public/logo.jfif"
              alt="Logo"
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
          <div>
            <p className="text-lg font-semibold">Morning Haze</p>
            <p className="text-sm text-[#408175]">Fresh roast daily</p>
          </div>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border  bg-[#558467] text-slate-100 transition "
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            <span className="text-2xl">{isOpen ? '×' : '☰'}</span>
          </button>
        </div>

        <div className={`w-full md:w-auto ${isOpen ? 'block' : 'hidden'} md:block`}>
          <div className="flex flex-col items-start gap-4 rounded-xl border border-slate-800 bg-[#F1F0E4] p-4 text-[#408175] shadow-lg md:mx-0 md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0 md:shadow-none">
            <a href="#home" className="transition-all duration-700 ease-in-out  hover:text-amber-500">Home</a>
            <a href="#menu" className="transition animate-bounce hover:text-amber-500">Menu</a>
            <a href="#location" className="transition hover:text-amber-500">Location</a>
            <a href="#contact" className="transition hover:text-amber-500">Contact</a>
            <div className="flex w-full flex-col gap-3 pt-2 md:w-auto md:flex-row md:pt-0">
              <a href="#menu" className="w-full rounded-full border border-[] px-4 py-2 text-sm font-semibold transition  md:w-auto inline-flex items-center justify-center">
                Order Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
    
  );
};

export default Navbar;
