
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      
      {/* New Navigation Target Sections */}
      <section id="academics" className="py-24 px-6 border-t border-border/5 bg-secondary/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-headline font-bold mb-12">Academics</h2>
          <div className="glass-morphism p-8 rounded-3xl">
            <p className="text-muted-foreground text-lg">Details about academic background and PGDM in FinTech will be showcased here.</p>
          </div>
        </div>
      </section>

      <section id="work-experience" className="py-24 px-6 border-t border-border/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-headline font-bold mb-12">Work Experience</h2>
          <div className="glass-morphism p-8 rounded-3xl">
            <p className="text-muted-foreground text-lg">In-depth exploration of 3 years in Salesforce and Veeva CRM development.</p>
          </div>
        </div>
      </section>

      <section id="certifications" className="py-24 px-6 border-t border-border/5 bg-secondary/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-headline font-bold mb-12">Certifications</h2>
          <div className="glass-morphism p-8 rounded-3xl">
            <p className="text-muted-foreground text-lg">Professional certifications and technical achievements.</p>
          </div>
        </div>
      </section>

      <section id="publications" className="py-24 px-6 border-t border-border/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-headline font-bold mb-12">Publications</h2>
          <div className="glass-morphism p-8 rounded-3xl">
            <p className="text-muted-foreground text-lg">Research papers, articles, and documented thought leadership.</p>
          </div>
        </div>
      </section>

      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
