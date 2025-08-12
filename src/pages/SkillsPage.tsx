import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionTitle from '../components/SectionTitle';
import SkillsScene from '../components/SkillsScene';

export default function SkillsPage() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", level: 95 },
        { name: "Next.js", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 90 },
        { name: "HTML5/CSS3", level: 95 },
        { name: "JavaScript (ES6+)", level: 90 },
      ],
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "PostgreSQL", level: 75 },
        { name: "GraphQL", level: 80 },
        { name: "RESTful APIs", level: 90 },
      ],
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git/GitHub", level: 90 },
        { name: "Docker", level: 80 },
        { name: "AWS", level: 75 },
        { name: "Firebase", level: 85 },
        { name: "CI/CD", level: 80 },
        { name: "Webpack", level: 75 },
      ],
    },
  ];

  const technicalSkills = [
    "Responsive Design", "Performance Optimization", "Cross-Browser Compatibility",
    "Progressive Web Apps", "Serverless Architecture", "Microservices",
    "JAMstack", "State Management", "Authentication & Authorization",
    "API Integration", "WebSockets", "Data Visualization"
  ];

  return (
    <PageTransition>
      <div className="min-h-screen pt-24 pb-16">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="My Skills"
            subtitle="A comprehensive overview of my technical expertise and capabilities"
          />
          
          {/* 3D Skills Visualization */}
          <motion.div
            className="mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <SkillsScene />
          </motion.div>
          
          {/* Skill Bars */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="bg-gradient-to-br from-gray-900 to-black p-[1px] rounded-xl"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-[#0c0c0c] p-6 rounded-xl h-full">
                  <h3 className="text-xl font-bold mb-6 text-white">{category.title}</h3>
                  
                  <div className="space-y-5">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: skillIndex * 0.1 + 0.2 }}
                        viewport={{ once: true }}
                      >
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-300">{skill.name}</span>
                          <span className="text-gray-500">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: 0.4 }}
                            viewport={{ once: true }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Other Technical Skills */}
          <div className="mb-20">
            <SectionTitle
              title="Additional Expertise"
              subtitle="Other technical skills and competencies I bring to projects"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {technicalSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  className="bg-[#0c0c0c] border border-gray-800 rounded-lg p-4 flex items-center gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover={{ 
                    scale: 1.02, 
                    boxShadow: "0 0 20px rgba(142, 45, 226, 0.2)",
                    borderColor: "rgba(142, 45, 226, 0.5)"
                  }}
                >
                  <Check size={18} className="text-cyan-400 flex-shrink-0" />
                  <span className="text-gray-300">{skill}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
