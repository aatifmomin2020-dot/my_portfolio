import React, { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail, Download, ExternalLink, Code, Brain, Database, Terminal, Award, ChevronRight, Send, Sun, Moon } from 'lucide-react';
import { cn } from '../lib/utils';
import { PROJECTS, SKILLS, EXPERIENCES, CERTIFICATIONS } from '../data/portfolio';

// --- Theme Context ---
const ThemeContext = createContext<{ theme: 'dark' | 'light', toggleTheme: () => void }>({
  theme: 'dark',
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// --- Navbar ---
export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
  {
    name: 'Resume',
    href: 'https://drive.google.com/file/d/1stMPwQZ90qffsGy-P1uoHAbvpL0Bplnf/preview',
    external: true
  }
];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-slate-950/80 backdrop-blur-md border-b border-white/10 py-3 dark:bg-slate-950/80 bg-white/80 border-slate-200" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="text-2xl font-display font-bold text-gradient">Atif Ali</a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-slate-400 hover:text-primary transition-colors dark:text-slate-400 text-slate-600"
            >
              {link.name}
            </a>
          ))}
          
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-white/10 transition-colors text-slate-400"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className="px-5 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all text-sm font-medium">
            Resume
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-white/10 transition-colors text-slate-400"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            className="text-slate-200 dark:text-slate-200 text-slate-800"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-slate-900 border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium text-slate-400"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="px-5 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all text-sm font-medium">
             Resume
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Hero Section ---
export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden px-6">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20"
          >
            Available for Internships
          </motion.span>
          <h1 className="text-5xl lg:text-7xl font-display font-bold mb-6 leading-tight">
            Hi, I'm <span className="text-gradient">AtifAli Momin</span>
          </h1>
          <p className="text-xl text-slate-400 mb-8 max-w-lg leading-relaxed">
            Machine Learning Engineer | Full Stack Developer. 
            Building intelligent systems and scalable web applications.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
  <a
    href="#projects"
    className="px-8 py-4 rounded-xl bg-primary text-white font-bold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all"
  >
    View Projects
  </a>

  <a
    href="https://drive.google.com/file/d/1stMPwQZ90qffsGy-P1uoHAbvpL0Bplnf/preview"
    target="_blank"
    rel="noopener noreferrer"
    className="px-8 py-4 rounded-xl glass text-white font-bold hover:bg-white/10 transition-all flex items-center gap-2"
  >
    <Download size={20} />
    Resume
  </a>
</div>  

          <div className="flex items-center gap-6">
            <a href="https://github.com/aatifmomin2020-dot" target="_blank" className="text-slate-400 hover:text-white transition-colors">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/atifali-momin-71b398391" target="_blank" className="text-slate-400 hover:text-white transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="mailto:atifalimomin85@gmail.com" className="text-slate-400 hover:text-white transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 w-full aspect-square rounded-3xl overflow-hidden border border-white/10 glass p-8 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="p-6 rounded-2xl bg-slate-800/50 border border-white/5 flex flex-col items-center gap-3">
                <Brain className="text-primary" size={40} />
                <span className="text-sm font-medium">Machine Learning</span>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/50 border border-white/5 flex flex-col items-center gap-3">
                <Code className="text-secondary" size={40} />
                <span className="text-sm font-medium">Full Stack</span>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/50 border border-white/5 flex flex-col items-center gap-3">
                <Database className="text-accent" size={40} />
                <span className="text-sm font-medium">Data Science</span>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/50 border border-white/5 flex flex-col items-center gap-3">
                <Terminal className="text-emerald-400" size={40} />
                <span className="text-sm font-medium">Automation</span>
              </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/30 rounded-full blur-2xl" />
          <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-secondary/30 rounded-full blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
};

// --- About Section ---
export const About = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="space-y-6 text-slate-400 leading-relaxed text-lg">
              <p>
                I am a 2nd-year B.Tech student in Artificial Intelligence & Data Science at CSMSS Chh. Shahu College of Engineering. 
                My journey in tech is driven by a passion for solving real-world problems through intelligent systems and scalable web applications.
              </p>
              <p>
                With a strong foundation in Machine Learning and Full Stack development, I've worked on projects ranging from NLP-based spam detection to automated business communication systems. 
                I enjoy the challenge of bridging the gap between complex algorithms and user-friendly interfaces.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <h4 className="text-white font-bold mb-1">Education</h4>
                  <p className="text-sm">B.Tech in AI & DS (2nd Year)</p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Location</h4>
                  <p className="text-sm">Sambhaji Nagar, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="h-48 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent border border-white/10 flex items-center justify-center p-6 text-center">
                <div>
                  <span className="block text-4xl font-bold text-white mb-2">9+</span>
                  <span className="text-xs text-slate-400 uppercase tracking-widest">Projects Built</span>
                </div>
              </div>
              <div className="h-64 rounded-2xl bg-slate-900 border border-white/10 overflow-hidden relative group">
                 <img src="https://picsum.photos/seed/code/400/600" alt="Coding" className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-64 rounded-2xl bg-slate-900 border border-white/10 overflow-hidden relative group">
                 <img src="https://picsum.photos/seed/ml/400/600" alt="ML" className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
              </div>
              <div className="h-48 rounded-2xl bg-gradient-to-br from-secondary/20 to-transparent border border-white/10 flex items-center justify-center p-6 text-center">
                <div>
                  <span className="block text-4xl font-bold text-white mb-2">2</span>
                  <span className="text-xs text-slate-400 uppercase tracking-widest">Internships</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Skills Section ---
export const Skills = () => {
  const categories = ['Language', 'ML', 'Web', 'Tool'];
  
  return (
    <section id="skills" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Technical <span className="text-primary">Expertise</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">A comprehensive overview of my technical stack and proficiency levels.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                {cat === 'Language' && <Terminal size={20} className="text-primary" />}
                {cat === 'ML' && <Brain size={20} className="text-secondary" />}
                {cat === 'Web' && <Code size={20} className="text-accent" />}
                {cat === 'Tool' && <Database size={20} className="text-emerald-400" />}
                {cat === 'Language' ? 'Languages' : cat === 'ML' ? 'ML & Data Science' : cat === 'Web' ? 'Web Dev' : 'Tools & Platforms'}
              </h3>
              <div className="space-y-5">
                {SKILLS.filter(s => s.category === cat).map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className={cn(
                          "h-full rounded-full",
                          cat === 'Language' ? "bg-primary" : cat === 'ML' ? "bg-secondary" : cat === 'Web' ? "bg-accent" : "bg-emerald-400"
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Experience Section ---
export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Work <span className="text-primary">Experience</span></h2>
          <p className="text-slate-400">My professional journey and internship contributions.</p>
        </div>

        <div className="space-y-12">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l-2 border-primary/30 pb-4"
            >
              <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              <div className="glass p-8 rounded-3xl">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-slate-400">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-3 text-slate-400">
                      <ChevronRight size={18} className="text-primary shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Projects Section ---
export const Projects = () => {
  const [filter, setFilter] = useState<'All' | 'ML' | 'Web'>('All');
  
  const filteredProjects = PROJECTS.filter(p => filter === 'All' || p.category === filter);

  return (
    <section id="projects" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
            <p className="text-slate-400">A selection of my recent works in ML and Web Development.</p>
          </div>
          <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
            {['All', 'ML', 'Web'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={cn(
                  "px-6 py-2 rounded-lg text-sm font-medium transition-all",
                  filter === f ? "bg-primary text-white shadow-lg" : "text-slate-400 hover:text-white"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl overflow-hidden border border-white/10 glass"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    {project.github && (
                      <a href={project.github} target="_blank" className="p-3 rounded-full bg-white text-slate-950 hover:bg-primary hover:text-white transition-all">
                        <Github size={20} />
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" className="p-3 rounded-full bg-white text-slate-950 hover:bg-primary hover:text-white transition-all">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex gap-2 mb-4">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.description}</p>
                  <a href={project.github} target="_blank" className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-primary transition-colors">
                    View Source <ChevronRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

// --- Contact Section ---
export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Let's <span className="text-primary">Connect</span></h2>
            <p className="text-slate-400 text-lg mb-12 max-w-md">
              Have a project in mind or just want to say hi? Feel free to reach out. I'm always open to discussing new opportunities.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Email</p>
                  <a href="mailto:atifalimomin85@gmail.com" className="text-lg font-medium hover:text-primary transition-colors">aatifmomin2020@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary">
                  <Terminal size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Phone</p>
                  <a href="tel:+919011071233" className="text-lg font-medium hover:text-secondary transition-colors">+91 9011071233</a>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">LinkedIn</p>
                  <a href="https://linkedin.com/in/atifali-momin-71b398391" target="_blank" className="text-lg font-medium hover:text-accent transition-colors">AtifAli Momin</a>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-10 rounded-3xl"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Name</label>
                  <input type="text" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-primary outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Email</label>
                  <input type="email" className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-primary outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Message</label>
                <textarea rows={5} className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-primary outline-none transition-all resize-none" placeholder="Your message here..." />
              </div>
              <button type="button" className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Footer ---
export const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <a href="#" className="text-2xl font-display font-bold text-gradient mb-2 block">Atif Ali</a>
          <p className="text-slate-500 text-sm">© 2026 AtifAli Momin. All rights reserved.</p>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="https://github.com/aatifmomin2020-dot" target="_blank" className="text-slate-500 hover:text-white transition-colors">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/atifali-momin-71b398391/" target="_blank" className="text-slate-500 hover:text-white transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="mailto:atifalimomin85@gmail.com" className="text-slate-500 hover:text-white transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};
