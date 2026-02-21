import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import MyCats from './components/MyCats';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';

function App() {
  return (
    <div className="bg-[#f0f4f8] dark:bg-[#0d1117] min-h-screen text-gray-900 dark:text-[#e6edf3] font-sans transition-colors duration-300 relative">
      <BackgroundEffects />
      <Header />
      <main className="pt-[80px] md:pt-[100px] overflow-x-hidden relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <MyCats />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
