import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import GlitchText from '../components/GlitchText';
import PageTransition from '../components/PageTransition';
import LaptopScene from '../components/LaptopScene';

export default function HomePage() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = textRef.current!.getBoundingClientRect();
        
        const x = (clientX - left) / width - 0.5;
        const y = (clientY - top) / height - 0.5;
        
        textRef.current!.style.transform = `
          perspective(1000px)
          rotateX(${y * 10}deg)
          rotateY(${x * 10}deg)
          scale3d(1.03, 1.03, 1.03)
        `;
      };
      
      const handleMouseLeave = () => {
        textRef.current!.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
      };
      
      textRef.current.addEventListener('mousemove', handleMouseMove);
      textRef.current.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        if (textRef.current) {
          textRef.current.removeEventListener('mousemove', handleMouseMove);
          textRef.current.removeEventListener('mouseleave', handleMouseLeave);
        }
      };
    }
  }, []);

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col will-change-transform">
        <div className="flex-1 flex flex-col justify-center items-center px-4 pt-24 pb-12">
          {/* Hero Section */}
          <motion.div
            className="container mx-auto flex flex-col items-center text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="mb-8 p-1 rounded-full border border-purple-600/30 bg-black/30 backdrop-blur-sm"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <div className="px-4 py-1 rounded-full bg-gradient-to-r from-cyan-400/10 to-purple-600/10 text-cyan-400">
                <GlitchText text="Full Stack Developer" className="text-sm font-medium" />
              </div>
            </motion.div>
            
            <motion.div
              ref={textRef}
              className="mb-6 transition-transform duration-200 ease-out"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-400 to-purple-600">
                <GlitchText text="Mourish Manoj" glitchInterval={5000} className="tracking-tight" />
              </h1>
              <div className="h-1 w-40 mx-auto bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full"></div>
            </motion.div>
            
            <motion.p
              className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Electrical and Electronics Engineering graduate skilled in web development, UI/UX design, and ML/AI. Passionate about creating responsive, innovative digital experiences that combine technical excellence with creative design. Currently pursuing BCA to further enhance my computer science knowledge.
            </motion.p>
            
            <motion.div
              className="w-full max-w-lg mx-auto mb-10"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <LaptopScene />
            </motion.div>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-16"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <Link to="/projects">
                <motion.button
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-600/20 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>View Projects</span>
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              
              <Link to="/contact">
                <motion.button
                  className="px-8 py-3 rounded-full border border-purple-600/50 text-white font-medium hover:bg-purple-600/10 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact Me
                </motion.button>
              </Link>
            </motion.div>
            
            <motion.div
              className="flex justify-center space-x-5"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <motion.a
                href="https://github.com/Mourish-M"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-colors"
                whileHover={{ y: -3, scale: 1.1, transition: { duration: 0.3 } }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/mourish-manoj"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-colors"
                whileHover={{ y: -3, scale: 1.1, transition: { duration: 0.3 } }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0, duration: 0.5 }}
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-colors"
                whileHover={{ y: -3, transition: { duration: 0.3 } }}
              >
                <Twitter size={20} />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-purple-600 rounded-full blur-[120px] opacity-20 animate-pulse" 
               style={{ animationDuration: '8s' }} />
          <div className="absolute top-1/3 right-1/4 w-1/3 h-1/3 bg-cyan-400 rounded-full blur-[120px] opacity-15 animate-pulse" 
               style={{ animationDuration: '10s', animationDelay: '1s' }} />
        </div>
      </div>
    </PageTransition>
  );
}
