
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Timeline from '@/components/Timeline';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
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
      <Timeline />
      <Testimonials />
      <Blog />
      <About />
      <Contact />
    </div>
  );
};

export default Index;
