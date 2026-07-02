import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { motion } from 'framer-motion';

const personalInfo = [
  { label: 'Name', value: 'Karthik Reddy' },
  { label: 'Degree', value: 'Bachelor of Technology' },
  { label: 'Branch', value: 'Artificial Intelligence and Data Science' },
  { label: 'University', value: 'SIMATS Engineering' },
  { label: 'Location', value: 'India' },
  { label: 'Email', value: 'karthikreddy86888@gmail.com' },
  { label: 'Languages', value: 'English, Telugu, Hindi' },
];

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="About Me" 
          subtitle="Discover my background, interests, and the journey that brought me to the world of Artificial Intelligence and Web Development." 
        />

        <div className="flex flex-col lg:flex-row gap-12 mt-16 items-center">
          {/* Left Text Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 space-y-6 text-gray-300 text-lg leading-relaxed"
          >
            <p>
              Hello! I am a passionate and driven <strong className="text-white font-medium">Artificial Intelligence & Data Science</strong> student with a deep interest in Full Stack Web Development and Software Engineering.
            </p>
            <p>
              My goal is to leverage my problem-solving mindset and technical skills to build robust web applications that not only look visually stunning but also solve real-world problems efficiently. I believe in the power of continuous learning and always strive to stay updated with the latest advancements in technology.
            </p>
            <p>
              Whether it's designing a seamless user interface, architecting a backend system, or training an AI model to make intelligent decisions, I approach every challenge with enthusiasm and a dedication to excellence.
            </p>
          </motion.div>

          {/* Right Info Cards Grid */}
          <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {personalInfo.map((info, index) => (
              <GlassCard 
                key={info.label} 
                delay={index * 0.1}
                className="flex flex-col"
              >
                <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-1">
                  {info.label}
                </span>
                <span className="text-white font-medium">
                  {info.value}
                </span>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
