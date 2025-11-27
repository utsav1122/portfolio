import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, Linkedin, Mail, Phone, Code, 
  Briefcase, GraduationCap, Award, ChevronDown, 
  ArrowRight, Terminal, Cpu, Database, Layers 
} from 'lucide-react';

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const sectionsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      const sections = sectionsRef.current;
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      sections.forEach((section, index) => {
        if (section && section.offsetTop <= scrollPosition && 
            section.offsetTop + section.offsetHeight > scrollPosition) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxStyle = {
    transform: `translateY(${scrollY * 0.5}px)`,
    opacity: Math.max(1 - scrollY / 600, 0)
  };

  const projects = [
    {
      title: "EdTech Platform",
      subtitle: "Full-Stack Learning Experience",
      tech: ["React", "Node.js", "MongoDB", "JWT"],
      icon: <Layers className="w-12 h-12" />,
      color: "from-blue-500 to-cyan-500",
      description: "A complete MERN stack learning platform with secure authentication, role-based access, and dynamic dashboards.",
      highlights: ["JWT Authentication", "REST APIs", "Responsive Design"]
    },
    {
      title: "AI Medical Diagnosis",
      subtitle: "Deep Learning for Healthcare",
      tech: ["Python", "TensorFlow", "CNN", "OpenCV"],
      icon: <Cpu className="w-12 h-12" />,
      color: "from-purple-500 to-pink-500",
      description: "CNN-based model for diabetic retinopathy classification with advanced preprocessing and class balancing.",
      highlights: ["CLAHE Processing", "Focal Loss", "High Accuracy"]
    },
    {
      title: "Fraud Detection System",
      subtitle: "Intelligent Transaction Analysis",
      tech: ["Python", "scikit-learn", "Anomaly Detection"],
      icon: <Database className="w-12 h-12" />,
      color: "from-green-500 to-emerald-500",
      description: "ML-powered fraud detection combining supervised learning with unsupervised anomaly detection.",
      highlights: ["Feature Engineering", "Real-time Detection", "Hybrid Approach"]
    }
  ];

  const skills = [
    { name: "React.js", level: 90, color: "bg-cyan-500" },
    { name: "Python", level: 95, color: "bg-blue-500" },
    { name: "Machine Learning", level: 85, color: "bg-purple-500" },
    { name: "Node.js", level: 80, color: "bg-green-500" },
    { name: "TensorFlow", level: 75, color: "bg-orange-500" },
    { name: "MongoDB", level: 80, color: "bg-emerald-500" }
  ];

  const journey = [
    {
      title: "B.Tech · PDEU · Electronics & Communication",
      year: "2021 – Present",
      detail: "Building signal-processing and embedded systems fundamentals while shipping creative full-stack side projects."
    },
    {
      title: "Maxgen Technology · Front-End Intern",
      year: "May 2024 – Jul 2024",
      detail: "Scaled production pages using React, accessible UI patterns, and documented reusable component contracts."
    },
    {
      title: "Independent · AI & ML Research",
      year: "2023 – Present",
      detail: "Published experiments mixing TensorFlow, OpenCV, and real-time dashboards for healthcare and logistics scenarios."
    }
  ];

  const testimonials = [
    {
      text: "Utsav fused data intuition with UI craft to deliver an analytics suite our ops team trusts daily.",
      name: "Priya S.",
      role: "Product Lead · Momentum"
    },
    {
      text: "He translates complex ML concepts into approachable workflows that helped the team ship value quickly.",
      name: "Rahul K.",
      role: "CTO · Forge Health"
    }
  ];

  const sectionInsights = [
    { label: "Production-ready Reliability", value: "Metrics, docs, and guardrails for every release." },
    { label: "Applied Research", value: "Tuning models with careful data work and ethical safeguards." },
    { label: "Impact-first Products", value: "Designing features explicitly tied to business and user goals." },
    { label: "Learning Culture", value: "Mentorship, pairing, and async knowledge sharing." },
    { label: "Leadership DNA", value: "Guiding cross-functional teams with clarity." }
  ];

  const currentInsight = sectionInsights[activeSection] ?? sectionInsights[0];

  return (
    <div className="bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20"></div>
        
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            transform: `perspective(500px) rotateX(60deg) translateY(${scrollY * 0.3}px)`,
            transformOrigin: 'center top'
          }}></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto" style={parallaxStyle}>
          <div className="mb-6 opacity-0 animate-fadeInUp" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase">Full-Stack Developer & ML Engineer</span>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-bold mb-6 opacity-0 animate-fadeInUp" style={{ 
            animationDelay: '0.4s', 
            animationFillMode: 'forwards',
            background: 'linear-gradient(to right, #a855f7, #ec4899, #3b82f6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Utsav Patel
          </h1>
          
          <p className="text-xl md:text-3xl text-gray-400 mb-12 font-light opacity-0 animate-fadeInUp max-w-3xl mx-auto" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
            Crafting intelligent experiences through code and machine learning
          </p>

          <div className="flex flex-wrap justify-center gap-4 opacity-0 animate-fadeInUp" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
            <a href="mailto:patelutsav3732@gmail.com" className="group px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-all flex items-center gap-2">
              Get in touch
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#projects" className="px-8 py-4 border-2 border-white/20 rounded-full font-semibold hover:border-white/40 hover:bg-white/5 transition-all">
              View my work
            </a>
          </div>

          <div className="mt-8 grid gap-4 text-left text-sm md:grid-cols-3">
            {[currentInsight].map((insight, idx) => (
              <div key={`${insight.label}-${idx}`} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                <p className="text-[0.6rem] uppercase tracking-[0.3em] text-slate-400">{insight.label}</p>
                <p className="mt-2 text-slate-200">{insight.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/50" />
        </div>
      </section>

      {/* Stats Section */}
      <section ref={el => sectionsRef.current[0] = el} className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "7.45", label: "CGPA", suffix: "/10" },
              { number: "5+", label: "Production Pages", suffix: "" },
              { number: "3", label: "Major Projects", suffix: "" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-12 rounded-3xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-500 group">
                <div className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                  {stat.number}<span className="text-3xl">{stat.suffix}</span>
                </div>
                <div className="text-gray-400 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.5em] text-slate-400">Journey</p>
              <h2 className="text-4xl font-bold text-white">Pathways & Highlights</h2>
            </div>
            <div className="text-sm text-gray-400 flex gap-2">
              <span className="font-semibold">Influences</span>
              <span className="text-white/40">ML • MERN • Design Systems</span>
            </div>
          </div>
          <div className="space-y-6">
            {journey.map((step, index) => (
              <div key={index} className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-2xl border border-white/10 bg-white/10 flex items-center justify-center text-sm font-semibold text-slate-200">
                    {step.year}
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-6 backdrop-blur-sm">
                  <h3 className="text-2xl font-semibold text-white">{step.title}</h3>
                  <p className="text-gray-400 mt-3">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={el => sectionsRef.current[1] = el} className="py-32 px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            Built for <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Innovation</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed mb-16">
            B.Tech student at PDEU specializing in Electronics and Communication Engineering. 
            I bridge the gap between elegant frontend experiences and powerful machine learning algorithms.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Terminal />, label: "Clean Code" },
              { icon: <Cpu />, label: "AI/ML" },
              { icon: <Layers />, label: "Full-Stack" },
              { icon: <Database />, label: "Scalable" }
            ].map((item, index) => (
              <div key={index} className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-purple-500/50 transition-all group">
                <div className="text-purple-400 mb-4 group-hover:scale-110 transition-transform flex justify-center">
                  {item.icon}
                </div>
                <div className="text-sm text-gray-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" ref={el => sectionsRef.current[2] = el} className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold text-center mb-24">
            Featured <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          
          <div className="space-y-48">
            {projects.map((project, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16`}>
                <div className="flex-1 relative group">
                  <div className={`aspect-square rounded-3xl bg-gradient-to-br ${project.color} p-1 hover:scale-105 transition-transform duration-500`}>
                    <div className="w-full h-full rounded-3xl bg-black/90 backdrop-blur-xl flex items-center justify-center">
                      <div className="text-white/80 group-hover:scale-110 transition-transform duration-500">
                        {project.icon}
                      </div>
                    </div>
                  </div>
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 flex-wrap justify-center max-w-sm">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-4 py-2 bg-black/80 backdrop-blur-xl border border-white/10 rounded-full text-xs font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex-1 space-y-6">
                  <div>
                    <h3 className="text-4xl md:text-5xl font-bold mb-3">{project.title}</h3>
                    <p className="text-xl text-purple-400 mb-6">{project.subtitle}</p>
                    <p className="text-lg text-gray-400 leading-relaxed mb-8">
                      {project.description}
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    {project.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color}`}></div>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={el => sectionsRef.current[3] = el} className="py-32 px-4 bg-gradient-to-b from-black via-purple-950/10 to-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold text-center mb-24">
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Expertise</span>
          </h2>
          
          <div className="space-y-8">
            {skills.map((skill, index) => (
              <div key={index} className="group">
                <div className="flex justify-between mb-3">
                  <span className="text-xl font-semibold">{skill.name}</span>
                  <span className="text-gray-400">{skill.level}%</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm">
                  <div 
                    className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out group-hover:opacity-100 opacity-80`}
                    style={{ 
                      width: `${skill.level}%`,
                      transform: `translateX(${activeSection >= 3 ? '0' : '-100%'})`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4">
            {["JavaScript", "Swift", "Express.js", "Tailwind", "Git", "AWS", "VS Code", "Postman"].map((tech, index) => (
              <div key={index} className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center hover:border-purple-500/50 hover:bg-white/10 transition-all">
                <span className="text-gray-300">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Words from collaborators</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((quote, index) => (
              <div key={index} className="rounded-3xl border border-white/5 bg-white/5 p-8 shadow-[0_20px_60px_rgba(2,6,23,0.8)]">
                <p className="text-gray-200 text-lg leading-relaxed">“{quote.text}”</p>
                <p className="mt-6 font-semibold text-white">{quote.name}</p>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{quote.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section ref={el => sectionsRef.current[4] = el} className="py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold text-center mb-24">
            <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          
          <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-3xl p-12 hover:border-purple-500/50 transition-all">
            <div className="flex flex-col md:flex-row justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold mb-2">Front-End Development Intern</h3>
                <p className="text-xl text-purple-400">Maxgen Technology</p>
              </div>
              <span className="text-gray-400 mt-4 md:mt-0">May 2024 – Jul 2024</span>
            </div>
            
            <div className="space-y-6">
              {[
                "Developed 5+ production pages using React.js and Tailwind CSS",
                "Converted Figma designs into responsive, accessible components",
                "Implemented dynamic routing and user-flow components with React Router"
              ].map((item, index) => (
                <div key={index} className="flex gap-4 items-start group">
                  <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 group-hover:scale-150 transition-transform"></div>
                  <p className="text-lg text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            Let's create something <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">extraordinary</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Ready to bring your next project to life with cutting-edge technology
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <a href="mailto:patelutsav3732@gmail.com" className="group px-10 py-5 bg-white text-black rounded-full font-semibold text-lg hover:bg-gray-200 transition-all flex items-center gap-3">
              <Mail className="w-5 h-5" />
              Email Me
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="tel:+918401324826" className="px-10 py-5 border-2 border-white/20 rounded-full font-semibold text-lg hover:border-white/40 hover:bg-white/5 transition-all flex items-center gap-3">
              <Phone className="w-5 h-5" />
              Call
            </a>
          </div>

          <div className="flex justify-center gap-8">
            <a href="https://www.linkedin.com/in/utsav-patel-788175220/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all group">
              <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </a>
            <a href="https://github.com/utsav1122" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all group">
              <Github className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500">© 2025 Utsav Patel. Designed with precision and passion.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out;
        }
      `}</style>
    </div>
  );
}