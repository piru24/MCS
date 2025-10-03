import React, { useEffect, useRef, useState } from 'react';
import graduateImage from '../assets/history.jpg'; 

const stats = [
  { label: 'SUCCESS RATES', value: 92, suffix: '%', color: 'text-red-600' },
  { label: 'GRADUACTES', value: 300, suffix: '+', color: 'text-red-600' },
  { label: 'STUDENTS', value: 400, suffix: '+', color: 'text-red-600' },
  { label: 'YEAR OF EXPERIENCE', value: 24, suffix: '+', color: 'text-red-600' },
];

const HistorySection = () => {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  // Trigger animation when section is in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // Run only once
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-16 px-6 md:px-16">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left: Content */}
        <div>
          <h2 className="text-2xl md:text-2xl font-bold text-blue-900 uppercase mb-6 ">
            History of Us
          </h2>
          <p className="text-gray-800 mb-4 leading-relaxed text-lg">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. 

Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.

          </p>
          <p className="text-gray-800 mb-6 leading-relaxed text-lg">
            Lorem Ipsum comes from sections 1.10.32 and 1.10.33... comes from a line in section 1.10.32.
          </p>

          {/* Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-6 mt-8 ">
            {stats.map((stat, index) => (
              <Counter
                key={index}
                end={stat.value}
                label={stat.label}
                suffix={stat.suffix}
                inView={inView}
                color={stat.color}
              />
            ))}
          </div>
        </div>

        {/* Right: Image */}
        <div>
          <img
            src={graduateImage}
            alt="Graduates"
            className="w-full  md:h-[700px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

// Counter component
const Counter = ({ end, label, suffix, inView, color }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 1500;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div className="text-center">
      <h3 className={`md:text-4xl font-bold ${color}`}>
        {count}
        {suffix}
      </h3>
      <p className="md:text-xl font-bold text-yellow-500 mt-1 uppercase tracking-wide">{label}</p>
    </div>
  );
};

export default HistorySection;
