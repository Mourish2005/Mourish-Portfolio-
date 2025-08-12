import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Search, X } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionTitle from '../components/SectionTitle';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github: string;
  featured: boolean;
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'ml', label: 'Machine Learning' },
  ];

  const projects: Project[] = [
    {
      id: 1,
      title: "Crypto Dashboard",
      description: "A comprehensive cryptocurrency dashboard that tracks prices, market trends, and portfolio performance in real-time. Features interactive charts, price alerts, and customizable watchlists.",
      image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["frontend", "react", "api", "crypto"],
      link: "https://crypto-dashboard.example.com",
      github: "https://github.com/username/crypto-dashboard",
      featured: true
    },
    {
      id: 2,
      title: "Fama Barber Website",
      description: "A modern, responsive website for a premium barbershop. Includes online booking, service catalog, stylist profiles, and customer reviews. Implemented with seamless animations and mobile-first design.",
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["frontend", "react", "ui/ux", "business"],
      link: "https://fama-barber.example.com",
      github: "https://github.com/username/fama-barber",
      featured: true
    },
    {
      id: 3,
      title: "Smart Health Monitoring System",
      description: "A college project that integrates IoT sensors with a web dashboard to monitor patient health metrics in real-time. Features include vital sign tracking, anomaly detection, and emergency alerts for healthcare providers.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["fullstack", "iot", "healthcare", "node"],
      link: "https://health-monitor.example.com",
      github: "https://github.com/username/health-monitor",
      featured: true
    },
    {
      id: 4,
      title: "ML Chatbot Assistant",
      description: "An intelligent chatbot built with natural language processing techniques to provide customer support and information retrieval. Trained on domain-specific data to deliver accurate, context-aware responses.",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["ml", "python", "nlp", "ai"],
      link: "https://ml-chatbot.example.com",
      github: "https://github.com/username/ml-chatbot",
      featured: false
    },
    {
      id: 5,
      title: "Personal Portfolio Website",
      description: "A dynamic portfolio website showcasing my projects and skills with interactive 3D elements and animations. Built with React, Three.js, and Framer Motion for smooth transitions and engaging user experience.",
      image: "https://images.unsplash.com/photo-1545665277-5937489579f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["frontend", "react", "threejs", "portfolio"],
      link: "https://myportfolio.example.com",
      github: "https://github.com/username/portfolio",
      featured: false
    },
    {
      id: 6,
      title: "Weather App",
      description: "A clean, intuitive weather application that provides current conditions, forecasts, and location-based weather alerts. Uses geolocation and weather APIs to deliver accurate information with beautiful visualizations.",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["frontend", "javascript", "api", "weather"],
      link: "https://weather-app.example.com",
      github: "https://github.com/username/weather-app",
      featured: false
    },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.tags.includes(activeFilter));

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-16">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="My Projects"
            subtitle="Explore a collection of my best work and recent projects"
          />
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <motion.button
                key={filter.id}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white'
                    : 'bg-gray-900 text-gray-400 hover:text-white'
                }`}
                onClick={() => setActiveFilter(filter.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
          
          {/* Projects Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
            layout
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  className="bg-gradient-to-br from-gray-900 to-black p-[1px] rounded-xl overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  layout
                >
                  <div className="bg-[#0c0c0c] rounded-xl h-full flex flex-col overflow-hidden">
                    <div className="relative group">
                      <div className="overflow-hidden">
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <motion.button
                          className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center"
                          whileHover={{ scale: 1.1 }}
                          onClick={() => setSelectedProject(project)}
                        >
                          <Search size={18} />
                        </motion.button>
                      </div>
                      {project.featured && (
                        <div className="absolute top-3 left-3 px-3 py-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-medium rounded-full">
                          Featured
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                      <p className="text-gray-400 text-sm mb-4 flex-1">{project.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                          <span 
                            key={tag} 
                            className="px-2 py-1 bg-gray-800 rounded-md text-gray-400 text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex gap-3">
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:text-cyan-400 hover:bg-gray-700 transition-colors"
                          whileHover={{ y: -3, transition: { duration: 0.3 } }}
                        >
                          <Github size={18} />
                        </motion.a>
                        <motion.a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:text-cyan-400 hover:bg-gray-700 transition-colors"
                          whileHover={{ y: -3, transition: { duration: 0.3 } }}
                        >
                          <ExternalLink size={18} />
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
      
      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="relative w-full max-w-4xl bg-[#0c0c0c] rounded-xl overflow-hidden"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center"
                onClick={() => setSelectedProject(null)}
              >
                <X size={16} />
              </button>
              
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                
                <div className="p-6 md:w-1/2">
                  <h3 className="text-2xl font-bold mb-4 text-white">{selectedProject.title}</h3>
                  <p className="text-gray-400 mb-6">{selectedProject.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="px-3 py-1 bg-gray-800 rounded-full text-gray-400 text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg bg-gray-800 text-white flex items-center gap-2 hover:bg-gray-700 transition-colors"
                    >
                      <Github size={18} />
                      <span>View Code</span>
                    </a>
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white flex items-center gap-2 hover:shadow-lg hover:shadow-purple-600/20 transition-all"
                    >
                      <ExternalLink size={18} />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
