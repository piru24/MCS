import React from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import HighDemandCourses from './HighDemandCourses';
import HistorySection from './HistorySection'; // ← Add this line
import ScrollingLogos from './ScrollingLogos';
import Footer from './Footer'; // ← Add this line

const Home = () => {
  return (
   <div className="font-Bell Gothic Std">
      <Header />
      <HeroSection />
      <HighDemandCourses />
      <HistorySection /> 
      <ScrollingLogos />
      <Footer />
    </div>
  );
};

export default Home;
