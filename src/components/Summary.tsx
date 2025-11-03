import { useState } from 'react';

export default function Summary() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <section className="py-16 px-6 bg-gradient-to-r from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute w-40 h-40 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10 -top-20 -left-20 animate-pulse"></div>
        <div className="absolute w-40 h-40 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10 -bottom-20 -right-20" style={{animation: 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) 2s infinite'}}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-8 border-b-2 border-gray-700 pb-4 hover:border-white transition-colors duration-300 inline-block">
          SUMMARY
        </h2>
        <div
          className="p-8 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-gray-500 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl cursor-pointer group"
          onMouseEnter={() => setIsVisible(true)}
          onMouseLeave={() => setIsVisible(false)}
        >
          <p className="text-gray-300 text-lg leading-relaxed group-hover:text-gray-100 transition-colors duration-300">
            Dynamic medical professional with experience as a Medical Officer at Apollo Hospitals,
            excelling in patient assessments and treatment planning. Proven ability to collaborate
            effectively with healthcare teams while adhering to clinical protocols. Skilled in internal
            medicine and passionate about delivering comprehensive care, ensuring optimal patient
            outcomes through effective communication and clinical expertise.
          </p>
          <div className={`mt-4 h-1 bg-gradient-to-r from-white to-transparent transition-all duration-500 ${isVisible ? 'w-full' : 'w-0'}`}></div>
        </div>
      </div>
    </section>
  );
}
