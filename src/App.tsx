import { Navbar, Hero, About, Skills, Experience, Projects, Contact, Footer, ThemeProvider } from './components/Portfolio';
import { motion } from 'framer-motion';
import { Award, ChevronRight } from 'lucide-react';
import { CERTIFICATIONS } from './data/portfolio';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-950 text-slate-200 dark:bg-slate-950 dark:text-slate-200 light:bg-slate-50 light:text-slate-900 transition-colors duration-300">
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          
          {/* Certifications Section */}
          <section id="certifications" className="py-24 px-6 bg-slate-900/50 dark:bg-slate-900/50 light:bg-slate-100">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Honors & <span className="text-primary">Awards</span></h2>
                <p className="text-slate-400 light:text-slate-600">Recognitions and certifications I've earned.</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {CERTIFICATIONS.map((cert, idx) => (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass p-8 rounded-3xl group hover:border-primary/50 transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                      <Award size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                    <p className="text-slate-500 text-sm mb-4">{cert.issuer}</p>
                    <div className="flex items-center gap-2 text-primary text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      Verified <ChevronRight size={14} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <Contact />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}
