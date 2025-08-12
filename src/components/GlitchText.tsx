import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
  glitchInterval?: number;
  glitchDuration?: number;
}

export default function GlitchText({
  text,
  className = '',
  glitchInterval = 4000,
  glitchDuration = 200,
}: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);
  const [glitchedText, setGlitchedText] = useState(text);
  
  const glitchChars = "!<>-_\\/[]{}—=+*^?#________";
  
  useEffect(() => {
    // Regular glitch effect
    const glitchIntervalId = setInterval(() => {
      setIsGlitching(true);
      
      let glitchTimeouts: NodeJS.Timeout[] = [];
      let originalText = text;
      
      // Create multiple glitch frames
      for (let i = 0; i < 5; i++) {
        const timeout = setTimeout(() => {
          // Replace random characters with glitch characters
          const newText = originalText
            .split('')
            .map(char => {
              if (Math.random() < 0.2) {
                return glitchChars[Math.floor(Math.random() * glitchChars.length)];
              }
              return char;
            })
            .join('');
          
          setGlitchedText(newText);
        }, i * 50);
        
        glitchTimeouts.push(timeout);
      }
      
      // Reset to original text
      const resetTimeout = setTimeout(() => {
        setGlitchedText(text);
        setIsGlitching(false);
      }, glitchDuration);
      
      return () => {
        glitchTimeouts.forEach(clearTimeout);
        clearTimeout(resetTimeout);
      };
    }, glitchInterval);
    
    return () => clearInterval(glitchIntervalId);
  }, [text, glitchDuration, glitchInterval]);
  
  return (
    <motion.span
      className={`relative inline-block ${className} ${isGlitching ? 'text-cyan-400' : ''}`}
      animate={{
        x: isGlitching ? [0, -2, 3, -1, 0] : 0,
        filter: isGlitching ? ["blur(0px)", "blur(1px)", "blur(0px)"] : "blur(0px)",
      }}
      transition={{ duration: 0.2 }}
    >
      {glitchedText}
      {isGlitching && (
        <>
          <motion.span
            className="absolute top-0 left-0 w-full text-pink-500 opacity-70"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)" }}
            animate={{ x: [-1, 1, -2, 0] }}
            transition={{ duration: 0.2 }}
          >
            {glitchedText}
          </motion.span>
          <motion.span
            className="absolute top-0 left-0 w-full text-cyan-400 opacity-70"
            style={{ clipPath: "polygon(0 45%, 100% 45%, 100% 100%, 0 100%)" }}
            animate={{ x: [1, -1, 2, 0] }}
            transition={{ duration: 0.2 }}
          >
            {glitchedText}
          </motion.span>
        </>
      )}
    </motion.span>
  );
}
