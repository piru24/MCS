import React from "react";
import logo from "../assets/mcsbgremoved.jpg";        // Logo
import anniversary from "../assets/footer.jpg"; // Anniversary badge
import bgImage from "../assets/image.jpg";       // Background image
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCamera,
  FaPlay,
  FaFacebook,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="text-black"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* White transparent content block */}
      <div className="bg-white/90 py-5 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-6 items-start">

          {/* Logo + Title */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <img src={logo} alt="MCS Logo" className="md:w-40  w-24 mb-2" />
            <h2 className="text-red-600 font-bold text-xl md:text-center md:px-10">
              MCS IT <br /> CAMPUS
            </h2>
          </div>

          {/* Description next to logo */}
          <div className="text-lg text-black-700 text-center md:text-left flex items-start md:mt-6 font-bell ">
            <p>
              Contrary to popular belief, Lorem Ipsum is not simply random text.
              It has roots in a piece of classical Latin literature from 45 BC,
              making it over 2000 years old. Richard McClintock
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:px-12">
            <h3 className="font-bold text-xl mb-2 md:mt-5 ">Quick Links</h3>
            <ul className="space-y-1 text-lg underline">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About us</a></li>
              <li><a href="/contact">Contact us</a></li>
              <li><a href="/user/courses">Course Details</a></li>
            </ul>
          </div>

          {/* Contact Info & Anniversary Badge */}
          <div className="space-y-4 text-lg md:mt-6 ">
            <div className="flex items-start gap-2">
              <span className="text-red-600 text-2xl px-2"><FaPhone /></span>
              <span>+94 77 123 4567</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-600 text-2xl px-2"><FaEnvelope /></span>
              <span>info@mcsitcampus.lk</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-600 text-2xl px-2"><FaMapMarkerAlt /></span>
              <span>34 Ramanathan Rd, Jaffna</span>
            </div>
        
          </div>
          <div className="md:mt-0">
              <img src={anniversary} alt="25th Anniversary" className="md:w-50 w-24 md:ml-auto " />
        </div>
       
        </div>
         <div className="grid grid-cols-1 md:grid-cols-3 md:gap-40 gap-2 md:text-2xl md:mt-2 md:px-70">
  <button className="flex items-center text-blue-900">
    <FaInstagram className="text-xl" />
    <span className="ml-2 text-lg">@mcsitcampus</span>
  </button>
  <button className="flex items-center text-blue-900">
    <FaYoutube className="text-xl" />
    <span className="ml-2 text-lg">@mcsitcampus</span>
  </button>
  <button className="flex items-center text-blue-900">
    <FaFacebook className="text-xl" />
    <span className="ml-2 text-lg">@mcsitcampus</span>
  </button>
</div>

      </div>
      
      

      {/* Bottom Bar */}
      <div className="bg-[#002489] text-white text-sm text-b py-4">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-6 space-y-2 md:space-y-0">
         
          <p className="text-center md:px-68">
            Copyright 2025 © MCS IT Campus. All Rights Reserved. Concept designed and developed by Hiiiive
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
