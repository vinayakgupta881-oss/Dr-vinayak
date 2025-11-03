import { MapPin, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <section className="relative py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-transparent opacity-50"></div>

      <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5" style={{animation: 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) 2s infinite'}}></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="relative w-48 h-48 md:w-64 md:h-64 group">
            <div className="absolute -inset-2 bg-gradient-to-r from-white via-gray-400 to-white rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl transform transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl">
              <img
                src="/SmartSelect_20251103_215944_Gallery.jpg"
                alt="Dr Vinayak Gupta"
                className={`w-full h-full object-cover transition-all duration-700 ${
                  isImageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                } group-hover:scale-110`}
                onLoad={() => setIsImageLoaded(true)}
              />
              {!isImageLoaded && (
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 animate-pulse"></div>
              )}
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="inline-block md:inline-block">
              <h1 className="text-5xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                DR VINAYAK GUPTA
              </h1>
              <div className="h-1 w-0 md:w-24 bg-gradient-to-r from-white to-transparent group-hover:w-full transition-all duration-500 mx-auto md:mx-0"></div>
            </div>

            <p className="mt-6 text-lg text-gray-300 font-medium">
              Medical Officer • Internal Medicine Specialist
            </p>

            <div className="space-y-3 mt-8">
              <div className="flex items-center justify-center md:justify-start gap-3 group/item cursor-pointer hover:translate-x-2 transition-transform duration-300">
                <div className="p-2 rounded-lg bg-gray-800 group-hover/item:bg-white transition-all duration-300">
                  <MapPin className="w-5 h-5 text-gray-300 group-hover/item:text-black transition-colors" />
                </div>
                <span className="text-gray-300 group-hover/item:text-white transition-colors">Prayagraj 229412</span>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-3 group/item cursor-pointer hover:translate-x-2 transition-transform duration-300">
                <div className="p-2 rounded-lg bg-gray-800 group-hover/item:bg-white transition-all duration-300">
                  <Phone className="w-5 h-5 text-gray-300 group-hover/item:text-black transition-colors" />
                </div>
                <span className="text-gray-300 group-hover/item:text-white transition-colors">9310885808</span>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-3 group/item hover:translate-x-2 transition-transform duration-300">
                <div className="p-2 rounded-lg bg-gray-800 group-hover/item:bg-white transition-all duration-300">
                  <Mail className="w-5 h-5 text-gray-300 group-hover/item:text-black transition-colors" />
                </div>
                <a href="mailto:VINAYAKGUPTA881@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                  VINAYAKGUPTA881@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
