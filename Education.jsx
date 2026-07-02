import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const educationData = [
  {
    degree: 'Bachelor of Technology',
    major: 'Artificial Intelligence and Data Science',
    institution: 'SIMATS Engineering',
    year: 'Expected Graduation: 2026',
  },
  {
    degree: 'Intermediate',
    major: 'MPC',
    institution: 'Mangalakara Junior College',
    year: '2020 - 2022',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    major: 'General',
    institution: 'Yasoda Concept School',
    year: '2019 - 2020',
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 relative bg-background/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Education" 
          subtitle="My academic journey and qualifications." 
        />

        <div className="mt-16 max-w-3xl mx-auto relative border-l-2 border-primary/30 pl-8 space-y-12">
          {educationData.map((item, index) => (
            <div key={index} className="relative">
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] top-4 w-5 h-5 rounded-full bg-primary border-4 border-background shadow-[0_0_10px_rgba(37,99,235,0.8)]" />
              
              <GlassCard delay={index * 0.2}>
                <h3 className="text-2xl font-bold text-white mb-2">{item.degree}</h3>
                <h4 className="text-accent text-lg font-medium mb-2">{item.major}</h4>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-gray-400 text-sm font-medium">
                  <span>{item.institution}</span>
                  <span className="mt-1 sm:mt-0 text-primary bg-primary/10 px-3 py-1 rounded-full">{item.year}</span>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
