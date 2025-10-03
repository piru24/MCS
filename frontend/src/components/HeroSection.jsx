import Logo from '../assets/image.jpg';
import { useState, useEffect } from 'react';
import image1 from '../assets/image5.png';
import image2 from '../assets/image.jpg';
import image3 from '../assets/image.jpg'; 
import image4 from '../assets/image4.jpg';
import image5 from '../assets/image5.png';
import { ChevronLeft, ChevronRight } from 'lucide-react'; // install lucide-react if not already installed

const HeroSection = () => {
  const images = [image1, image2, image3, image4, image5];
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Welcome Message */}
      <div className="text-center mt-2 md:mt-5 mb-1 md:mb-2">
        <h2 className="text-lg md:text-xl font-bold text-black font-bell">WELCOME TO MCS</h2>
        <p className="text-xs md:text-sm font-bold text-black tracking-wide uppercase">– Shaping the Future of CPUs</p>
      </div>

      {/* Hero Section */}
      <section className="relative bg-black text-white overflow-hidden">
        {/* Carousel Image */}
        <img
          src={images[currentIndex]}
          alt="Cybersecurity Banner"
          className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover opacity-70 transition-all duration-700"
        />

        {/* Carousel Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black/50 p-2 rounded-full hover:bg-black"
        >
          <ChevronLeft className="text-white w-5 h-5" />
        </button>
        <button
          onClick={goToNext}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black/50 p-2 rounded-full hover:bg-black"
        >
          <ChevronRight className="text-white w-5 h-5" />
        </button>

        {/* Bottom Right Tagline */}
        <p className="absolute right-4 bottom-4 sm:right-8 sm:bottom-6 md:right-12 md:bottom-8 uppercase font-semibold tracking-wide text-lg md:text-2xl sm:text-base bg-black/60 px-2 py-1 rounded">
          MCS | IT CAMPUS
        </p>
      </section>
    </>
  );
};

export default HeroSection;
