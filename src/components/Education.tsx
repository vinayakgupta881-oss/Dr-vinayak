import { GraduationCap } from 'lucide-react';

export default function Education() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 border-b-2 border-gray-700 pb-4 hover:border-white transition-colors duration-300 inline-block">
          EDUCATION AND TRAINING
        </h2>

        <div className="relative border-l-4 border-gray-700 pl-6 hover:border-white hover:bg-gray-900 hover:bg-opacity-30 transition-all duration-300 p-4 rounded-r-lg group cursor-pointer">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-gray-800 group-hover:bg-white transition-all duration-300">
              <GraduationCap className="w-6 h-6 text-gray-400 group-hover:text-black transition-colors" />
            </div>
            <h3 className="text-2xl font-bold italic group-hover:text-gray-200 transition-colors duration-300">International Medical University</h3>
          </div>
          <p className="text-xl text-gray-300 group-hover:text-gray-100 transition-colors duration-300">
            <span className="font-semibold">MBBS:</span> General medicine
          </p>
        </div>
      </div>
    </section>
  );
}
