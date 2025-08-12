import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  velocity: { x: number; y: number };
};

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Colors for particles
  const colors = [
    'rgba(8, 215, 245, 0.7)',  // Cyan
    'rgba(142, 45, 226, 0.7)', // Purple
    'rgba(245, 42, 143, 0.7)', // Pink
    'rgba(14, 165, 233, 0.5)', // Sky blue
  ];

  // Initialize dimensions and particles
  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    // Generate initial particles
    const newParticles: Particle[] = [];
    const particleCount = Math.min(Math.floor(window.innerWidth * 0.05), 100);
    
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        velocity: {
          x: (Math.random() - 0.5) * 0.5,
          y: (Math.random() - 0.5) * 0.5,
        },
      });
    }
    
    setParticles(newParticles);

    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Update particle positions
  useEffect(() => {
    if (particles.length === 0) return;

    const animationId = requestAnimationFrame(() => {
      setParticles(prevParticles => 
        prevParticles.map(particle => {
          // Calculate distance from mouse
          const dx = mousePosition.x - particle.x;
          const dy = mousePosition.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          // Apply mouse influence if within range
          let vx = particle.velocity.x;
          let vy = particle.velocity.y;
          
          if (distance < 150) {
            const force = (150 - distance) / 1500;
            vx -= dx * force;
            vy -= dy * force;
          }
          
          // Update position
          let newX = particle.x + vx;
          let newY = particle.y + vy;
          
          // Bounce off edges
          if (newX < 0 || newX > dimensions.width) {
            vx = -vx * 0.8;
            newX = newX < 0 ? 0 : dimensions.width;
          }
          
          if (newY < 0 || newY > dimensions.height) {
            vy = -vy * 0.8;
            newY = newY < 0 ? 0 : dimensions.height;
          }
          
          // Apply friction
          vx *= 0.99;
          vy *= 0.99;
          
          return {
            ...particle,
            x: newX,
            y: newY,
            velocity: { x: vx, y: vy },
          };
        })
      );
    });

    return () => cancelAnimationFrame(animationId);
  }, [particles, dimensions, mousePosition]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          initial={{ x: particle.x, y: particle.y }}
          animate={{ x: particle.x, y: particle.y }}
          transition={{ duration: 0.01, ease: "linear" }}
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
          }}
        />
      ))}
    </div>
  );
}
