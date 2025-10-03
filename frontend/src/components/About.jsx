import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import about1 from "../assets/about1.jpg";
import about2 from "../assets/about2.jpg";

const About = () => {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
        {/* Section Title */}
        <div className="text-center mt-6 sm:mt-8 md:mt-10 mb-8 sm:mb-12">
          <h2 className="uppercase tracking-widest text-xs sm:text-sm font-semibold text-gray-600">
            ABOUT
          </h2>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-black mt-2">
            MCS
          </h1>
        </div>

        <div className="bg-white">
          {/* TOP SECTION - Image Left, Text Right */}
          <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-12 mb-12 lg:mb-20">
            {/* Left: Image with torn effect */}
            <div className="w-full lg:w-1/2 relative">
              <div className="relative">
                {/* Torn paper effect container */}
                <div 
                  className="relative overflow-hidden"
                  style={{
                    WebkitMaskImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 400\" preserveAspectRatio=\"none\"><path d=\"M 0,0 L 380,0 C 385,10 390,5 395,15 L 400,400 L 20,400 C 15,395 10,398 5,390 L 0,0 Z\" fill=\"black\"/></svg>')",
                    maskImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 400\" preserveAspectRatio=\"none\"><path d=\"M 0,0 L 380,0 C 385,10 390,5 395,15 L 400,400 L 20,400 C 15,395 10,398 5,390 L 0,0 Z\" fill=\"black\"/></svg>')",
                    WebkitMaskSize: "100% 100%",
                    maskSize: "100% 100%",
                  }}
                >
                  <img
                    src={about1}
                    alt="Historic view"
                    className="w-full h-64 sm:h-80 md:h-96 lg:h-[450px] object-cover shadow-2xl"
                    loading="lazy"
                  />
                </div>
                {/* Shadow effect */}
                <div className="absolute inset-0 shadow-inner pointer-events-none"></div>
              </div>
            </div>

            {/* Right: Text Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center lg:pl-4">
              {/* Since 2000 Badge */}
              <div className="mb-4 sm:mb-6">
               
              </div>

              <p className="text-gray-800 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base md:text-xl font-medium">
               <span className="text-yellow-500 font-bold text-4xl">Since 2000</span> Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.
              </p>

              <p className="text-gray-600 leading-relaxed text-sm sm:text-base md:text-xl font-medium">
                Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics
              </p>
            </div>
          </div>

          {/* BOTTOM SECTION - Text Left, Image Right */}
          <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-12 mb-12 lg:mb-16 pt-0">
            {/* Left: Text Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center lg:pr-4">
              <p className="text-gray-800 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base md:text-xl font-medium">
                Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.
              </p>

              <p className="text-gray-600 leading-relaxed text-sm sm:text-base md:text-xl font-medium">
                Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics
              </p>
            </div>

            {/* Right: Image */}
            <div className="w-full lg:w-1/2 relative">
              <div className="relative">
                <img
                  src={about2}
                  alt="Vintage building"
                  className="w-full h-64 sm:h-72 md:h-80 lg:h-[380px] object-cover shadow-xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default About;