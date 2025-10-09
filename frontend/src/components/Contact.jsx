import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import aboutImg from "../assets/contact.png";
import axios from "axios";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState(null);

  // Update state on input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const cleanData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      };

      const res = await axios.post("http://localhost:5000/api/contact", cleanData);

      if (res.status === 201) {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("❌ Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error.response || error);
      setStatus("⚠️ Something went wrong. Try later.");
    }
  };

  return (
    <div>
      <Header />
      
      {/* Page Title */}
      <div className="text-center mt-6 sm:mt-8 md:mt-10 px-4">
        <h2 className="uppercase tracking-widest text-xs sm:text-sm font-semibold font-bell text-gray-600">
          Contact
        </h2>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-bell text-black">MCS</h1>
      </div>

      {/* Main Question Section */}
      <div className="text-center mt-6 sm:mt-8 px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold font-bell text-[#002489] leading-tight">
          Have a Question?
        </h1>
        <p className="mt-2 sm:mt-3 font-medium max-w-4xl mx-auto text-[#002489] text-sm sm:text-base md:text-lg leading-relaxed px-4">
          Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, through the cites of the word in classical literature, discovered the undoubtable source
        </p>
      </div>

      {/* Main Contact Section */}
      <div className="flex justify-center mt-8 sm:mt-10 md:mt-12 mb-8 sm:mb-12 px-4">
        <div className="w-full max-w-4xl">
          
          {/* Desktop Layout */}
          <div className="hidden lg:flex bg-white rounded-[2rem] shadow-2xl overflow-hidden">
            {/* Left: Image */}
            <div className="w-1/3">
              <img
                src={aboutImg}
                alt="Graduate"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Middle: Contact Information */}
            <div className="w-1/3 bg-gray-100 p-8 flex flex-col justify-center">
              <h3 className="font-bold text-xl text-[#1e40af] mb-4 text-center">
                Contact Information
              </h3>
              <p className="text-gray-600 text-sm mb-6 text-center leading-relaxed">
                Contrary to popular belief, Lorem Ipsum is not simply random text.
              </p>
              
              <div className="space-y-4 space-x-4">
                {/* Phone */}
                <div className="flex items-center justify-center ">
                  <FiPhone className="text-[#1e40af] text-4xl mr-3 space-x-4" />
                  <div className="text-center">
                    <div className="text-gray-700 text-sm">011 255 2455</div>
                    <div className="text-gray-700 text-sm">+94 70 234 4343</div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center justify-center">
                  <FiMail className="text-[#1e40af] text-4xl mr-3 space-x-4" />
                  <span className="text-gray-700 text-sm">info@mcsit.lk</span>
                </div>

                {/* Location */}
                <div className="flex items-center justify-center">
                  <FiMapPin className="text-[#1e40af] text-4xl mr-3 space-x-4" />
                  <span className="text-gray-700 text-sm">jaffna, colombo</span>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="w-1/3 bg-gray-300 p-8">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm">
                    Your Name *
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors"
                    type="text"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm">
                    Your Email *
                  </label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors"
                    type="email"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm">
                    Your Subject *
                  </label>
                  <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors"
                    type="text"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="write here your message"
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors resize-none"
                    rows="3"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1e40af] text-white font-bold py-3 px-6 rounded-full hover:bg-blue-700 transition-colors text-sm"
                >
                  send
                </button>
              </form>
              {status && <p className="mt-4 text-center text-sm">{status}</p>}
            </div>
          </div>

          {/* Tablet Layout */}
          <div className="hidden md:flex lg:hidden bg-white rounded-[2rem] shadow-2xl overflow-hidden flex-col">
            {/* Top: Image and Contact Info */}
            <div className="flex">
              {/* Left: Image */}
              <div className="w-1/2">
                <img
                  src={aboutImg}
                  alt="Graduate"
                  className="w-full h-80 object-cover"
                />
              </div>

              {/* Right: Contact Information */}
              <div className="w-1/2 bg-gray-100 p-6 flex flex-col justify-center">
                <h3 className="font-bold text-lg text-[#1e40af] mb-4 text-center">
                  Contact Information
                </h3>
                <p className="text-gray-600 text-sm mb-6 text-center leading-relaxed">
                  Contrary to popular belief, Lorem Ipsum is not simply random text.
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-center">
                    <FiPhone className="text-[#1e40af] text-xl mr-3" />
                    <div className="text-center">
                      <div className="text-gray-700 text-xs">011 255 2455</div>
                      <div className="text-gray-700 text-xs">+94 70 234 4343</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center">
                    <FiMail className="text-[#1e40af] text-xl mr-3" />
                    <span className="text-gray-700 text-xs">info@mcsit.lk</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <FiMapPin className="text-[#1e40af] text-xl mr-3" />
                    <span className="text-gray-700 text-xs">jaffna, colombo</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom: Form */}
            <div className="bg-gray-100 p-6">
              <form className="grid grid-cols-2 gap-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1 text-sm">
                    Your Name *
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors"
                    type="text"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1 text-sm">
                    Your Email *
                  </label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors"
                    type="email"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label className="block font-semibold text-gray-700 mb-1 text-sm">
                    Your Subject *
                  </label>
                  <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors"
                    type="text"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label className="block font-semibold text-gray-700 mb-1 text-sm">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="write here your message"
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors resize-none"
                    rows="3"
                    required
                  />
                </div>

                <div className="col-span-2 flex justify-center">
                  <button
                    type="submit"
                    className="bg-[#1e40af] text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors text-sm"
                  >
                    send
                  </button>
                </div>
              </form>
              {status && <p className="mt-4 text-center text-sm">{status}</p>}
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden bg-white rounded-[1.5rem] shadow-2xl overflow-hidden mx-4">
            {/* Image */}
            <div className="w-full">
              <img
                src={aboutImg}
                alt="Graduate"
                className="w-full h-48 sm:h-56 object-cover"
              />
            </div>

            {/* Contact Information */}
            <div className="bg-gray-100 p-6">
              <h3 className="font-bold text-lg text-[#1e40af] mb-4 text-center">
                Contact Information
              </h3>
              <p className="text-gray-600 text-sm mb-6 text-center leading-relaxed">
                Contrary to popular belief, Lorem Ipsum is not simply random text.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-center">
                  <FiPhone className="text-[#1e40af] text-xl mr-3" />
                  <div className="text-center">
                    <div className="text-gray-700 text-sm">011 255 2455</div>
                    <div className="text-gray-700 text-sm">+94 70 234 4343</div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <FiMail className="text-[#1e40af] text-xl mr-3" />
                  <span className="text-gray-700 text-sm">info@mcsit.lk</span>
                </div>
                <div className="flex items-center justify-center">
                  <FiMapPin className="text-[#1e40af] text-xl mr-3" />
                  <span className="text-gray-700 text-sm">jaffna, colombo</span>
                </div>
              </div>

              {/* Form */}
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm">
                    Your Name *
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors"
                    type="text"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm">
                    Your Email *
                  </label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors"
                    type="email"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm">
                    Your Subject *
                  </label>
                  <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors"
                    type="text"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="write here your message"
                    className="w-full bg-transparent border-0 border-b-2 border-gray-400 py-2 px-0 text-sm focus:outline-none focus:border-[#1e40af] transition-colors resize-none"
                    rows="4"
                    required
                  />
                </div>

                <div className="flex justify-center pt-4">
                  <button
                    type="submit"
                    className="bg-[#1e40af] text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors text-sm w-full sm:w-auto"
                  >
                    send
                  </button>
                </div>
              </form>
              {status && <p className="mt-4 text-center text-sm">{status}</p>}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Contact;