import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code2, TrendingUp, Zap } from 'lucide-react';

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: "CrisisAware",
      subtitle: "AI-Driven Smart City Analytics Platform",
      description: "Smart-city analytics platform utilizing real-time data ingestion and ML-based fraud detection for emergency response planning.",
      impact: "🏆 Best Project Award",
      tags: ["Python", "AI/ML", "Data Analytics", "Real-time Processing"],
      metrics: ["Geo-temporal pattern detection", "Emergency response optimization"],
      color: "from-blue-600 to-blue-400",
      projectLink: "https://enchanting-axolotl-b21d04.netlify.app/"
    },
    {
      id: 2,
      title: "Indian Unemployment Analysis Dashboard",
      subtitle: "Interactive Data Visualization Platform",
      description: "Developed comprehensive dashboard analyzing unemployment trends across India from 2016–2024 with 10+ state-wise visualizations.",
      impact: "40% reduction in manual processing",
      tags: ["React", "Power BI", "Python", "TypeScript"],
      metrics: ["10+ interactive visualizations", "Automated CSV validation"],
      color: "from-emerald-600 to-emerald-400",
      projectLink: "https://courageous-meringue-e0dfb8.netlify.app/"
    },
    {
      id: 3,
      title: "Anti-Portfolio: The Data We Don't See",
      subtitle: "Data Bias & Ethics Research",
      description: "Comprehensive audit of public datasets to identify demographic gaps and data bias. Built validation pipelines to evaluate impact of incomplete information on analytical outcomes.",
      impact: "Bias-impact metrics framework",
      tags: ["Python", "SQL", "Pandas", "Statistical Analysis"],
      metrics: ["Dataset auditing", "Bias simulation & analysis"],
      color: "from-violet-600 to-violet-400",
      projectLink: "#"
    }
  ];

  const skills = {
    "Programming & Databases": ["Python", "SQL", "JavaScript", "HTML/CSS"],
    "Data Analytics & Visualization": ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Advanced Excel"],
    "Machine Learning": ["Scikit-learn", "Predictive Analytics", "Statistical Analysis"],
    "Tools & Platforms": ["Jupyter Notebook", "Git/GitHub", "VS Code", "React.js", "Tailwind CSS"]
  };

  const experience = [
    {
      title: "Junior Executive",
      company: "M'Brands Pvt. Ltd.",
      period: "Jan 2024 – Sep 2024",
      highlights: [
        "Optimized inventory and logistics workflows (95% on-time delivery)",
        "Analyzed customer feedback and operational data for insights",
        "Generated reports supporting process optimization initiatives"
      ]
    },
    {
      title: "Summer Intern",
      company: "ReadyNest Corp",
      period: "Jun 2026 – Jul 2026",
      highlights: [
        "Supported data collection and business analysis",
        "Collaborated with cross-functional teams",
        "Assisted in real-world project execution"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-700/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Aniket
          </div>
          <div className="hidden md:flex gap-8">
            {['Home', 'Projects', 'Skills', 'Experience'].map((item) => (
              <button key={item} onClick={() => setActiveNav(item.toLowerCase())} 
                className="text-sm font-medium hover:text-blue-400 transition-colors">
                {item}
              </button>
            ))}
          </div>
          <div className="flex gap-4">
            <a href="https://www.linkedin.com/in/aniket-ubale-data-analyst/" target="_blank" rel="noopener noreferrer" 
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/aniketubale" target="_blank" rel="noopener noreferrer"
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
              <Github size={20} />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Data Analyst &<br/>
              <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
                AI/ML Enthusiast
              </span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Transforming complex datasets into actionable insights. Specialized in Python, SQL, Power BI, and Machine Learning for data-driven decision making.
            </p>
            
            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-4 mb-12">
              <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                <div className="text-3xl font-bold text-blue-400">3</div>
                <div className="text-sm text-slate-400">Award-Winning Projects</div>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                <div className="text-3xl font-bold text-emerald-400">40%</div>
                <div className="text-sm text-slate-400">Efficiency Improvement</div>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                <div className="text-3xl font-bold text-violet-400">10+</div>
                <div className="text-sm text-slate-400">Data Visualizations</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="mailto:aniketubale46341@gmail.com"
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all text-center">
                Get In Touch
              </a>
              <a href="#projects"
                className="px-8 py-3 border border-slate-500 rounded-lg font-medium hover:bg-slate-700/50 transition-colors text-center">
                View My Work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-slate-400 mb-12">Award-winning projects showcasing analytics, ML, and data visualization expertise</p>
          
          <div className="grid md:grid-cols-1 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group">
                <div className="bg-slate-700/30 rounded-lg border border-slate-600/50 hover:border-slate-500/50 transition-all p-8 hover:shadow-lg hover:shadow-slate-900/50">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                      <p className="text-slate-400 text-lg">{project.subtitle}</p>
                    </div>
                    {project.id === 1 && <div className="text-3xl">🏆</div>}
                  </div>
                  
                  <p className="text-slate-300 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="bg-slate-600/20 rounded p-3 mb-4 border-l-2 border-blue-400">
                    <p className="text-sm"><span className="font-semibold">Impact:</span> {project.impact}</p>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-slate-400 mb-2">Key Achievements:</p>
                    <ul className="flex flex-wrap gap-2">
                      {project.metrics.map((metric, i) => (
                        <li key={i} className="bg-slate-600/30 px-3 py-1 rounded-full text-sm text-slate-300">
                          ✓ {metric}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="bg-slate-600/50 px-3 py-1 rounded text-sm text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a href={project.projectLink} target="_blank" rel="noopener noreferrer" 
                      className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium">
                      <ExternalLink size={16} /> View Project
                    </a>
                    <a href="https://github.com/aniketubale" target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-400 hover:text-slate-300 transition-colors text-sm font-medium">
                      <Github size={16} /> Source Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Technical Expertise</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="bg-slate-700/30 rounded-lg border border-slate-600/50 p-6 hover:border-slate-500/50 transition-all">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Code2 size={20} className="text-blue-400" />
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <span key={skill} className="bg-slate-600/50 px-3 py-2 rounded text-sm text-slate-200 border border-slate-500/30">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Professional Experience</h2>
          
          <div className="space-y-8">
            {experience.map((job, idx) => (
              <div key={idx} className="relative pl-8">
                <div className="absolute left-0 top-2 w-4 h-4 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full"></div>
                <h3 className="text-2xl font-bold">{job.title}</h3>
                <p className="text-blue-400 font-medium">{job.company}</p>
                <p className="text-slate-400 text-sm mb-4">{job.period}</p>
                <ul className="space-y-2">
                  {job.highlights.map((highlight, i) => (
                    <li key={i} className="text-slate-300 flex items-start gap-3">
                      <span className="text-emerald-400 mt-1">→</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600/20 via-slate-800 to-emerald-600/20 border-t border-b border-slate-700/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Work Together?</h2>
          <p className="text-xl text-slate-300 mb-8">I'm always interested in discussing data analytics, ML projects, and opportunities to drive insights.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:aniketubale46341@gmail.com" className="px-8 py-3 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2">
              <Mail size={20} /> Email Me
            </a>
            <a href="https://www.linkedin.com/in/aniket-ubale-data-analyst/" target="_blank" rel="noopener noreferrer" 
              className="px-8 py-3 border border-slate-400 rounded-lg font-medium hover:bg-slate-700/50 transition-colors flex items-center justify-center gap-2">
              <Linkedin size={20} /> Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-700/50">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p className="mb-4">Aniket Ubale | Data Analyst & AI/ML Enthusiast</p>
          <p className="text-sm">Mumbai, India • +91 8010678155</p>
          <div className="flex gap-6 justify-center mt-6">
            <a href="https://www.linkedin.com/in/aniket-ubale-data-analyst/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">LinkedIn</a>
            <a href="https://github.com/aniketubale" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">GitHub</a>
            <a href="mailto:aniketubale46341@gmail.com" className="hover:text-blue-400 transition-colors">Email</a>
          </div>
          <p className="text-xs mt-8 text-slate-500">© 2024 Aniket Ubale. Built with React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}