import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <section className="py-16 px-6 bg-gradient-to-r from-black to-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 border-b-2 border-gray-700 pb-4 hover:border-white transition-colors duration-300 inline-block">
          EXPERIENCE
        </h2>

        <div className="space-y-8">
          <div className="relative border-l-4 border-gray-700 pl-6 hover:border-white hover:bg-gray-900 hover:bg-opacity-50 transition-all duration-300 p-4 rounded-r-lg group cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-gray-800 group-hover:bg-white transition-all duration-300">
                <Briefcase className="w-6 h-6 text-gray-400 group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-2xl font-bold group-hover:text-gray-200 transition-colors duration-300">INTERNSHIP</h3>
            </div>
            <p className="text-xl text-gray-300 mb-2 group-hover:text-gray-100 transition-colors duration-300">
              <span className="font-semibold">District Hospital</span>, Kaushambi
            </p>
          </div>

          <div className="relative border-l-4 border-gray-700 pl-6 hover:border-white hover:bg-gray-900 hover:bg-opacity-50 transition-all duration-300 p-4 rounded-r-lg group cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-gray-800 group-hover:bg-white transition-all duration-300">
                <Briefcase className="w-6 h-6 text-gray-400 group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-2xl font-bold group-hover:text-gray-200 transition-colors duration-300">MEDICAL OFFICER</h3>
            </div>
            <p className="text-xl text-gray-300 mb-4 group-hover:text-gray-100 transition-colors duration-300">
              <span className="font-semibold italic">Apollo Hospitals</span>, Lucknow
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3 group/item hover:translate-x-2 transition-transform duration-300">
                <span className="text-gray-500 mt-1 group-hover:text-gray-300 transition-colors">•</span>
                <span className="group-hover/item:text-gray-100 transition-colors">Conducted patient assessments and medical evaluations to determine treatment plans.</span>
              </li>
              <li className="flex items-start gap-3 group/item hover:translate-x-2 transition-transform duration-300">
                <span className="text-gray-500 mt-1 group-hover:text-gray-300 transition-colors">•</span>
                <span className="group-hover/item:text-gray-100 transition-colors">Collaborated with healthcare teams to ensure coordinated patient care and medication management.</span>
              </li>
              <li className="flex items-start gap-3 group/item hover:translate-x-2 transition-transform duration-300">
                <span className="text-gray-500 mt-1 group-hover:text-gray-300 transition-colors">•</span>
                <span className="group-hover/item:text-gray-100 transition-colors">Adhered to clinical protocols and safety standards during patient interactions and procedures.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
