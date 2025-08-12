import { motion } from 'framer-motion';
import { Code, Cpu, Globe, Layers, Rocket, Sparkles } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionTitle from '../components/SectionTitle';

export default function AboutPage() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const fadeInUp = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-16">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="About Me"
            subtitle="Discover my journey, philosophy, and what drives me as a developer"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 p-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-xl">
                <div className="h-full w-full overflow-hidden rounded-lg bg-[#0c0c0c]">
                  <div className="aspect-square w-full rounded-lg bg-gradient-to-br from-gray-900 via-[#121212] to-black flex items-center justify-center">
                    <div className="text-9xl font-bold text-white opacity-10">M</div>
                  </div>
                </div>
              </div>
              <motion.div
                className="absolute -bottom-6 -right-6 h-32 w-32 bg-purple-600/20 rounded-full blur-2xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              />
              <motion.div
                className="absolute -top-6 -left-6 h-24 w-24 bg-cyan-400/20 rounded-full blur-2xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: 1,
                }}
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-4 text-white">Who I Am</h3>
              <p className="text-gray-400 mb-6">
                I'm Mourish Manoj, a passionate developer and Electrical & Electronics Engineering graduate from Chennai, Tamil Nadu. I combine my technical background with creative design skills to build engaging digital experiences that solve real problems.
              </p>
              <p className="text-gray-400 mb-6">
                Currently pursuing my Bachelor's in Computer Applications to deepen my software development expertise, I'm constantly expanding my skills in React.js, UI/UX design, and machine learning. My technical foundation in electrical systems gives me a unique perspective on creating efficient, user-centered applications.
              </p>
              <p className="text-gray-400">
                When I'm not coding, you might find me experimenting with new technologies, working on personal projects, or enhancing my design skills. I'm particularly interested in the intersection of technology and creative design, and how they can work together to create meaningful user experiences.
              </p>
            </motion.div>
          </div>
          
          {/* My Philosophy Section */}
          <div className="mb-20">
            <SectionTitle
              title="My Philosophy"
              subtitle="The core principles that guide my approach to development"
            />
            
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {[
                {
                  icon: <Code className="text-cyan-400" size={32} />,
                  title: "Clean Code",
                  description: "I believe in writing clean, maintainable, and well-documented code that can be easily understood and extended by other developers."
                },
                {
                  icon: <Rocket className="text-purple-500" size={32} />,
                  title: "Performance First",
                  description: "Performance isn't an afterthought. I optimize applications from the ground up, ensuring smooth experiences even on complex projects."
                },
                {
                  icon: <Globe className="text-pink-500" size={32} />,
                  title: "User-Centered",
                  description: "Every line of code I write aims to enhance the user experience, making applications intuitive, accessible, and delightful to use."
                },
                {
                  icon: <Sparkles className="text-cyan-400" size={32} />,
                  title: "Attention to Detail",
                  description: "The smallest details matter. I meticulously craft every aspect of my work, from pixel-perfect UIs to robust error handling."
                },
                {
                  icon: <Layers className="text-purple-500" size={32} />,
                  title: "Scalable Architecture",
                  description: "I design systems that can grow and evolve, using modern architectural patterns that provide flexibility and maintainability."
                },
                {
                  icon: <Cpu className="text-pink-500" size={32} />,
                  title: "Continuous Learning",
                  description: "Technology never stops evolving, and neither do I. I'm committed to continuously expanding my knowledge and skills."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-black p-[1px] rounded-xl"
                  variants={fadeInUp}
                >
                  <div className="bg-[#0c0c0c] p-6 rounded-xl h-full border border-gray-800 hover:border-purple-600/50 transition-colors">
                    <div className="mb-4">{item.icon}</div>
                    <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
