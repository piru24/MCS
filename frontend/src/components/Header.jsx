import { useState, useEffect } from 'react';
import Logo from '../assets/mcs (1).jpg';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'auto';
  }, [mobileMenuOpen]);

  return (
    <header className="w-full bg-white shadow z-50">
      {/* Top Bar */}
      <div className="text-xs sm:text-sm md:text-base  font-semibold text-black flex flex-wrap justify-center sm:justify-end gap-1 sm:gap-2 md:gap-4 px-2 sm:px-6 md:px-12 py-2 sm:py-3 md:py-4 border-b">
        <span>FEES</span>
        <span>|</span>
        <span>DOWNLOADS</span>
        <span>|</span>
        <span>FAQ</span>
        <span>|</span>
        <span className="text-center sm:text-left">INQUIRIES : <strong>011 - 255 2454</strong></span>
      </div>

      {/* Logo + Nav + Apply Now */}
      <div className=" bg-[#002489] text-white flex flex-col lg:flex-row items-center lg:justify-between px-2 py-2 sm:px-6 md:px-12 pt-2 relative min-h-[80px] sm:min-h-[50px] lg:h-[10px] md:h-[110px]">
        {/* Left Logo */}
        <div className="flex items-center gap-0 mb-2 lg:mb-0 px-2 sm:px-3 md:px-5 pt-0 sm:pt-3 md:pt-0 ">
          <img src={Logo} alt="MCS Logo" className="w-16 h-16 sm:w-30 sm:h-30 md:w-26 md:h-30 lg:w-35 lg:h-35 lg:ml-20  object-contain md:mb-0" />
          <div className='bg-white text-center text-black px-2 py-2 sm:px-3 sm:py-3 md:px-5 md:py-5'>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-[#e30613] leading-6 font-BellGothicStd">MCS IT</p>
            <p className="text-sm sm:text-base md:text-xl font-bold text-[#e30613]">CAMPUS</p>
          </div>
        </div>

        {/* Toggle button for mobile and tablet */}
        <div className="absolute top-4 sm:top-5 right-4 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white hover:text-yellow-300"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Nav + Apply Now (lg and above) */}
        <div className="hidden lg:flex w-full items-center ">
          {/* Centered Nav */}
          <nav className="flex  flex-grow justify-center gap-6 font-semibold text-white text-base flex-wrap ">
            <a href="/" className=" border-r border-white pr-4 text-xl hover:text-yellow-300 transition-colors">HOME</a>
            <a href="/user/courses" className="border-r border-white pr-4 text-xl hover:text-yellow-300 transition-colors">COURSES</a>
            <a href="/about" className="border-r border-white pr-4 text-xl hover:text-yellow-300 transition-colors">ABOUT</a>
            <a href="#" className="border-r border-white pr-4 text-xl hover:text-yellow-300 transition-colors">BLOG</a>
            <a href="/contact" className="text-xl hover:text-yellow-300 transition-colors">CONTACT</a>
          </nav>

          {/* Apply Now Button */}
          <a
            href="#"
            className="hidden bg-[#d7192c] mt-10 px-20 py-2 text-white font-semibold text-base skew-x-[320deg] inline-block ml-4 hover:bg-[#b91527] transition-colors"
          >
            <span className="-skew-x-[320deg] block text-xl">APPLY NOW</span>
          </a>
        </div>

        {/* Tablet Horizontal Nav (md only) */}
        <div className="md:hidden  hidden md:flex lg:hidden w-full justify-center mt-4 pb-4">
          <nav className="flex justify-center gap-4 font-semibold text-white text-base flex-wrap">
            <a href="/" className=" border-r border-white pr-3 text-lg hover:text-yellow-300 transition-colors">HOME</a>
            <a href="/user/courses" className="border-r border-white pr-3 text-lg hover:text-yellow-300 transition-colors">COURSES</a>
            <a href="/about" className="border-r border-white pr-3 text-lg hover:text-yellow-300 transition-colors">ABOUT</a>
            <a href="#" className="border-r border-white pr-3 text-lg hover:text-yellow-300 transition-colors">BLOG</a>
            <a href="/contact" className="text-lg hover:text-yellow-300 transition-colors">CONTACT</a>
          </nav>
        </div>

        {/* Tablet Apply Now Button (md only) */}
        <div className="md:hidden hidden  md:flex lg:hidden sm:hidden justify-center pb-4">
          <a
            href="#"
            className="bg-[#d7192c] px-8 py-2 text-white font-semibold text-base skew-x-[320deg] inline-block hover:bg-[#b91527] transition-colors"
          >
            <span className="-skew-x-[320deg] block text-lg">APPLY NOW</span>
          </a>
        </div>
      </div>

      {/* Mobile and Small Tablet Nav + Apply Now */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#002489] text-white px-4 py-4 flex flex-col items-center gap-4 transition-all duration-300">
          <nav className="flex flex-col items-center gap-4 font-semibold text-base sm:text-lg w-full">
            <a href="/" className=" w-full text-center py-2 hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>HOME</a>
            <a href="/user/courses" className="w-full text-center py-2 hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>COURSES</a>
            <a href="/about" className="w-full text-center py-2 hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>ABOUT</a>
            <a href="#" className="w-full text-center py-2 hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>BLOG</a>
            <a href="/contact" className="w-full text-center py-2 hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>CONTACT</a>
          </nav>
          <a
            href="#"
            className="bg-[#d7192c] px-8 sm:px-10 py-3 text-white font-semibold text-base skew-x-[320deg] inline-block hover:bg-[#b91527] transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="-skew-x-[320deg] block text-center">APPLY NOW</span>
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;