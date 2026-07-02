import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'React.js', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Bootstrap', level: 75 },
    ]
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'Node.js', level: 70 },
      { name: 'Flask', level: 75 },
      { name: 'Express.js', level: 70 },
    ]
  },
  {
    category: 'Database & Tools',
    skills: [
      { name: 'MySQL', level: 80 },
      { name: 'SQLite', level: 75 },
      { name: 'Git & GitHub', level: 85 },
      { name: 'Figma', level: 70 },
    ]
  },
  {
    category: 'Programming',
    skills: [
      { name: 'C', level: 80 },
      { name: 'Python', level: 90 },
      { name: 'Java', level: 75 },
      { name: 'SQL', level: 85 },
    ]
  }
];

const SkillBar = ({ name, level }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-1">
      <span className="text-gray-300 font-medium">{name}</span>
      <span className="text-accent text-sm font-semibold">{level}%</span>
    </div>
    <div className="w-full bg-gray-700/50 rounded-full h-2.5 backdrop-blur-sm overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="h-2.5 rounded-full bg-gradient-to-r from-primary to-accent relative"
      >
        <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/30 blur-sm rounded-full"></div>
      </motion.div>
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative bg-background/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Technical Skills" 
          subtitle="A showcase of my technical expertise and proficiency in various technologies." 
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((categoryGroup, index) => (
            <GlassCard key={categoryGroup.category} delay={index * 0.1}>
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-2 inline-block">
                {categoryGroup.category}
              </h3>
              <div>
                {categoryGroup.skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
