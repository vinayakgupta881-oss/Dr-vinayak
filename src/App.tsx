import Hero from './components/Hero';
import Summary from './components/Summary';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Accomplishments from './components/Accomplishments';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <Hero />
      <Summary />
      <Skills />
      <Experience />
      <Education />
      <Accomplishments />
      <Contact />
    </div>
  );
}

export default App;
