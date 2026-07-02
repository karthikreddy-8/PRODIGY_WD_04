import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { FaCheckCircle } from 'react-icons/fa';

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Experience" 
          subtitle="My professional experience and internships." 
        />

        <div className="mt-16 max-w-4xl mx-auto">
          <GlassCard className="relative overflow-hidden">
            {/* Decorative background glow */}
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-1/3">
                <h3 className="text-2xl font-bold text-white mb-2">Web Development Internship</h3>
                <h4 className="text-accent text-lg font-medium mb-4">Tech Company Name</h4> {/* Placeholder */}
                <span className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold border border-primary/30">
                  Jan 2024 - Present
                </span>
              </div>
              
              <div className="md:w-2/3">
                <h5 className="text-xl font-semibold text-gray-200 mb-4">Responsibilities & Achievements</h5>
                <ul className="space-y-3">
                  {[
                    'Developed responsive web applications using React.js and modern CSS frameworks.',
                    'Built interactive user interfaces prioritizing user experience and accessibility.',
                    'Created modern landing pages with sophisticated animations and glassmorphism effects.',
                    'Implemented complex JavaScript functionality for dynamic data rendering.',
                    'Collaborated with team members using Git and GitHub for version control.',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-400">
                      <FaCheckCircle className="text-secondary mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default Experience;
