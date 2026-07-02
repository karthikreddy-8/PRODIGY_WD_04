import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { FaAward } from 'react-icons/fa';

const certifications = [
  'Web Development Internship',
  'Python Programming',
  'SQL Certification',
  'Frontend Development',
  'Artificial Intelligence Workshop'
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 relative bg-background/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Certifications" 
          subtitle="Professional certifications and workshops I have completed." 
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <GlassCard 
              key={index} 
              delay={index * 0.1}
              className="flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <FaAward size={24} />
              </div>
              <h3 className="text-white font-medium group-hover:text-primary transition-colors">{cert}</h3>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
