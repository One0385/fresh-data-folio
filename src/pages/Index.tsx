
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FloatingNavigation from '@/components/FloatingNavigation';

const Index = () => {
  return (
    <div className="min-h-screen">
      <FloatingNavigation />
      <Hero />
      <Skills />
      <Projects />
      <About />
      <Contact />
    </div>
  );
};

export default Index;
