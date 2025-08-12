import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionTitle from '../components/SectionTitle';
import GlitchText from '../components/GlitchText';

export default function ExperiencePage() {
  const education = [
    {
      degree: "Bachelor of Computer Application",
      institution: "University of Madras",
      period: "2023 - 2026",
      description: "Currently pursuing BCA with focus on Software Engineering, Web Development, and Machine Learning to enhance my development skills and computer science foundation.",
    },
    {
      degree: "Diploma in Electrical and Electronics Engineering",
      institution: "SA Polytechnic College, Chennai",
      period: "2020 - 2023",
      description: "Graduated with distinction, gaining strong technical foundation in electrical systems, circuit design, and problem-solving methodologies. Completed projects in automation and control systems.",
    }
  ];

  const certifications = [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "July 2023",
      logo: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80",
      certificateImage: "https://images.unsplash.com/photo-1606337321936-02d1b1a4d5ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80",
      description: "Foundational understanding of AWS Cloud services, architecture, security, and compliance."
    },
    {
      name: "React.js Advanced Concepts",
      issuer: "Meta",
      date: "March 2023",
      logo: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80",
      certificateImage: "https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80",
      description: "Advanced React concepts including hooks, context API, performance optimization, and modern application architecture."
    },
    {
      name: "Python for Data Science and Machine Learning",
      issuer: "IBM",
      date: "November 2023",
      logo: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80",
      certificateImage: "https://images.unsplash.com/photo-1580894912989-0bc892f4efd0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80",
      description: "Comprehensive training in Python libraries for data analysis, visualization, and machine learning model development."
    },
    {
      name: "Full Stack Web Development",
      issuer: "Udemy",
      date: "January 2024",
      logo: "https://images.unsplash.com/photo-1591267990532-e5bdb1b0ceb8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80",
      certificateImage: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80",
      description: "Comprehensive training in modern web development including MERN stack, RESTful APIs, and authentication systems."
    },
    {
      name: "UI/UX Design Fundamentals",
      issuer: "Google",
      date: "February 2024",
      logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80",
      certificateImage: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80",
      description: "Principles of user interface design, user experience, prototyping, and design thinking methodologies."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-16">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Education & Certifications"
            subtitle="My academic background and professional qualifications"
          />
          
          {/* Education */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-gradient-to-r from-cyan-400 to-purple-600 p-2 rounded-lg">
                <GraduationCap size={24} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                <GlitchText text="Education" />
              </h2>
            </div>
            
            <motion.div
              className="relative border-l-2 border-gray-800 pl-8 ml-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="mb-12 relative"
                  variants={itemVariants}
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600"></div>
                  
                  <div className="bg-gradient-to-br from-gray-900 to-black p-[1px] rounded-xl">
                    <div className="bg-[#0c0c0c] p-6 rounded-xl">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                        <span className="text-gray-500 text-sm mt-1 md:mt-0">{edu.period}</span>
                      </div>
                      <p className="text-cyan-400 mb-3">{edu.institution}</p>
                      <p className="text-gray-400">{edu.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-gradient-to-r from-cyan-400 to-purple-600 p-2 rounded-lg">
                <Award size={24} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                <GlitchText text="Certifications" />
              </h2>
            </div>
            
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-black p-[1px] rounded-xl overflow-hidden"
                  variants={itemVariants}
                  whileHover={{ 
                    y: -5, 
                    boxShadow: "0 5px 20px rgba(138, 75, 255, 0.2)",
                    transition: { duration: 0.3 } 
                  }}
                >
                  <div className="bg-[#0c0c0c] rounded-xl h-full flex flex-col">
                    <div className="relative h-44 overflow-hidden">
                      <img 
                        src={cert.certificateImage} 
                        alt={cert.name} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
                      <div className="absolute bottom-0 left-0 p-4 w-full flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-white flex items-center justify-center p-1">
                            <img 
                              src={cert.logo} 
                              alt={cert.issuer} 
                              className="w-8 h-8 object-cover rounded-full"
                            />
                          </div>
                          <span className="text-white font-medium">{cert.issuer}</span>
                        </div>
                        <span className="text-gray-300 text-sm">{cert.date}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-white mb-2">{cert.name}</h3>
                      <p className="text-gray-400">{cert.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.div
              className="mt-12 p-6 border border-gray-800 rounded-xl relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ boxShadow: "0 0 30px rgba(8, 215, 245, 0.1)" }}
            >
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-400/10 rounded-full blur-3xl"></div>
              <h3 className="text-xl font-bold mb-3 text-white relative z-10">Continuous Learning</h3>
              <p className="text-gray-400 relative z-10">
                I'm dedicated to continuous learning and expanding my skills through hands-on projects and structured courses. Currently pursuing additional certifications in cloud architecture and advanced frontend frameworks.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
