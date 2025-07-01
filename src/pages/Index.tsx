
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Timeline from '@/components/Timeline';
import YearProgressSection from '@/components/YearProgressSection';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FloatingNavigation from '@/components/FloatingNavigation';
import FloatingPageNav from '@/components/FloatingPageNav';

const Index = () => {
  return (
    <div className="min-h-screen">
      <FloatingNavigation />
      <FloatingPageNav />
      <Hero />
      <Skills />
      <Projects />
      <Timeline />
      <YearProgressSection />
      <Testimonials />
      <Blog />
      <About />
      <Contact />
    </div>
  );
};

export default Index;
