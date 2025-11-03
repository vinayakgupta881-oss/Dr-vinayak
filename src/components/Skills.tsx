import { CheckCircle2 } from 'lucide-react';

export default function Skills() {
  const skillsColumn1 = [
    'Internal medicine and outpatient care',
    'Patient assessment',
    'Clinical evaluation',
    'Treatment planning',
    'Medication management',
    'Team collaboration',
    'Clinical protocol adherence',
    'Emergency room management',
    'Oral surgery techniques'
  ];

  const skillsColumn2 = [
    'Comprehensive medical care',
    'Primary and patient care',
    'Physical examinations',
    'Health education and promotion',
    'Medical history assessment',
    'Suturing and surgical procedures',
    'Laboratory testing and analysis',
    'Electrocardiogram (EKG) interpretation'
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 border-b-2 border-gray-700 pb-4 hover:border-white transition-colors duration-300 inline-block">
          SKILLS
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            {skillsColumn1.map((skill, index) => (
              <div
                key={index}
                className="flex items-start gap-3 group p-3 rounded-lg hover:bg-gray-800 transition-all duration-300 cursor-pointer"
                style={{
                  animation: `slideInUp 0.5s ease-out ${index * 0.05}s both`
                }}
              >
                <CheckCircle2 className="w-5 h-5 mt-1 text-gray-400 group-hover:text-white transition-all duration-300 flex-shrink-0 group-hover:scale-110" />
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300">{skill}</span>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {skillsColumn2.map((skill, index) => (
              <div
                key={index}
                className="flex items-start gap-3 group p-3 rounded-lg hover:bg-gray-800 transition-all duration-300 cursor-pointer"
                style={{
                  animation: `slideInUp 0.5s ease-out ${index * 0.05}s both`
                }}
              >
                <CheckCircle2 className="w-5 h-5 mt-1 text-gray-400 group-hover:text-white transition-all duration-300 flex-shrink-0 group-hover:scale-110" />
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
